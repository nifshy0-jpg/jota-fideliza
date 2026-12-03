/* Valeria en pantalla completa: núcleo de luz, esfera de puntos y anillo de sonido que reaccionan a la voz.
   Lo usan la portada (se abre encima) y /valeria/ (página completa). */
const AGENTE = 'agent_0701m8x1bft0fw1az1s3cegr8zz1', WA = 'https://wa.me/51977651675?text=';
const CSS = `
.vx{position:fixed;z-index:90;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));width:min(360px,calc(100vw - 32px));border-radius:30px;box-shadow:0 0 0 1.5px rgba(140,190,255,.5),0 40px 80px -30px rgba(3,10,60,.95);transform:translateY(24px) scale(.96);transform-origin:0 100%;display:grid;place-items:center;overflow:hidden;color:#fff;font-family:'Onest',system-ui,sans-serif;background:radial-gradient(70% 55% at 50% 40%,#101C6E 0%,#080E3C 44%,#03061A 100%);opacity:0;visibility:hidden;transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1),visibility 0s .45s}
.vx.on{opacity:1;visibility:visible;transform:none;transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1)}
.vx.vx-full{inset:0;left:0;bottom:0;width:auto;border-radius:0;box-shadow:none}
.vx:not(.vx-full) .vx-piso{display:none}
.vx:not(.vx-full) .vx-in{padding:50px 16px 40px;gap:10px}
.vx:not(.vx-full) .vx-orbe{width:min(64vw,230px);margin:-3% 0}
.vx:not(.vx-full) .vx-btn{height:48px;padding:0 22px;font-size:15.5px}
.vx:not(.vx-full) .vx-x{right:10px;top:10px;width:38px;height:38px;font-size:21px}
.vx:not(.vx-full) .vx-chip{position:absolute;left:14px;top:14px;height:26px;font-size:10px}
.vx:not(.vx-full) .vx-nota{bottom:10px;font-size:10.5px}
@media (max-width:520px){.vx:not(.vx-full){left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));width:auto}.vx:not(.vx-full) .vx-in{display:grid;grid-template-columns:118px 1fr;align-items:center;justify-items:start;text-align:left;column-gap:12px;row-gap:4px;padding:46px 14px 34px}.vx:not(.vx-full) .vx-orbe{grid-row:1/4;width:118px;margin:0}.vx:not(.vx-full) .vx-fila{justify-content:flex-start}.vx:not(.vx-full) .vx-pase{grid-column:1/-1;justify-items:stretch;width:100%}.vx:not(.vx-full) .vx-pase .vx-btn{width:100%}.vx:not(.vx-full) .vx-nom{letter-spacing:.3em;text-indent:0}}
@media (min-width:521px){.vx.on.vx-der:not(.vx-full){transform:translateX(calc(100vw - 100% - 48px))}}
.plan.vx-foco{outline:3px solid #6FE3FF;outline-offset:5px;animation:vxFoco 1.2s ease-in-out 4}
@keyframes vxFoco{50%{outline-color:rgba(111,227,255,.25);outline-offset:9px}}
.vx *{box-sizing:border-box}
.vx :where(button,a){font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}
.vx-luz{position:absolute;width:70vmax;height:70vmax;border-radius:50%;left:-26vmax;top:-30vmax;background:radial-gradient(circle,rgba(46,123,255,.3),rgba(46,123,255,0) 60%);animation:vxDer 16s ease-in-out infinite alternate}
.vx-luz+.vx-luz{left:auto;top:auto;right:-28vmax;bottom:-34vmax;background:radial-gradient(circle,rgba(168,85,247,.3),rgba(168,85,247,0) 60%);animation-duration:21s;animation-direction:alternate-reverse}
@keyframes vxDer{to{transform:translate3d(8vmax,6vmax,0) scale(1.15)}}
.vx-piso{position:absolute;left:-50%;right:-50%;bottom:-6%;height:58%;transform:perspective(520px) rotateX(64deg);transform-origin:50% 100%;background-image:linear-gradient(rgba(120,170,255,.34) 1px,transparent 1px),linear-gradient(90deg,rgba(120,170,255,.34) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:linear-gradient(transparent 4%,#000 70%);mask-image:linear-gradient(transparent 4%,#000 70%);opacity:.5;animation:vxPiso 2.6s linear infinite}
@keyframes vxPiso{to{background-position:0 56px,0 0}}
.vx-in{position:relative;z-index:1;width:100%;max-height:100%;display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2.2vh,22px);padding:64px 20px 58px;text-align:center}
.vx-x{position:absolute;z-index:3;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28);display:grid;place-items:center;font-size:24px;line-height:1}
.vx-chip{display:inline-flex;align-items:center;gap:9px;height:30px;padding:0 13px;border-radius:999px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(160,200,255,.34);font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#CFE3FF}
.vx-chip i{width:7px;height:7px;border-radius:50%;background:#6FE3FF;animation:vxDot 1.6s ease-out infinite}
@keyframes vxDot{from{box-shadow:0 0 0 0 rgba(111,227,255,.7)}to{box-shadow:0 0 0 9px rgba(111,227,255,0)}}
.vx-orbe{position:relative;width:min(88vw,52vh,470px);aspect-ratio:1;margin:-2% 0}
.vx-orbe canvas{position:absolute;inset:0;width:100%;height:100%}
.vx-nom{font-family:'Bricolage Grotesque','Onest',sans-serif;font-weight:800;font-size:clamp(15px,2.6vw,19px);letter-spacing:.42em;text-indent:.42em;text-transform:uppercase}
.vx-est{min-height:1.5em;font-size:clamp(15px,2.4vw,18px);font-weight:500;color:rgba(255,255,255,.84)}
.vx-fila{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.vx-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 26px;border-radius:999px;font-family:'Bricolage Grotesque','Onest',sans-serif;font-weight:700;font-size:16.5px;transition:transform .16s cubic-bezier(.23,1,.32,1)}
.vx-btn:active{transform:scale(.97)}.vx-btn:focus-visible,.vx-x:focus-visible{outline:3px solid #fff;outline-offset:3px}
.vx-go{background:#fff;color:#0A1E6B;box-shadow:0 18px 40px -16px rgba(120,160,255,.9)}
.vx-fin{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.4)}
.vx-wa{background:#25D366;color:#062B14;box-shadow:0 18px 40px -16px rgba(37,211,102,.9)}
.vx-pase{display:grid;gap:9px;justify-items:center;animation:vxSube .5s cubic-bezier(.16,1,.3,1)}
.vx-pase p{font-size:14px;color:rgba(255,255,255,.8)}
@keyframes vxSube{from{opacity:0;transform:translateY(16px)}}
.vx-nota{position:absolute;z-index:2;left:16px;right:16px;bottom:max(12px,env(safe-area-inset-bottom));text-align:center;font-size:11.5px;color:rgba(255,255,255,.5)}
.vx [hidden]{display:none!important}
@media (max-height:640px){.vx-orbe{width:min(70vw,42vh)}.vx-in{padding-top:52px}}
@media (prefers-reduced-motion:reduce){.vx-luz,.vx-piso,.vx-chip i{animation:none}}
`;
const PALETA = { reposo: [[46,123,255],[92,225,240],[168,85,247]], conecta: [[46,123,255],[120,160,255],[92,225,240]], escucha: [[92,225,240],[46,123,255],[60,200,255]], habla: [[168,85,247],[214,140,255],[46,123,255]] };
let raiz = null, el = {}, conv = null, modo = 'reposo', nivel = 0, meta = 0, vivo = false, x = null, freq = null, opciones = {};
const lento = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* puntos repartidos en una esfera */
const PTS = []; for (let i = 0; i < 300; i++) { const y = 1 - (i / 299) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; PTS.push([Math.cos(a) * r, y, Math.sin(a) * r, Math.random()]); }

