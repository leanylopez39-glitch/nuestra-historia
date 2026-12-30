/* Navegación, progreso y música */
(() => {
const S = [
 ['Película','Nuestra película',['apertura','trailer','sinopsis','linea','creditos','paso']],
 ['Libro','365 días eligiéndote',['portada','indice',...[1,2,3,4,5,6].map(n=>'capitulo'+n)]],
 ['Universo','Un universo donde coincidimos',['universo','mapa',...TEXTOS.recuerdos.map((_,i)=>'recuerdo'+(i+1)),'cierre']],
 ['Futuro','Una carta desde nuestro futuro',['capsula','carta2036','estrellas']]];
const orden = S.flatMap(s => s[2]);
$('#secciones').innerHTML = S.map((s,k)=>`<button data-ir="${s[2][0]}" title="${s[1]}" data-k="${k}">${s[0]}</button>`).join('');

App.pintar = () => {
  let id = location.hash.slice(1); if (!orden.includes(id)) id = 'apertura';
  App.timers.forEach(clearTimeout); App.timers = []; App.redibujar = null; App.actual = id;
  document.body.classList.remove('cerrado');
  const k = S.findIndex(s => s[2].includes(id)), lista = S[k][2], n = lista.indexOf(id), i = orden.indexOf(id);
  document.body.dataset.sec = k + 1;
  const m = $('#escena'); m.innerHTML = ''; App.pantallas[id](m);
  m.classList.remove('entra'); void m.offsetWidth; m.classList.add('entra');
  window.scrollTo(0, 0); m.focus({preventScroll:true});
  document.querySelectorAll('#secciones button').forEach(b => b.toggleAttribute('aria-current', +b.dataset.k === k));
  $('#donde').textContent = `${k+1}/4 · ${S[k][1]}`;
  $('#avance').style.width = (n+1)/lista.length*100 + '%';
  $('#anterior').disabled = i === 0; $('#siguiente').disabled = i === orden.length - 1;
};
const mover = d => { const i = orden.indexOf(App.actual) + d; if (orden[i]) ir(orden[i]); };
$('#anterior').onclick = () => mover(-1);
$('#siguiente').onclick = () => mover(1);
$('#inicio').onclick = () => ir('apertura');
document.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) ir(b.dataset.ir); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input')) return;
  if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1);
});
addEventListener('hashchange', App.pintar);
addEventListener('resize', () => App.redibujar && App.redibujar());

/* Cielo */
$('#cielo').innerHTML = [...Array(70)].map((_,i)=>`<i style="left:${(i*61.8)%100}%;top:${(i*37.3)%100}%;animation-delay:${(i%9)*.7}s;--t:${i%7?2:3}px"></i>`).join('');

/* Música: usa assets/audio/musica.mp3 si existe; si no, una melodía original generada aquí */
const mp3 = new Audio('assets/audio/musica.mp3'); mp3.loop = true;
let ctx, master, reloj, sonando = false, paso = 0;
const vol = () => $('#volumen').value / 100;
function nota(f, t, d, g) {
  const o = ctx.createOscillator(), a = ctx.createGain();
  o.type = 'sine'; o.frequency.value = f;
  a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .08); a.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(a).connect(master); o.start(t); o.stop(t + d);
}
const acordes = [[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];
function compas() {
  const c = acordes[paso++ % 4], t = ctx.currentTime + .05;
  nota(c[0]/2, t, 4.8, .12);
  [0,1,2,3,2,1].forEach((j,i) => nota(c[j]*2, t + i*.75, 2.2, .07));
}
function sintetizada() {
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.connect(ctx.destination); }
  master.gain.value = vol(); ctx.resume(); compas(); reloj = setInterval(compas, 4500);
}
function musica(on) {
  sonando = on; clearInterval(reloj);
  if (on) { mp3.volume = vol(); mp3.play().catch(() => sonando && sintetizada()); }
  else { mp3.pause(); ctx && ctx.suspend(); }
  $('#musicaOnOff').textContent = on ? 'Desactivar música' : 'Activar música';
  $('#musicaOnOff').setAttribute('aria-pressed', on);
}
$('#musicaOnOff').onclick = () => musica(!sonando);
$('#volumen').oninput = () => { mp3.volume = vol(); if (master) master.gain.value = vol(); };
$('#btnMusica').onclick = () => { const p = $('#panelMusica'); p.hidden = !p.hidden; $('#btnMusica').setAttribute('aria-expanded', !p.hidden); };
App.pintar();
})();
