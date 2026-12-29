// Voz de Valeria sin ElevenLabs: convierte en audio el texto que responde el chat con IA.
// Usa el texto a voz de xAI (Grok) con la misma clave del chat (secreto XAI_API_KEY).
// Solo responde a yavolveras.com, con tope de letras por pedido y tope diario (función voz_permiso).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const XAI_KEY = Deno.env.get("XAI_API_KEY") ?? "";
const ORIGENES = ["https://yavolveras.com", "https://www.yavolveras.com"];
const VOCES = ["ara", "eve"];   // voces de mujer de xAI
const MAX_TEXTO = 600;           // letras por pedido

function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ORIGENES.includes(o) ? o : ORIGENES[0],
    "Vary": "Origin",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };
}
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

async function huella(ip: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|" + SB_KEY.slice(-24)));
  return Array.from(new Uint8Array(d)).slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}
// Tope diario (por visitante y total). No guarda la IP ni el texto.
async function permitido(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sin-ip";
  const r = await fetch(`${SB_URL}/rest/v1/rpc/voz_permiso`, {
    method: "POST",
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_clave: "v" + (await huella(ip)) }),
  });
  if (!r.ok) return false;
  return (await r.json()) === true;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
  if (req.method === "GET") return json(req, { activo: XAI_KEY.length > 10, voces: VOCES });
  if (req.method !== "POST") return json(req, { error: "metodo" }, 405);
  if (!ORIGENES.includes(req.headers.get("origin") ?? "")) return json(req, { error: "origen" }, 403);
  if (XAI_KEY.length <= 10) return json(req, { error: "sin-clave" }, 503);

  let cuerpo: any;
  try { cuerpo = await req.json(); } catch { return json(req, { error: "formato" }, 400); }
  const texto = String(cuerpo?.texto ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXTO);
  const voz = VOCES.includes(cuerpo?.voz) ? cuerpo.voz : VOCES[0];
  if (texto.length < 2) return json(req, { error: "formato" }, 400);

  try {
    if (!(await permitido(req))) return json(req, { limite: true });
    const r = await fetch("https://api.x.ai/v1/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${XAI_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text: texto, voice_id: voz, language: "es-MX" }),
      signal: AbortSignal.timeout(25000),
    });
    if (!r.ok) {
      console.error("xAI tts", r.status, (await r.text()).slice(0, 300));
      return json(req, { error: "sin-voz" }, 502);
    }
    return new Response(r.body, { headers: { ...cors(req), "Content-Type": r.headers.get("content-type") ?? "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("voz", String(e).slice(0, 300));
    return json(req, { error: "fallo" }, 502);
  }
});