function montar() {
  if (raiz) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  raiz = document.createElement('div'); raiz.className = 'vx'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-modal', 'true'); raiz.setAttribute('aria-label', 'Valeria, asistente de voz con inteligencia artificial');
  raiz.innerHTML = '<span class="vx-luz"></span><span class="vx-luz"></span><span class="vx-piso"></span>'
    + '<button type="button" class="vx-x" aria-label="Cerrar">×</button>'
    + '<div class="vx-in"><span class="vx-chip"><i></i>IA en vivo</span><div class="vx-orbe" aria-hidden="true"><canvas></canvas></div>'
    + '<p class="vx-nom">Valeria</p><p class="vx-est" role="status"></p>'
    + '<div class="vx-fila"><button type="button" class="vx-btn vx-go">Hablar con Valeria</button><button type="button" class="vx-btn vx-fin" hidden>Colgar</button></div>'
    + '<div class="vx-pase" hidden><p>Listo. Sigue con Jason, ya va todo escrito.</p><a class="vx-btn vx-wa" target="_blank" rel="noopener">Seguir por WhatsApp</a></div></div>'
    + '<small class="vx-nota">Hasta 3 minutos. No grabamos tu voz; el texto se guarda 30 días.</small>';
  document.body.appendChild(raiz);
  const q = (s) => raiz.querySelector(s);
  el = { cv: q('canvas'), est: q('.vx-est'), go: q('.vx-go'), fin: q('.vx-fin'), pase: q('.vx-pase'), wa: q('.vx-wa'), x: q('.vx-x') };
  x = el.cv.getContext('2d');
  el.go.addEventListener('click', empezar);
  el.fin.addEventListener('click', colgar);
  el.x.addEventListener('click', cerrar);
  el.wa.addEventListener('click', colgar);
  addEventListener('resize', medir);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && vivo && !opciones.fija) cerrar(); });
  raiz.setAttribute('aria-modal', 'false');
  pon('reposo', 'Asistente con inteligencia artificial');
}
function medir() { if (!el.cv) return; const d = Math.min(2, devicePixelRatio || 1), s = el.cv.clientWidth; el.cv.width = el.cv.height = Math.round(s * d); }
function pon(m, t) { modo = m; if (el.est) el.est.textContent = t; }
function leer(v) { if (v && typeof v.then === 'function') v.then((n) => { meta = +n || 0; }); else meta = +v || 0; }

