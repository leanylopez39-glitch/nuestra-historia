/* Sección 1: Nuestra película */
(() => {
const E = [
 ['Una partida cualquiera','Todo comenzó con una partida que no parecía tener nada de especial...','partida'],
 ['Una coincidencia inesperada','Hasta que apareció alguien que terminó cambiando el significado de aquel día.','encuentro'],
 ['Conversaciones interminables','Y sin darnos cuenta, siempre encontrábamos una razón para seguir hablando.','madrugada'],
 ['2 de mayo','A veces, los sentimientos aparecen mucho antes de que sepamos qué hacer con ellos.','confesion'],
 ['30 de diciembre','Porque algunas historias todavía tienen capítulos pendientes.','reencuentro'],
 ['31 de diciembre','Y entonces, entre tantas posibilidades, comenzamos a elegirnos.','comienzo']];

/* Escenarios simbólicos (sin personajes): pantallas, ventanas y estrellas */
const arte = tipo => {
  const estrella = (x,y,r,c='e') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const pantalla = (x,y) => `<g transform="translate(${x} ${y})"><rect width="84" height="56" rx="6" fill="#252844" stroke="#A69AAF"/><rect x="6" y="6" width="72" height="44" rx="3" fill="#EBD6B5" opacity=".85" class="luz"/><path d="M30 56h24l6 12H24z" fill="#66546B"/></g>`;
  const ventana = x => `<g transform="translate(${x} 45)"><rect width="110" height="130" rx="55" fill="#252844" stroke="#765747" stroke-width="5"/><path d="M55 3v125M3 70h104" stroke="#765747" stroke-width="3"/><rect x="38" y="92" width="34" height="56" rx="6" fill="#17172D" stroke="#A69AAF"/><rect x="42" y="98" width="26" height="42" fill="#EBD6B5" class="luz"/></g>`;
  const S = {
    partida: pantalla(158,80)+estrella(200,45,4),
    encuentro: pantalla(50,95)+pantalla(266,95)+`<path class="hilo" d="M92 90Q200 5 308 90"/>`+estrella(92,90,5)+estrella(308,90,5),
    madrugada: ventana(45)+ventana(245)+`<path d="M205 25a20 20 0 1 0 18 30 16 16 0 0 1-18-30z" fill="#EBD6B5"/>`,
    confesion: `<g transform="translate(130 70)"><rect width="140" height="90" rx="6" fill="#EBD6B5"/><path d="M0 4l70 50 70-50" fill="none" stroke="#765747" stroke-width="2"/></g>`+estrella(200,124,9)+estrella(120,50,3)+estrella(285,40,4),
    reencuentro: `<path class="hilo" d="M60 150Q130 60 185 100M340 60Q270 150 215 100"/>`+estrella(185,100,7)+estrella(215,100,7),
    comienzo: `<circle cx="200" cy="100" r="62" fill="#D5AD72" opacity=".12" class="luz"/><path class="hilo" d="M172 100h56"/>`+estrella(172,100,11)+estrella(228,100,11)
  };
  const fondo = [...Array(28)].map((_,i)=>estrella((i*97)%400,(i*53)%200,i%3?0.9:1.6,'f')).join('');
  return `<svg viewBox="0 0 400 200" class="arte" aria-hidden="true">${fondo}${S[tipo]}</svg>`;
};

/* Ilustración de cada escena; si falta, queda el escenario simbólico */
const escena = i => `<div class="toma">${arte(E[i][2])}<img src="assets/images/ilustracion${[1,2,3,5,7,8][i]}.png" alt="Escena: ${E[i][0]}" onerror="this.remove()"></div>`;

App.pantallas.apertura = m => m.innerHTML = `<section class="centro apertura">
  <h1 class="lento">Nuestra película</h1>
  <p class="frase lento2">Dos personas que no se estaban buscando, y coincidieron donde menos lo esperaban.</p>
  <button class="boton lento3" data-ir="trailer">▶ Comenzar</button></section>`;

App.pantallas.trailer = m => {
  m.innerHTML = `<section class="centro cine"><div id="cuadro" aria-live="polite"></div>
    <div class="controles"><button class="suave" id="pausa">Pausar</button><button class="suave" data-ir="sinopsis">Saltar tráiler</button></div></section>`;
  let i = 0, pausa = false;
  const dur = 9500, cuadro = $('#cuadro', m);
  const paso = () => {
    if (pausa) return;
    cuadro.innerHTML = i < E.length
      ? `<div class="plano"><p class="rotulo">${E[i][0]}</p>${escena(i)}<p class="frase">${E[i][1]}</p></div>`
      : `<div class="plano"><h1>Y esta es nuestra historia</h1><button class="boton" data-ir="sinopsis">Continuar</button></div>`;
    if (i++ < E.length) despues(dur, paso);
  };
  $('#pausa', m).onclick = e => {
    pausa = !pausa; e.target.textContent = pausa ? 'Seguir' : 'Pausar';
    m.firstElementChild.classList.toggle('en-pausa', pausa);
    App.timers.forEach(clearTimeout);
    if (!pausa) { i = Math.max(0, i - 1); paso(); }
  };
  paso();
};

App.pantallas.sinopsis = m => m.innerHTML = `<section class="hoja cartel">
  <p class="rotulo">Sinopsis</p><h2>Nuestra película</h2><img class="portada-sinopsis" src="assets/images/ilustracion12.png" alt="Elita y Juanma mirando una estrella fugaz" onerror="this.remove()">
  <p>${esc(SINOPSIS)}</p></section>`;

const linea = [
 ['El encuentro en Roblox','Una partida cualquiera.'],
 ['Las primeras conversaciones','«Quizás nos despertamos tan temprano porque queríamos seguir hablando ayer».'],
 ['La confesión · 2 de mayo','Ambos dejamos de guardar en silencio algo que ya estaba creciendo entre nosotros.'],
 ['El periodo sin hablar · principios de junio','Nuestra historia todavía tenía algo pendiente.'],
 ['El reencuentro · 30 de diciembre','Y entonces llegó el 30 de diciembre.'],
 ['El comienzo · 31 de diciembre','Y acepté.']];
App.pantallas.linea = m => {
  m.innerHTML = `<section class="hoja noche"><h2>Nuestra línea del tiempo</h2><p class="nota">Toca cada momento.</p><ol class="tiempo">${
    linea.map(([t,d],i)=>`<li><button aria-expanded="${!i}"><b>${t}</b><span>${d}</span></button></li>`).join('')}</ol></section>`;
  m.querySelectorAll('.tiempo button').forEach(b => b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));
};

App.pantallas.creditos = m => m.innerHTML = `<section class="centro creditos"><div class="rodar">
  <p class="rotulo">Protagonistas</p><h2>Elita y Juanma</h2>
  <p class="rotulo">Historia</p><h3>Una coincidencia que se convirtió en algo importante</h3>
  <p class="rotulo">Género</p><h3>Romance, recuerdos y nuevas oportunidades</h3>
  <p class="rotulo">Comienzo de la relación</p><h3>31 de diciembre</h3>
  <h2 class="continuara">Continuará...</h2></div></section>`;

App.pantallas.paso = m => m.innerHTML = `<section class="centro"><div class="transforma" aria-hidden="true"><i>✦</i><b></b></div>
  <p class="frase lento3">Porque hay historias que merecen ser recordadas una y otra vez.</p>
  <button class="boton lento3" data-ir="portada">Abrir el libro</button></section>`;
})();
