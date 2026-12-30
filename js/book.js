/* Sección 2: 365 días eligiéndote */
App.pantallas.portada = m => m.innerHTML = `<section class="centro"><div class="tapa">
  <span class="estrellita">✦ ✧ ✦</span><h1>365 días eligiéndote</h1><p>Elita y Juanma</p>
  <button class="boton" data-ir="indice">Abrir nuestro libro</button></div></section>`;

App.pantallas.indice = m => m.innerHTML = `<section class="hoja papel"><h2>Índice</h2><ol class="indice">${
  TEXTOS.capitulos.map((c,i)=>`<li><button data-ir="capitulo${i+1}"><span>Capítulo ${i+1}</span>${esc(c.titulo)}</button></li>`).join('')}</ol></section>`;

TEXTOS.capitulos.forEach((c,i) => {
  const n = i + 1, carta = n === 6;
  App.pantallas['capitulo'+n] = m => m.innerHTML = `<section class="hoja papel pagina ${carta?'especial':''}">
    <p class="rotulo">Capítulo ${n} de 6</p><h2>${esc(c.titulo)}</h2><div class="adorno">— ✦ —</div>
    ${carta ? `<details class="sobre"><summary>✉ Abrir la carta</summary><div class="manuscrita">${parrafos(c.parrafos)}</div></details>
               <p class="final-libro">Y todavía quedan muchas páginas por escribir...</p>
               <button class="boton oscuro" data-ir="universo">Ir a nuestro universo</button>`
            : parrafos(c.parrafos)}
    <div class="paginas">
      <button data-ir="${n>1?'capitulo'+(n-1):'portada'}">← Página anterior</button>
      <button data-ir="indice">Índice</button>
      <button data-ir="${n<6?'capitulo'+(n+1):'universo'}">Página siguiente →</button>
    </div></section>`;
});