function cuadro(now) {
  if (!vivo) return;
  const S = el.cv.width, C = S / 2, t = now / 1000, cols = PALETA[modo] || PALETA.reposo, c0 = cols[0], c1 = cols[1];
  if (conv) { try { leer(modo === 'habla' ? conv.getOutputVolume() : conv.getInputVolume()); freq = modo === 'habla' && conv.getOutputByteFrequencyData ? conv.getOutputByteFrequencyData() : (conv.getInputByteFrequencyData ? conv.getInputByteFrequencyData() : null); } catch (e) { meta = 0; freq = null; } }
  else { meta = modo === 'conecta' ? .25 + .2 * Math.sin(t * 5) : .1 + .06 * Math.sin(t * 1.4); freq = null; }
  nivel += (Math.min(1, meta * 1.5) - nivel) * .22;
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, S, S);
  /* anillos finos que giran */
  x.lineCap = 'round';
  [[.47, .5, 1], [.5, .9, -1]].forEach(([r, largo, dir], k) => { x.strokeStyle = 'rgba(' + c1 + ',' + (.3 + .3 * nivel) + ')'; x.lineWidth = Math.max(1, S / 420);
    for (let j = 0; j < 3; j++) { const a = dir * t * (lento ? .12 : .35 + k * .12) + j * 2.094; x.beginPath(); x.arc(C, C, S * r, a, a + largo); x.stroke(); } });
  /* anillo de sonido */
  const N = 72, rb = S * .405;
  for (let i = 0; i < N; i++) {
    let v = freq && freq.length ? (freq[Math.floor(i % (N / 2) * freq.length / (N / 2) * .6)] || 0) / 255 : nivel * (.35 + .65 * Math.abs(Math.sin(i * .9 + t * 7) * Math.cos(i * .37 - t * 3)));
    v = Math.max(.04, Math.min(1, v * (.6 + nivel)));
    const a = i / N * 6.2832 - 1.5708, l = S * (.008 + .055 * v), ca = Math.cos(a), sa = Math.sin(a);
    x.strokeStyle = 'rgba(' + (i % 2 ? c0 : c1) + ',' + (.35 + .6 * v) + ')'; x.lineWidth = Math.max(1.5, S / 210);
    x.beginPath(); x.moveTo(C + ca * rb, C + sa * rb); x.lineTo(C + ca * (rb + l), C + sa * (rb + l)); x.stroke();
  }
  /* esfera de puntos: primero los de atrás, luego el núcleo, luego los de delante */
  const ry = t * (lento ? .12 : .32 + nivel * .9), rx = .38 + .08 * Math.sin(t * .5), cy = Math.cos(ry), sy = Math.sin(ry), cx_ = Math.cos(rx), sx = Math.sin(rx), Rs = S * (.335 + .02 * nivel);
  const proy = PTS.map((p) => { const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy, y2 = p[1] * cx_ - z1 * sx, z2 = p[1] * sx + z1 * cx_, k = 1 + nivel * .22 * Math.sin(p[3] * 30 + t * 9); return [C + x1 * Rs * k, C + y2 * Rs * k, z2, p[3]]; });
  const puntos = (frente) => { proy.forEach((p) => { if ((p[2] > 0) !== frente) return; const d = (p[2] + 1) / 2, s = S / 420 * (.8 + 2.1 * d); x.fillStyle = 'rgba(' + (p[3] > .5 ? c0 : c1) + ',' + (frente ? .35 + .65 * d : .1 + .22 * d) + ')'; x.beginPath(); x.arc(p[0], p[1], s, 0, 6.2832); x.fill(); }); };
  puntos(false);
  const R0 = S * (.2 + .035 * nivel);
  x.save(); x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const a = t * ((lento ? .25 : .6) + nivel * 1.6) * (.6 + i * .2) + i * 2.1, d = R0 * (.18 + .3 * nivel), gx = C + Math.cos(a) * d, gy = C + Math.sin(a * 1.3 + i) * d, g = x.createRadialGradient(gx, gy, 0, gx, gy, R0 * (1.05 + .25 * nivel)); g.addColorStop(0, 'rgba(' + cols[i] + ',.85)'); g.addColorStop(1, 'rgba(' + cols[i] + ',0)'); x.fillStyle = g; x.beginPath(); x.arc(C, C, R0 * 1.5, 0, 6.2832); x.fill(); }
  const g2 = x.createRadialGradient(C, C, 0, C, C, R0 * (.55 + .35 * nivel)); g2.addColorStop(0, 'rgba(255,255,255,' + (.75 + .25 * nivel) + ')'); g2.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g2; x.beginPath(); x.arc(C, C, R0, 0, 6.2832); x.fill();
  x.restore();
  puntos(true);
  requestAnimationFrame(cuadro);
}

