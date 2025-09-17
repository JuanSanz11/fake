const hackText = document.getElementById("hack-text");
const keySound = document.getElementById("key-sound");
const accessBtn = document.getElementById("access-btn");

const lines = [
  "Iniciando protocolo de intrusión...",
  "Conectando a servidor de Instagram...",
  "Bypassing firewall...",
  "Acceso root obtenido.",
  "Descargando base de datos de tu ex 😅...",
  "Compilando evidencia...",
  "Listo para el acceso."
];

let lineIndex = 0;
let charIndex = 0;

function typeLine() {
  if (lineIndex < lines.length) {
    if (charIndex < lines[lineIndex].length) {
      hackText.textContent += lines[lineIndex][charIndex];
      keySound.currentTime = 0;
      keySound.play();
      charIndex++;
      setTimeout(typeLine, 50);
    } else {
      hackText.textContent += "\n";
      lineIndex++;
      charIndex = 0;
      setTimeout(typeLine, 500);
    }
  }
}

typeLine();

accessBtn.addEventListener("click", () => {
  alert("Acceso concedido. Bienvenido al sistema.");
});
