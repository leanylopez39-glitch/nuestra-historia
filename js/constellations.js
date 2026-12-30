/* Sección 3: Un universo donde coincidimos */
(() => {
const R = TEXTOS.recuerdos;
const grupos = [[0,1],[2,3,4],[5,6],[7,8,9,10],[11]];
/* [estrella principal, ...recuerdos] en % del mapa */
const movil = [
 [[30,5],[16,11],[64,9]], [[68,22],[84,29],[48,28],[30,21]], [[30,43],[18,51],[62,47]],
 [[66,62],[84,69],[62,74],[36,72],[20,63]], [[48,88],[52,95]]];
const ancho = [
 [[11,30],[6,56],[18,48]], [[30,62],[24,83],[38,82],[36,44]], [[50,30],[44,55],[57,50]],
 [[72,58],[64,78],[75,86],[84,72],[82,40]], [[92,25],[93,52]]];

App.pantallas.universo = m => m.innerHTML = `<section class="centro">
  <h1 class="lento">Un universo donde coincidimos</h1>
  <p class="frase lento2">Hay recuerdos que se quedan con nosotros. Algunos son pequeños, otros cambian nuestra historia, pero todos forman parte del mismo universo.</p>
  <p class="nota lento3">Toca las estrellas para explorar.</p>
  <button class="boton lento3" data-ir="mapa">✦ Explorar las estrellas</button></section>`;

App.pantallas.mapa = m => {
  const dibujar = () => {
    const P = matchMedia('(min-width:800px)').matches ? ancho : movil;
    const l = (a,b,c='') => `<line class="${c}" x1="${a[0]}%" y1="${a[1]}%" x2="${b[0]}%" y2="${b[1]}%"/>`;
    let lineas = '', botones = '';
    P.forEach((g,k) => {
      const todo = grupos[k].every(i => memoria.visto.includes(i));
      if (k) lineas += l(P[k-1][0], g[0], 'union');
      g.slice(1).forEach((p,j) => {
        const i = grupos[k][j], v = memoria.visto.includes(i);
        lineas += l(g[0], p, v?'vista':'');
        botones += `<button class="astro ${v?'visto':''}" style="left:${p[0]}%;top:${p[1]}%" data-ir="recuerdo${i+1}"
          aria-label="Recuerdo ${R[i].num}: ${esc(R[i].titulo)}${v?' (visitado)':''}"><i>${v?'✓':'✦'}</i><span>${R[i].num}</span></button>`;
      });
      botones += `<button class="astro principal ${todo?'visto':''}" style="left:${g[0][0]}%;top:${g[0][1]}%" data-ir="recuerdo${grupos[k][0]+1}"
        aria-label="Constelación ${esc(TEXTOS.constelaciones[k])}"><i>✶</i><span>0${k+1} · ${esc(TEXTOS.constelaciones[k])}</span></button>`;
    });
    $('#mapa').innerHTML = `<svg aria-hidden="true">${lineas}</svg>${botones}`;
  };
  m.innerHTML = `<section class="mapa-caja"><p class="nota">${memoria.visto.length} de 12 recuerdos visitados</p><div id="mapa"></div>
    <details class="lista"><summary>Ver como lista</summary>${grupos.map((g,k)=>`<h3>${esc(TEXTOS.constelaciones[k])}</h3>${
      g.map(i=>`<button class="suave" data-ir="recuerdo${i+1}">${memoria.visto.includes(i)?'✓':'✦'} ${R[i].num} ${esc(R[i].titulo)}</button>`).join('')}`).join('')}</details>
    <button class="boton" data-ir="cierre">${memoria.visto.length===12?'✨ Ver el cierre de la constelación':'Ir al cierre'}</button></section>`;
  dibujar();
  App.redibujar = dibujar;
};

R.forEach((r,i) => App.pantallas['recuerdo'+(i+1)] = m => {
  memoria.marcar(i);
  const k = grupos.findIndex(g => g.includes(i));
  m.innerHTML = `<article class="recuerdo"><header><p class="rotulo">${esc(TEXTOS.constelaciones[k])} · Recuerdo ${r.num}</p><h2>${esc(r.titulo)}</h2></header>
    ${ilustracion(r.img, r.titulo)}<div class="relato">${parrafos(r.parrafos)}
    <div class="paginas"><button data-ir="mapa">✦ Volver al mapa</button>
    <button data-ir="${i<11?'recuerdo'+(i+2):'cierre'}">${i<11?'Recuerdo siguiente →':'Cierre →'}</button></div></div></article>`;
});

App.pantallas.cierre = m => m.innerHTML = `<section class="centro">
  <div class="cinco" aria-label="Las cinco constelaciones iluminadas" role="img">${grupos.map((_,k)=>`<i style="animation-delay:${k*.9}s">✶</i>`).join('<b></b>')}</div>
  <p class="frase grande lento3">${esc(TEXTOS.cierre)}</p>
  <button class="boton lento4" data-ir="capsula">Abrir la cápsula del tiempo</button></section>`;
})();
