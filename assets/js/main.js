/* ============================================================
   INFORME VISA · Ayuntamiento de Almería
   main.js — lógica de la landing (sin dependencias externas)
   Organizado en módulos independientes e inicializados al final.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initVolverArriba();
  initTabsCategorias();
  initPodcastPlayers();
  initQuiz();
  initAnioFooter();
});

/* ------------------------------------------------------------
   NAVEGACIÓN (menú móvil + cierre al hacer clic en un enlace)
   ------------------------------------------------------------ */
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const enlaces = document.querySelector('.nav-enlaces');
  if (!toggle || !enlaces) return;

  toggle.addEventListener('click', () => {
    const abierto = enlaces.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', String(abierto));
  });

  enlaces.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      enlaces.classList.remove('abierto');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ------------------------------------------------------------
   ANIMACIONES AL APARECER (IntersectionObserver)
   ------------------------------------------------------------ */
function initScrollReveal() {
  const elementos = document.querySelectorAll('.reveal, .reveal-stagger');
  if (!('IntersectionObserver' in window) || elementos.length === 0) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  elementos.forEach((el) => observador.observe(el));
}

/* ------------------------------------------------------------
   BOTÓN "VOLVER ARRIBA"
   ------------------------------------------------------------ */
function initVolverArriba() {
  const boton = document.querySelector('.volver-arriba');
  if (!boton) return;
  window.addEventListener('scroll', () => {
    boton.classList.toggle('visible', window.scrollY > 700);
  });
  boton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------
   AÑO DINÁMICO EN EL FOOTER
   ------------------------------------------------------------ */
function initAnioFooter() {
  const span = document.getElementById('anio-actual');
  if (span) span.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------
   PESTAÑAS DE CATEGORÍAS — SECCIÓN "EXPLORA EL INFORME"
   ------------------------------------------------------------ */
function initTabsCategorias() {
  const tabs = document.querySelectorAll('.tab-cat');
  const paneles = document.querySelectorAll('.panel-cat');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activarTab(tab));
  });

  function activarTab(tabActiva) {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tabActiva)));
    const destino = tabActiva.getAttribute('data-panel');
    paneles.forEach((panel) => {
      panel.classList.toggle('activo', panel.id === destino);
    });
  }
}

/* ------------------------------------------------------------
   REPRODUCTORES DE PODCAST (biblioteca tipo streaming)
   Solo un episodio suena a la vez.
   ------------------------------------------------------------ */
