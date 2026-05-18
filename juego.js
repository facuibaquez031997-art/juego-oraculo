// ============================================================
//  VIDEOJUEGO — El Oráculo
//  Demostración en vivo: while, if/else, variables, DOM básico
// ============================================================

// --- Estado del juego ---
let numeroSecreto = generarNumero();
let intentos = 0;
let juegoActivo = true;

function generarNumero() {
  return Math.floor(Math.random() * 100) + 1;
};

function adivinar() {
  const aleatorio = document.getElementById("inputNumero");
  const intento = Number(aleatorio.value);

  if (!juegoActivo) return;

  if (!intento || intento < 1 || intento > 100) {
    mostrarMensaje("Por favor ingresar un número entre 1 y 100! Máquina que no vuelva a suceder 😒");
    mostrarIntentos(`Intentos: ${intentos}`);
    return;
  };

  intentos++;

  if (intento === numeroSecreto) {
    mostrarMensaje(`Felicitaciones Crak!!! Adivinaste el Número: ${numeroSecreto}. Titan!!! 😎`);
    mostrarIntentos(`Lo lograste en Intentos: ${intentos}`);
    juegoActivo = false;
    document.getElementById("btnReset").style.display = "inline-block";
  } else if (intento < numeroSecreto) {
    mostrarMensaje("Le pifiaste Tigre de Bengala el Número Secreto es mayor!!! 🙄");
    mostrarIntentos(`Intentos: ${intentos}`);
  } else {
    mostrarMensaje("Le pifiaste Máquina del Mal! el Número Secreto es menor!!! 😢")
    mostrarIntentos(`Intentos: ${intentos}`);
  };

  input.value = "";
};

function reiniciar() {
  numeroSecreto = generarNumero();
  intentos = 0;
  juegoActivo = true;
  mostrarMensaje("");
  mostrarIntentos("");
  document.getElementById("btnReset").style.display = "none";
  document.getElementById("inputNumero").value = "";
};

// --- Helpers de UI ---

function mostrarMensaje(texto) {
  document.getElementById("mensaje").textContent = texto;
};

function mostrarIntentos(texto) {
  document.getElementById("intentos").textContent = texto;
};


// Permitir presionar Enter para adivinar
document.getElementById("inputNumero").addEventListener("keydown", function (e) {
    if (e.key === "Enter") adivinar();
});
