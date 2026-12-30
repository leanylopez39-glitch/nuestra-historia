/* Utilidades compartidas */
const App = { pantallas: {}, timers: [], actual: '' };
const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const parrafos = a => a.map(p => `<p>${esc(p)}</p>`).join('');
const despues = (ms, fn) => App.timers.push(setTimeout(fn, ms));
const ir = id => { if (location.hash === '#' + id) App.pintar(); else location.hash = id; };
const memoria = {
  leer() { try { return JSON.parse(localStorage.getItem('estrellas')) || []; } catch { return []; } },
  marcar(n) { const v = new Set(this.leer()); v.add(n); this.visto = [...v];
    try { localStorage.setItem('estrellas', JSON.stringify(this.visto)); } catch {} },
  visto: []
};
memoria.visto = memoria.leer();
/* Ilustración con alternativa si el archivo no está */
function ilustracion(n, alt) {
  return `<figure class="lamina"><img src="assets/images/ilustracion${n}.png" alt="Ilustración: ${esc(alt)}" loading="lazy"
    onerror="this.parentNode.classList.add('falta');this.remove()"><figcaption>✦<br>Ilustración pendiente<br><small>ilustracion${n}.png</small></figcaption></figure>`;
}
