/* Sección 4: Una carta desde nuestro futuro */
const sobre = `<div class="envelope" aria-hidden="true"><div class="hojita"></div><div class="frente"></div><div class="solapa"></div><span>✦</span></div>`;

App.pantallas.capsula = m => {
  m.innerHTML = `<section class="centro capsula">${sobre}<h1>Una carta desde nuestro futuro</h1>
    <p class="frase">Hay cosas que todavía no sabemos, lugares que aún no conocemos y momentos que todavía no hemos vivido. Pero hay algo que sí podemos hacer: imaginar el futuro que queremos construir.</p>
    <button class="boton" id="abrir">Abrir la cápsula</button></section>`;
  $('#abrir', m).onclick = e => { e.target.disabled = true; $('.capsula', m).classList.add('abierta'); despues(2800, () => ir('carta2036')); };
};

App.pantallas.carta2036 = m => m.innerHTML = `<section class="hoja papel especial acercar"><p class="fecha">2036</p>
  <div class="manuscrita lora">${parrafos(TEXTOS.carta2036)}</div>
  <button class="boton oscuro" data-ir="estrellas">Continuar</button></section>`;

App.pantallas.estrellas = m => {
  m.innerHTML = `<section class="centro"><div class="dos" role="img" aria-label="Dos estrellas juntas en el cielo nocturno"><i>✦</i><i>✦</i></div>
    <p class="frase grande lento2">Nuestra historia no termina aquí. Apenas estamos comenzando.</p>
    <div class="controles lento3"><button class="boton" data-ir="apertura">Volver al inicio</button><button class="suave" id="cerrar">Cerrar la experiencia</button></div></section>`;
  $('#cerrar', m).onclick = () => { document.body.classList.add('cerrado'); $('.controles', m).innerHTML = '<button class="suave" data-ir="apertura">Volver a abrir</button>'; };
};