function initPodcastPlayers() {
  const episodios = document.querySelectorAll('.episodio');
  if (!episodios.length) return;

  let audioActivo = null;

  episodios.forEach((episodio) => {
    const audio = episodio.querySelector('audio');
    const botonPlay = episodio.querySelector('.btn-play');
    const barra = episodio.querySelector('.barra-progreso');
    const relleno = episodio.querySelector('.barra-progreso-relleno');
    const tiempoActual = episodio.querySelector('.tiempo-actual');
    const tiempoTotal = episodio.querySelector('.tiempo-total');
    const iconoPlay = episodio.querySelector('.icono-play');
    const iconoPause = episodio.querySelector('.icono-pause');
    if (!audio || !botonPlay) return;

    botonPlay.addEventListener('click', () => {
      if (audio.paused) {
        if (audioActivo && audioActivo !== audio) {
          audioActivo.pause();
        }
        audio.play();
        audioActivo = audio;
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', () => {
      iconoPlay && iconoPlay.classList.add('oculto');
      iconoPause && iconoPause.classList.remove('oculto');
      botonPlay.setAttribute('aria-label', 'Pausar episodio');
    });
    audio.addEventListener('pause', () => {
      iconoPlay && iconoPlay.classList.remove('oculto');
      iconoPause && iconoPause.classList.add('oculto');
      botonPlay.setAttribute('aria-label', 'Reproducir episodio');
    });

    audio.addEventListener('loadedmetadata', () => {
      if (tiempoTotal) tiempoTotal.textContent = formatearTiempo(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      if (relleno) relleno.style.width = pct + '%';
      if (tiempoActual) tiempoActual.textContent = formatearTiempo(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      if (relleno) relleno.style.width = '0%';
      if (tiempoActual) tiempoActual.textContent = '0:00';
    });

    if (barra) {
      barra.addEventListener('click', (evento) => {
        if (!audio.duration) return;
        const rect = barra.getBoundingClientRect();
        const ratio = (evento.clientX - rect.left) / rect.width;
        audio.currentTime = ratio * audio.duration;
      });
    }
  });
}

function formatearTiempo(segundos) {
  if (!isFinite(segundos)) return '0:00';
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/* ------------------------------------------------------------
   QUIZ INTERACTIVO — "¿TE ATREVES?"
   Preguntas basadas en los datos oficiales del Informe VISA 2024.
   ------------------------------------------------------------ */
const PREGUNTAS_QUIZ = [
  {
    pregunta: '¿Qué significa VISA en el nombre del informe?',
    opciones: [
      'Visión Integrada y Simplificada Anual',
      'Valoración Integral de Servicios del Ayuntamiento',
      'Vigilancia Institucional y Seguimiento Anual',
    ],
    correcta: 0,
  },
  {
    pregunta: '¿Cuántos habitantes tenía Almería en 2024?',
    opciones: ['150.000', '205.898', '300.000'],
    correcta: 1,
  },
  {
    pregunta: '¿Cuántos barrios tiene la ciudad?',
    opciones: ['20', '34', '50'],
    correcta: 1,
  },
  {
    pregunta: '¿En cuántos distritos se organiza Almería?',
    opciones: ['2', '4', '6'],
    correcta: 1,
  },
  {
    pregunta: '¿Cuánto ingresó el Ayuntamiento en 2024?',
    opciones: ['150 millones €', '267,5 millones €', '400 millones €'],
    correcta: 1,
  },
  {
    pregunta: '¿Qué porcentaje se redujo la deuda municipal?',
    opciones: ['5%', '14,5%', '25%'],
    correcta: 1,
  },
  {
    pregunta: '¿Cuántos concejales forman el Pleno?',
    opciones: ['15', '21', '27'],
    correcta: 2,
  },
  {
    pregunta: '¿Cuántas personas trabajan en el Ayuntamiento?',
    opciones: ['500', '1.334', '3.000'],
    correcta: 1,
  },
  {
    pregunta: '¿Cuántos ejes estratégicos tiene la Agenda Urbana?',
    opciones: ['2', '4', '6'],
    correcta: 1,
  },
  {
    pregunta: '¿Qué eje tiene mayor inversión?',
    opciones: ['Almería inclusiva', 'Almería cultural', 'Almería productiva, innovadora y digital'],
    correcta: 2,
  },
];

const MENSAJES_RESULTADO = [
  { min: 0, max: 3, titulo: 'Un buen comienzo', mensaje: 'Todavía hay mucho por descubrir sobre tu ciudad. Échale un vistazo al informe y vuelve a intentarlo.' },
  { min: 4, max: 6, titulo: '¡Vas por buen camino!', mensaje: 'Conoces bastante bien Almería. Explora el informe completo y suma algunos puntos más.' },
  { min: 7, max: 9, titulo: '¡Casi experto o experta!', mensaje: 'Dominas los datos clave del Informe VISA. Solo te falta un empujón para el pleno.' },
  { min: 10, max: 10, titulo: '¡Enhorabuena, eres un/a experto/a en Almería!', mensaje: 'Te sabes el Informe VISA al dedillo. La ciudad no tiene secretos para ti.' },
];

function initQuiz() {
  const shell = document.querySelector('.quiz-shell');
  if (!shell) return;

  const pantallaIntro = shell.querySelector('#quiz-intro');
  const pantallaPregunta = shell.querySelector('#quiz-pregunta-pantalla');
  const pantallaResultado = shell.querySelector('#quiz-resultado-pantalla');
  const btnEmpezar = shell.querySelector('#quiz-empezar');
  const btnReiniciar = shell.querySelector('#quiz-reiniciar');
  const btnSiguiente = shell.querySelector('#quiz-siguiente');

  const elNumPregunta = shell.querySelector('.quiz-pregunta-num');
  const elPregunta = shell.querySelector('.quiz-pregunta');
  const elOpciones = shell.querySelector('.quiz-opciones');
  const elFeedback = shell.querySelector('.quiz-feedback');

  const progresoRelleno = shell.querySelector('.quiz-progreso-relleno');
  const progresoTxt = shell.querySelector('.quiz-progreso-txt');

  const aro = shell.querySelector('.quiz-resultado .aro');
  const aroStrong = aro ? aro.querySelector('strong') : null;
  const resultadoTitulo = shell.querySelector('.quiz-resultado h3');
  const resultadoMsg = shell.querySelector('.quiz-resultado-msg');

  let indice = 0;
  let aciertos = 0;
  let respondida = false;

  function mostrarPantalla(pantalla) {
    [pantallaIntro, pantallaPregunta, pantallaResultado].forEach((p) => {
      if (p) p.classList.toggle('activa', p === pantalla);
    });
  }

  function actualizarProgreso() {
    const pct = (indice / PREGUNTAS_QUIZ.length) * 100;
    if (progresoRelleno) progresoRelleno.style.width = pct + '%';
    if (progresoTxt) progresoTxt.textContent = `${indice} / ${PREGUNTAS_QUIZ.length}`;
  }

  function pintarPregunta() {
    respondida = false;
    const datos = PREGUNTAS_QUIZ[indice];
    elNumPregunta.textContent = `Pregunta ${indice + 1} de ${PREGUNTAS_QUIZ.length}`;
    elPregunta.textContent = datos.pregunta;
    elFeedback.classList.remove('mostrar', 'ok', 'ko');
    elFeedback.textContent = '';
    btnSiguiente.parentElement.style.visibility = 'hidden';

    elOpciones.innerHTML = '';
    const letras = ['A', 'B', 'C'];
    datos.opciones.forEach((texto, i) => {
      const li = document.createElement('li');
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'quiz-opcion';
      boton.innerHTML = `<span class="letra">${letras[i]}</span><span>${texto}</span>`;
      boton.addEventListener('click', () => seleccionarRespuesta(i, boton));
      li.appendChild(boton);
      elOpciones.appendChild(li);
    });

    actualizarProgreso();
  }

  function seleccionarRespuesta(i, botonPulsado) {
    if (respondida) return;
    respondida = true;
    const datos = PREGUNTAS_QUIZ[indice];
    const esCorrecta = i === datos.correcta;

    const botones = elOpciones.querySelectorAll('.quiz-opcion');
    botones.forEach((b, idx) => {
      b.disabled = true;
      if (idx === datos.correcta) b.classList.add('correcta');
      if (idx === i && !esCorrecta) b.classList.add('incorrecta');
    });

    if (esCorrecta) {
      aciertos += 1;
      elFeedback.textContent = '¡Correcto! ' + fraseAnimo(true);
      elFeedback.classList.add('mostrar', 'ok');
    } else {
      elFeedback.textContent = 'No exactamente. ' + fraseAnimo(false);
      elFeedback.classList.add('mostrar', 'ko');
    }

    btnSiguiente.parentElement.style.visibility = 'visible';
    btnSiguiente.textContent = indice === PREGUNTAS_QUIZ.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';
  }

  function fraseAnimo(ok) {
    const frasesOk = ['Sigues muy atento a los datos de tu ciudad.', 'Ese lo tenías clarísimo.', 'Así se conoce Almería.'];
    const frasesKo = ['Está en el Informe VISA, ¡lo descubrirás!', 'No pasa nada, sigue jugando.', 'Un dato curioso para recordar.'];
    const lista = ok ? frasesOk : frasesKo;
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function siguiente() {
    indice += 1;
    if (indice >= PREGUNTAS_QUIZ.length) {
      mostrarResultado();
    } else {
      pintarPregunta();
    }
  }

  function mostrarResultado() {
    actualizarProgreso();
    const pct = Math.round((aciertos / PREGUNTAS_QUIZ.length) * 100);
    if (aro) aro.style.setProperty('--pct', pct);
    if (aroStrong) aroStrong.textContent = `${aciertos}/${PREGUNTAS_QUIZ.length}`;

    const nivel = MENSAJES_RESULTADO.find((m) => aciertos >= m.min && aciertos <= m.max) || MENSAJES_RESULTADO[0];
    if (resultadoTitulo) resultadoTitulo.textContent = nivel.titulo;
    if (resultadoMsg) resultadoMsg.textContent = nivel.mensaje;

    mostrarPantalla(pantallaResultado);
    lanzarConfeti(shell);
  }

  function reiniciar() {
    indice = 0;
    aciertos = 0;
    mostrarPantalla(pantallaIntro);
  }

  btnEmpezar && btnEmpezar.addEventListener('click', () => {
    indice = 0;
    aciertos = 0;
    mostrarPantalla(pantallaPregunta);
    pintarPregunta();
  });
  btnSiguiente && btnSiguiente.addEventListener('click', siguiente);
  btnReiniciar && btnReiniciar.addEventListener('click', reiniciar);
}

/* Pequeño efecto de confeti CSS al terminar el quiz (decorativo, discreto) */
function lanzarConfeti(contenedor) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colores = ['#d81e2c', '#c9971f', '#123a63', '#2e7d32'];
  for (let i = 0; i < 24; i += 1) {
    const trozo = document.createElement('span');
    const color = colores[i % colores.length];
    const izquierda = Math.random() * 100;
    const retraso = Math.random() * 0.4;
    const duracion = 1.6 + Math.random() * 0.9;
    trozo.style.cssText = `
      position:absolute; top:-10px; left:${izquierda}%; width:8px; height:8px;
      background:${color}; opacity:.9; border-radius:2px; pointer-events:none;
      animation: caer-confeti ${duracion}s ease-in ${retraso}s forwards;
      z-index: 5;
    `;
    contenedor.appendChild(trozo);
    setTimeout(() => trozo.remove(), (duracion + retraso) * 1000 + 100);
  }
}

const estiloConfeti = document.createElement('style');
estiloConfeti.textContent = `
@keyframes caer-confeti {
  to { transform: translateY(420px) rotate(280deg); opacity: 0; }
}`;
document.head.appendChild(estiloConfeti);
