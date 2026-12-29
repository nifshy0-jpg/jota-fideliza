/* PRUEBA (29 dic 2026): Valeria sin ElevenLabs. El oído es el del navegador (Web Speech), el cerebro es el chat con IA de la portada (función asistente)
   y la voz es el texto a voz de xAI (función voz), con la voz del navegador de respaldo.
   Valeria en pantalla completa: núcleo de luz, esfera de puntos y anillo de sonido que reaccionan a la voz.
   Lo usan la portada (se abre encima) y /valeria/ (página completa). */
const BOT = 'https://ildmschqezgtkoeokcja.supabase.co/functions/v1/asistente', VOZ = 'https://ildmschqezgtkoeokcja.supabase.co/functions/v1/voz', WA = 'https://wa.me/51977651675?text=';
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
.vx-sub{max-width:34em;min-height:2.9em;font-size:clamp(14px,2.1vw,16.5px);line-height:1.45;color:rgba(255,255,255,.92)}
.vx-sub.u{color:#8FE9F5}
.vx-form{display:flex;gap:8px;width:min(100%,430px)}
.vx-txt{flex:1;min-width:0;height:46px;padding:0 18px;border-radius:999px;border:0;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.28);color:#fff;font:inherit;font-size:15px;outline:0}
.vx-txt::placeholder{color:rgba(255,255,255,.55)}
.vx-txt:focus-visible{box-shadow:inset 0 0 0 2px #6FE3FF}
.vx-env{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#0A1E6B;font-size:20px;font-weight:700;cursor:pointer}
.vx-vozf{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;font-size:12.5px;color:rgba(255,255,255,.7)}
.vx-sel{max-width:min(64vw,300px);height:36px;margin-left:6px;padding:0 10px;border-radius:10px;border:0;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);color:#fff;font:inherit;font-size:12.5px}
.vx-sel option{color:#0A1E6B}
.vx-pru{height:36px;padding:0 14px;border-radius:999px;border:0;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);font-size:12.5px;cursor:pointer}
.vx-orbe canvas{cursor:pointer}
.vx.vx-full{grid-template-rows:minmax(0,1fr) auto}
.vx.vx-full .vx-in{padding:50px 20px 14px;gap:clamp(8px,1.5vh,15px);max-height:100%;overflow-y:auto;justify-content:safe center}
.vx.vx-full .vx-orbe{width:min(62vw,31vh,320px);margin:0}
.vx.vx-full .vx-nota{position:static;padding:0 16px max(12px,env(safe-area-inset-bottom))}
`;
const PALETA = { reposo: [[46,123,255],[92,225,240],[168,85,247]], conecta: [[46,123,255],[120,160,255],[92,225,240]], escucha: [[92,225,240],[46,123,255],[60,200,255]], habla: [[168,85,247],[214,140,255],[46,123,255]] };
let raiz = null, el = {}, activa = false, rec = null, hist = [], voces = [], voz = null, oyendo = false, vacios = 0, sinMic = false, tope = 0, turno = 0, cola = [], vozIA = 'ara', ctx = null, anal = null, fbuf = null, fuente = null, modo = 'reposo', nivel = 0, meta = 0, vivo = false, x = null, freq = null, opciones = {};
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
    + '<p class="vx-nom">Valeria</p><p class="vx-est" role="status"></p><p class="vx-sub" aria-live="polite"></p>'
    + '<div class="vx-fila"><button type="button" class="vx-btn vx-go">Hablar con Valeria</button><button type="button" class="vx-btn vx-fin" hidden>Colgar</button></div>'
    + '<div class="vx-pase" hidden><p>Listo. Sigue con Jason, ya va todo escrito.</p><a class="vx-btn vx-wa" target="_blank" rel="noopener">Seguir por WhatsApp</a></div>'
    + '<form class="vx-form"><input class="vx-txt" type="text" maxlength="230" autocomplete="off" placeholder="O escribe tu pregunta" aria-label="Escribe tu pregunta"><button class="vx-env" aria-label="Enviar">→</button></form>'
    + '<div class="vx-vozf"><label>Voz de prueba<select class="vx-sel" aria-label="Voz de prueba"></select></label><button type="button" class="vx-pru">Oír esta voz</button></div></div>'
    + '<small class="vx-nota">Prueba sin ElevenLabs. Hasta 3 minutos. No grabamos tu voz.</small>';
  document.body.appendChild(raiz);
  const q = (s) => raiz.querySelector(s);
  el = { cv: q('canvas'), est: q('.vx-est'), go: q('.vx-go'), fin: q('.vx-fin'), pase: q('.vx-pase'), wa: q('.vx-wa'), x: q('.vx-x'), sub: q('.vx-sub'), form: q('.vx-form'), txt: q('.vx-txt'), sel: q('.vx-sel'), pru: q('.vx-pru') };
  x = el.cv.getContext('2d');
  el.go.addEventListener('click', empezar);
  el.fin.addEventListener('click', colgar);
  el.x.addEventListener('click', cerrar);
  el.wa.addEventListener('click', colgar);
  el.cv.addEventListener('click', () => { if (activa && modo === 'habla') { parar(); escuchar(); } });
  el.form.addEventListener('submit', (e) => { e.preventDefault(); const t = el.txt.value.trim(); if (!t) return; el.txt.value = ''; audioListo(); if (!activa) empezar(true); parar(); sub('u', t); preguntar(t); });
  el.sel.addEventListener('change', () => { const v = el.sel.value; if (v.indexOf('ia:') === 0) { vozIA = v.slice(3); } else { vozIA = ''; voz = voces[+v.slice(4)] || null; } try { localStorage.setItem('vxVoz2', vozIA ? 'ia:' + vozIA : 'nav:' + (voz ? voz.name : '')); } catch (e) {} });
  el.pru.addEventListener('click', () => { if (activa) return; audioListo(); decir(SALUDO, () => pon('reposo', 'Asistente con inteligencia artificial')); });
  cargarVoces(); if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', cargarVoces);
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
  if (fuente && anal) { anal.getByteFrequencyData(fbuf); let sm = 0; for (let i = 0; i < fbuf.length; i++) sm += fbuf[i]; meta = Math.min(1, sm / fbuf.length / 70); freq = fbuf; }
  else {meta = modo === 'habla' ? .3 + .34 * Math.abs(Math.sin(t * 9.3) * Math.cos(t * 3.1)) : modo === 'escucha' ? (oyendo ? .42 + .25 * Math.abs(Math.sin(t * 11)) : .12 + .05 * Math.sin(t * 2)) : modo === 'conecta' ? .25 + .2 * Math.sin(t * 5) : .1 + .06 * Math.sin(t * 1.4); freq = null; }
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
  el.wa.href = WA + encodeURIComponent(txt); el.pase.hidden = false;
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
/* ---------- motor de la prueba: oído y voz del navegador + chat con IA de la portada ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SALUDO = 'Hola, soy Valeria, la asistente con inteligencia artificial de ya volverás. Qué gusto saludarte. Cuéntame un poquito de tu negocio.';
const PISTA = ' (Te hablo por voz: respóndeme en una o dos frases cortas, como en una llamada, sin listas ni símbolos. Si das una cifra de ventas, di que es un ejemplo.)';
function cargarVoces() {
  const pts = (v) => { const n = v.name.toLowerCase(), l = v.lang.toLowerCase().replace('_', '-'); let p = 0;
    if (/natural|neural|premium|enhanced|mejorad/.test(n)) p += 50;
    if (l === 'es-pe') p += 30; else if (/^es-(419|us|mx|co|cl|ar|ec|ve|bo|uy|py)/.test(l)) p += 20; else p += 5;
    if (/camila|dalia|salom|paulina|elena|catalina|paola|sof[ií]a|valentina|marina|karla|andrea|luciana|m[oó]nica|elvira|helena|sabina|ximena|ang[eé]lica|francisca|marisol|\bfemale\b|mujer/.test(n)) p += 15;
    if (/google/.test(n)) p += 8;
    if (/\balex\b|jorge|pablo|ra[uú]l|diego|juan|carlos|\bmale\b|hombre|gonzalo|tom[aá]s|[aá]lvaro|enrique|dar[ií]o|el[ií]as|lorenzo|mateo|emilio|federico|gerardo/.test(n)) p -= 25;
    return p; };
  voces = 'speechSynthesis' in window ? (speechSynthesis.getVoices() || []).filter((v) => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => pts(b) - pts(a)) : [];
  let g = ''; try { g = localStorage.getItem('vxVoz2') || ''; } catch (e) {}
  if (g.indexOf('ia:') === 0 && (g === 'ia:ara' || g === 'ia:eve')) vozIA = g.slice(3);
  else if (g.indexOf('nav:') === 0 && voces.length) { vozIA = ''; voz = voces.find((v) => v.name === g.slice(4)) || voces[0]; }
  if (vozIA || !voz) voz = voz || voces[0] || null;
  el.sel.innerHTML = '';
  const pon1 = (val, txt, sel) => { const o = document.createElement('option'); o.value = val; o.textContent = txt; o.selected = sel; el.sel.appendChild(o); };
  pon1('ia:ara', 'Ara (voz humana)', vozIA === 'ara'); pon1('ia:eve', 'Eve (voz humana)', vozIA === 'eve');
  voces.forEach((v, k) => pon1('nav:' + k, 'Navegador: ' + v.name.replace(/^Microsoft |^Google /, '') + ' (' + v.lang + ')', !vozIA && v === voz));
}
function sub(quien, t) { el.sub.className = 'vx-sub ' + quien; el.sub.textContent = t.length > 260 ? t.slice(0, 257) + '…' : t; }
function limpiar(t) {
  return String(t).replace(/YA!\s*VOLVER[ÁA]S(\.\.\.)?/gi, 'ya volverás').replace(/yavolveras\.com/gi, 'ya volverás punto com')
    .replace(/US\$\s?(\d[\d.,]*\d|\d)/g, '$1 dólares').replace(/S\/\.?\s?(\d[\d.,]*\d|\d)/g, '$1 soles')
    .replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/(\d)\s*x\s*(\d)/gi, '$1 por $2').replace(/24\/7/g, 'las 24 horas').replace(/\s=\s/g, ' es igual a ')
    .replace(/[*_#>`~"«»]/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
}
function audioListo() {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ctx = new A(); anal = ctx.createAnalyser(); anal.fftSize = 256; anal.smoothingTimeConstant = .72; anal.connect(ctx.destination); fbuf = new Uint8Array(anal.frequencyBinCount); }
  if (ctx.state === 'suspended') ctx.resume();
  return true;
}
/* pide el audio (el saludo ya viene grabado), lo hace sonar y avisa al terminar; false = no hubo audio */
async function sonar(t, mi, alEmpezar) {
  const r = t === SALUDO ? await fetch(new URL('./saludo-' + vozIA + '.mp3', import.meta.url))
    : await fetch(VOZ, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto: limpiar(t), voz: vozIA }) });
  if (!r.ok || !/audio/.test(r.headers.get('content-type') || '')) return false;
  const datos = await r.arrayBuffer(), buf = await new Promise((ok, no) => ctx.decodeAudioData(datos, ok, no));
  if (mi !== turno) return true;
  alEmpezar();
  return new Promise((ok) => { const f = fuente = ctx.createBufferSource(); f.buffer = buf; f.connect(anal); f.onended = () => { if (fuente === f) fuente = null; ok(true); }; f.start(); });
}
function decir(t, alFin) {
  const mi = ++turno; alFin = alFin || (() => {});
  callar();
  const hablando = () => { pon('habla', 'Valeria está hablando'); sub('v', t); };
  if (vozIA && audioListo()) {
    pon('conecta', 'Pensando…');
    sonar(t, mi, hablando).then((ok) => { if (mi !== turno) return; if (ok) alFin(); else decirNavegador(t, alFin, mi); }, () => { if (mi === turno) decirNavegador(t, alFin, mi); });
    return;
  }
  decirNavegador(t, alFin, mi);
}
function decirNavegador(t, alFin, mi) {
  pon('habla', 'Valeria está hablando'); sub('v', t);
  if (!('speechSynthesis' in window)) { setTimeout(() => { if (mi === turno) alFin(); }, 1200 + t.length * 55); return; }
  const partes = limpiar(t).replace(/([.!?…:;])\s+/g, '$1\n').split('\n').filter(Boolean);
  let n = partes.length, hecho = false; if (!n) { alFin(); return; }
  const fin = () => { if (hecho || mi !== turno) return; hecho = true; clearTimeout(guarda); alFin(); };
  const guarda = setTimeout(() => { if (hecho || mi !== turno) return; hecho = true; try { speechSynthesis.cancel(); } catch (e) {} alFin(); }, 5000 + partes.join(' ').length * 120);
  cola = partes.map((p) => { const u = new SpeechSynthesisUtterance(p); if (voz) { u.voice = voz; u.lang = voz.lang; } else u.lang = 'es-US'; u.rate = 1.04; u.pitch = 1.04;
    u.onend = u.onerror = () => { if (--n <= 0) fin(); }; return u; });
  cola.forEach((u) => speechSynthesis.speak(u));
}
function callar() { if (fuente) { const f = fuente; fuente = null; f.onended = null; try { f.stop(); } catch (e) {} } try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {} }
function parar() { turno++; callar(); if (rec) { const r = rec; rec = null; r.onend = null; try { r.abort(); } catch (e) {} } oyendo = false; }
function escuchar() {
  if (!activa) return;
  if (!SR || sinMic) { pon('escucha', sinMic ? 'Sin permiso del micrófono: escribe tu pregunta' : 'Este navegador no deja escucharte: escribe tu pregunta'); return; }
  pon('escucha', 'Te escucho'); oyendo = false; let dicho = '';
  const r = rec = new SR(); r.lang = 'es-PE'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  r.onspeechstart = () => { oyendo = true; };
  r.onresult = (e) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; dicho = t.trim(); if (dicho) sub('u', dicho); };
  r.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') sinMic = true; };
  r.onend = () => { if (rec !== r) return; rec = null; oyendo = false; if (!activa) return;
    if (sinMic) { escuchar(); return; }
    if (dicho) { vacios = 0; preguntar(dicho); } else if (++vacios >= 4) terminar('No te escuché. Toca el botón para hablar otra vez.'); else escuchar(); };
  try { r.start(); } catch (e) { rec = null; setTimeout(escuchar, 500); }
}
async function preguntar(q) {
  q = String(q).slice(0, 230); hist.push({ rol: 'user', texto: q });
  if (hist.length > 2 && /^(no,?\s+)?(ya,?\s+)?(ok,?\s+)?(listo,?\s+)?(muchas\s+)?gracias\b|^(chau|chao|adi[oó]s|hasta luego|eso es todo|nada m[aá]s)\b/i.test(q) && q.length < 40) { decir('Gracias a ti. Cuando quieras, aquí estoy.', () => terminar('Conversación terminada')); return; }
  const mi = ++turno; pon('conecta', 'Pensando…');
  const envio = hist.slice(-9).map((m, i, a) => ({ rol: m.rol, texto: i === a.length - 1 ? m.texto + PISTA : m.texto }));
  try {
    const r = await fetch(BOT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensajes: envio }) }), j = await r.json();
    if (mi !== turno || !activa) return;
    if (j && j.limite) { mostrarWA({}); decir('Por hoy ya llegué a mi tope de respuestas. Te dejo el botón verde para seguir con Jason por WhatsApp.', () => terminar('')); return; }
    if (!j || !j.respuesta) throw new Error('sin respuesta');
    hist.push({ rol: 'assistant', texto: j.respuesta });
    if (/whats\s?app/i.test(j.respuesta)) mostrarWA({});
    decir(j.respuesta, escuchar);
  } catch (e) {
    if (mi !== turno || !activa) return;
    mostrarWA({}); decir('Ahora no pude conectarme. Te dejo el botón verde para seguir con Jason por WhatsApp.', () => terminar(''));
  }
}
function terminar(msg) {
  activa = false; clearTimeout(tope); parar();
  el.fin.hidden = true; el.go.hidden = false; el.go.textContent = 'Hablar otra vez';
  pon('reposo', el.pase.hidden ? (msg || 'Conversación terminada') : 'Toca el botón verde para seguir con Jason');
}
function colgar() { if (activa) terminar('Conversación terminada'); }
function empezar(sinSaludo) {
  if (activa) return;
  audioListo(); activa = true; hist = []; vacios = 0; sinMic = false; el.go.hidden = true; el.fin.hidden = false; el.pase.hidden = true; sub('v', '');
  clearTimeout(tope); tope = setTimeout(() => { if (!activa) return; parar(); mostrarWA({}); decir('Se nos acabó el tiempo de esta llamada. Te dejo el botón verde para seguir con Jason por WhatsApp.', () => terminar('')); }, 180000);
  if (sinSaludo === true) return;
  decir(SALUDO, escuchar);
}
export function abrir(o) {
  opciones = o || {}; montar(); el.x.hidden = !!opciones.fija; raiz.classList.toggle('vx-full', !!opciones.fija);
  raiz.classList.add('on'); document.dispatchEvent(new CustomEvent('valeria:abre'));
  if (!vivo) { vivo = true; medir(); requestAnimationFrame(cuadro); }
  if (opciones.empezar) empezar();
}
export function cerrar() { colgar(); vivo = false; if (raiz) raiz.classList.remove('on'); document.dispatchEvent(new CustomEvent('valeria:cierra')); }
