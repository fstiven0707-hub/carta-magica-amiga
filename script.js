let level = 0;
let count = 0;
let speed = 0;

// =========================
// 🎬 INICIO DEL JUEGO
// =========================

function startGame() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("story").classList.remove("hidden");

  document.getElementById("music").play();
  typeStory();
}

// =========================
// 📖 HISTORIA TIPO TYPING
// =========================

let storyText = "Has sido elegido para una misión especial... algo oculto quiere ser descubierto.";
let i = 0;

function typeStory() {
  if (i < storyText.length) {
    document.getElementById("storyText").innerHTML += storyText.charAt(i);
    i++;
    setTimeout(typeStory, 40);
  }
}

function nextStory() {
  document.getElementById("story").classList.add("hidden");
  document.getElementById("level1").classList.remove("hidden");
}

// =========================
// 🔐 NIVEL 1
// =========================

function win1() {
  document.getElementById("msg1").innerHTML = "✔ Correcto...";
  setTimeout(() => {
    document.getElementById("level1").classList.add("hidden");
    document.getElementById("level2").classList.remove("hidden");
    moveButton();
  }, 1000);
}

function fail() {
  document.getElementById("msg1").innerHTML = "❌ Intenta de nuevo...";
}

// =========================
// 🎯 NIVEL 2 (BOTÓN QUE SE MUEVE)
// =========================

function moveButton() {
  let btn = document.getElementById("movingBtn");

  setInterval(() => {
    btn.style.position = "absolute";
    btn.style.top = Math.random() * 300 + "px";
    btn.style.left = Math.random() * 300 + "px";
  }, 900);
}

function clickTarget() {
  count++;
  document.getElementById("counter").innerHTML = count + " / 7";

  if (count >= 7) {
    document.getElementById("level2").classList.add("hidden");
    document.getElementById("level3").classList.remove("hidden");
  }
}

// =========================
// 🧠 NIVEL 3
// =========================

function check3(ans) {
  if (ans === "a") {
    document.getElementById("msg3").innerHTML = "✔ Correcto";
    setTimeout(() => {
      document.getElementById("level3").classList.add("hidden");
      document.getElementById("level4").classList.remove("hidden");
    }, 1000);
  } else {
    document.getElementById("msg3").innerHTML = "❌ Incorrecto";
  }
}

// =========================
// 🕵️ NIVEL 4
// =========================

function code(ok) {
  if (ok) {
    document.getElementById("msg4").innerHTML = "✔ Acceso permitido";
    setTimeout(() => {
      document.getElementById("level4").classList.add("hidden");
      document.getElementById("level5").classList.remove("hidden");
    }, 1000);
  } else {
    document.getElementById("msg4").innerHTML = "❌ Código inválido";
  }
}

// =========================
// 🎮 NIVEL 5 (CLICK RÁPIDO)
// =========================

function speedClick() {
  speed++;
  document.getElementById("speedCount").innerHTML = speed;

  if (speed >= 10) {
    document.getElementById("level5").classList.add("hidden");
    document.getElementById("level6").classList.remove("hidden");
  }
}

// =========================
// 💖 NIVEL 6
// =========================

function heart(ok) {
  if (ok) {
    document.getElementById("msg6").innerHTML = "✔ Lo encontraste 💖";
    setTimeout(() => {
      document.getElementById("level6").classList.add("hidden");
      document.getElementById("lore").classList.remove("hidden");
    }, 1000);
  } else {
    document.getElementById("msg6").innerHTML = "❌ No es ese...";
  }
}

// =========================
// 📜 LORE FINAL
// =========================

function finalLevel() {
  document.getElementById("lore").classList.add("hidden");
  document.getElementById("final").classList.remove("hidden");

  let finalText = "Has completado la misión... este mensaje fue creado solo para ti 💖";

  let j = 0;

  function writeFinal() {
    if (j < finalText.length) {
      document.getElementById("finalText").innerHTML += finalText.charAt(j);
      j++;
      setTimeout(writeFinal, 50);
    }
  }

  writeFinal();
}
