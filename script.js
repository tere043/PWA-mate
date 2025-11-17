
const preguntasBase = [
  {
    pregunta: "¿Cuál es el resultado de multiplicar $\\frac{2x}{3} \\cdot \\frac{3}{4x}$?",
    opciones: [
      "1/2",
      "2",
      "1",
      "x/2"
    ],
    correcta: 0, // El índice 0 corresponde a "1/2"
    respuesta_valor: "1/2"
  },
  {
    pregunta: "Simplifica: $\\frac{5a}{6b} \\cdot \\frac{3b}{10a}$",
    opciones: [
      "1/4",
      "1/3",
      "1/2",
      "5/6"
    ],
    correcta: 0, // El índice 0 corresponde a "1/4"
    respuesta_valor: "1/4"
  },
  {
    pregunta: "Divide: $\\frac{4x}{9} \\, \\div \\, \\frac{2}{3x}$",
    opciones: [
      "2x²/3",
      "2x²/9",
      "2x²",
      "6x²/9"
    ],
    correcta: 0, // El índice 0 corresponde a "2x²/3"
    respuesta_valor: "2x²/3"
  },
  {
    pregunta: "¿Cuál es el resultado de $\\frac{7y}{2} \\, \\div \\, \\frac{y}{4}$?",
    opciones: [
      "14",
      "12y²",
      "14y",
      "7y/8"
    ],
    correcta: 0, // El índice 0 corresponde a "14"
    respuesta_valor: "14"
  },
  {
    pregunta: "Simplifica: $\\frac{3m}{5n} \\cdot \\frac{10n}{6m}$",
    opciones: [
      "1",
      "2",
      "3",
      "5"
    ],
    correcta: 0, // El índice 0 corresponde a "1"
    respuesta_valor: "1"
  }
];

let preguntas = [];
let indiceActual = 0;
let score = 0;
let respondido = false;

// ---------------------------
// ELEMENTOS DEL DOM
// ---------------------------

const idxSpan = document.getElementById("idx");
const totalSpan = document.getElementById("total");
const preguntaEl = document.getElementById("pregunta");
const opcionesEl = document.getElementById("opciones");
const feedbackEl = document.getElementById("feedback");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnReiniciar = document.getElementById("btnReiniciar");
const resultadoCard = document.getElementById("resultadoCard");
const resultadoTexto = document.getElementById("resultadoTexto");
const btnVolver = document.getElementById("btnVolver");

// ---------------------------
// INICIO DEL QUIZ
// ---------------------------

function iniciarCuestionario() {
  preguntas = [...preguntasBase];
  barajar(preguntas);

  indiceActual = 0;
  score = 0;
  totalSpan.textContent = preguntas.length;

  resultadoCard.style.display = "none";
  document.querySelector(".quiz-card").style.display = "block";

  mostrarPregunta();
}

function barajar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
}

// ---------------------------
// MOSTRAR PREGUNTA
// ---------------------------

function mostrarPregunta() {
  respondido = false;
  btnSiguiente.disabled = true;
  feedbackEl.textContent = "";
  opcionesEl.innerHTML = "";

  const actual = preguntas[indiceActual];

  idxSpan.textContent = indiceActual + 1;
  preguntaEl.innerHTML = actual.pregunta;

  actual.opciones.forEach((texto, i) => {
    const btn = document.createElement("button");
    btn.className = "btn opcion";
    btn.textContent = texto;
    btn.onclick = () => seleccionarRespuesta(i);
    opcionesEl.appendChild(btn);
  });


  if (window.MathJax) {
    MathJax.typesetPromise();
  }
}


// ---------------------------
// RESPUESTA
// ---------------------------

function seleccionarRespuesta(indiceSeleccionado) {
  if (respondido) return;

  respondido = true;
  const actual = preguntas[indiceActual];
  const botones = opcionesEl.querySelectorAll("button");

  botones.forEach((btn, i) => {
    btn.disabled = true;
    if (i === actual.correcta) {
      btn.classList.add("correcta");
    }
    if (i === indiceSeleccionado && i !== actual.correcta) {
      btn.classList.add("incorrecta");
    }
  });

  if (indiceSeleccionado === actual.correcta) {
    score++;
    feedbackEl.textContent = "✅ Correcto";
  } else {
    feedbackEl.textContent = "❌ Incorrecto";
  }

  btnSiguiente.disabled = false;
}

// ---------------------------
// SIGUIENTE PREGUNTA
// ---------------------------

btnSiguiente.addEventListener("click", () => {
  if (!respondido) return;

  indiceActual++;

  if (indiceActual >= preguntas.length) {
    mostrarResultadoFinal();
  } else {
    mostrarPregunta();
  }
});

// ---------------------------
// RESULTADO FINAL
// ---------------------------

function mostrarResultadoFinal() {
  document.querySelector(".quiz-card").style.display = "none";
  resultadoCard.style.display = "block";

  resultadoTexto.textContent = `Obtuviste ${score} de ${preguntas.length} respuestas correctas.`;
}

btnVolver.addEventListener("click", iniciarCuestionario);

// ---------------------------
// REINICIAR
// ---------------------------

btnReiniciar.addEventListener("click", iniciarCuestionario);

// ---------------------------
// ARRANCAR
// ---------------------------

iniciarCuestionario();