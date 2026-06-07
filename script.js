const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const music = document.getElementById("music");
const text = document.getElementById("text");

const mensaje = "Hola 💖 quería hacerte algo diferente... algo que no se borre como un mensaje normal.";

let i = 0;

envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.classList.remove("hidden");
  music.play();
  escribir();
});

function escribir() {
  if (i < mensaje.length) {
    text.innerHTML += mensaje.charAt(i);
    i++;
    setTimeout(escribir, 50);
  }
}

function mensajeSecreto() {
  document.getElementById("secret").classList.remove("hidden");
}