function mostrarWA(p) {
  p = p || {};
  const txt = 'Hola Jason, hablé con Valeria en yavolveras.com.' + (p.negocio ? ' Mi negocio: ' + p.negocio + '.' : '') + (p.plan ? ' Me recomendó el ' + p.plan + '.' : '') + (p.resumen ? ' ' + p.resumen : '');
  el.wa.href = WA + encodeURIComponent(txt); el.pase.hidden = false; cierre = 1; quieto = 0;
  return 'Botón de WhatsApp mostrado en pantalla';
}
function mostrarPlan(p) {
  const n = String((p && p.plan) || '').toLowerCase(), clave = ['sellos', 'web', 'pro', 'ultra'].find((k) => n.includes(k));
  const t = clave && [...document.querySelectorAll('#grid .plan')].find((a) => (a.querySelector('h3') || {}).textContent.toLowerCase().includes(clave));
  if (!t) return 'No hay planes en esta pantalla';
  document.querySelectorAll('.plan.vx-foco').forEach((a) => a.classList.remove('vx-foco'));
  let y = -84; for (let e = t; e; e = e.offsetParent) y += e.offsetTop; /* posicion real: la tarjeta puede estar a media animacion de entrada */
  scrollTo({ top: y, behavior: lento ? 'auto' : 'smooth' });
  const r = t.getBoundingClientRect(); raiz.classList.toggle('vx-der', r.left + r.width / 2 < innerWidth / 2); /* el panel se aparta para no tapar el plan */
  t.classList.add('vx-foco'); setTimeout(() => t.classList.remove('vx-foco'), 6000);
  return 'Plan mostrado en pantalla';
}
/* colgar sola: 5 s despues de dejar el boton de WhatsApp, o tras 25 s sin que nadie hable */
let quieto = 0, cierre = 0;
function vigilar() { if (!conv) return; const habla = modo === 'habla' || nivel > .16; quieto = habla ? 0 : quieto + 1; if (quieto >= (cierre ? 5 : 25)) { colgar(); return; } setTimeout(vigilar, 1000); }
function alTerminar() { conv = null; el.fin.hidden = true; el.go.hidden = false; el.go.textContent = 'Hablar otra vez'; pon('reposo', el.pase.hidden ? 'Conversación terminada' : 'Toca el botón verde para seguir con Jason'); }
function colgar() { if (conv) { try { conv.endSession(); } catch (e) { alTerminar(); } } }
async function empezar() {
  if (conv) return;
  el.go.hidden = true; pon('conecta', 'Conectando…');
  try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach((k) => k.stop()); }
  catch (e) { el.go.hidden = false; pon('reposo', 'Necesito permiso del micrófono para escucharte'); return; }
  try {
    const { Conversation } = await import('https://cdn.jsdelivr.net/npm/@elevenlabs/client/+esm');
    const base = {
      agentId: AGENTE, clientTools: { mostrar_whatsapp: mostrarWA, mostrar_plan: mostrarPlan },
      onConnect: () => { el.fin.hidden = false; pon('escucha', 'Te escucho'); quieto = 0; cierre = 0; setTimeout(vigilar, 1000); },
      onDisconnect: alTerminar,
      onError: () => { if (conv) pon(modo, 'Se cortó un momento…'); },
      onModeChange: (m) => { const v = (m && m.mode) || m; v === 'speaking' ? pon('habla', 'Valeria está hablando') : pon('escucha', 'Te escucho'); }
    };
    try { conv = await Conversation.startSession(Object.assign({ connectionType: 'webrtc' }, base)); }
    catch (e1) { conv = await Conversation.startSession(Object.assign({ connectionType: 'websocket' }, base)); }
  } catch (e) {
    conv = null;
    if (typeof opciones.alFallar === 'function') { cerrar(); opciones.alFallar(); return; }
    el.go.hidden = false; el.go.textContent = 'Intentar de nuevo';
    pon('reposo', 'Ahora no pude conectar. Sigue por WhatsApp y te atendemos.'); mostrarWA({});
  }
}
export function abrir(o) {
  opciones = o || {}; montar(); el.x.hidden = !!opciones.fija; raiz.classList.toggle('vx-full', !!opciones.fija);
  raiz.classList.add('on'); document.dispatchEvent(new CustomEvent('valeria:abre'));
  if (!vivo) { vivo = true; medir(); requestAnimationFrame(cuadro); }
  if (opciones.empezar) empezar();
}
export function cerrar() { colgar(); vivo = false; if (raiz) raiz.classList.remove('on'); document.dispatchEvent(new CustomEvent('valeria:cierra')); }
