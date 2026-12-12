// ===== CAMBIA AQUÍ TUS DATOS =====
const NOMBRES = "Tú y yo";
const FECHA_INICIO = "2025-09-12"; // año-mes-día
const CARTA = `
Una carta para ti, mi amor ❤️

Mi amor:

Hoy quiero dedicarte estas palabras para recordarte lo especial que eres para mí. No sé si existen palabras suficientes para expresar todo lo que siento por ti, pero quiero que sepas que desde que llegaste a mi vida, mis días tienen una razón más para sonreír.

Gracias por cada sonrisa, cada abrazo, cada beso, cada momento juntos y hasta por esos pequeños detalles que quizás parecen insignificantes, pero que para mí significan muchísimo. Gracias por tu paciencia, por tu cariño y por hacerme sentir que tengo a alguien maravilloso a mi lado.

Sé que no todos los días son perfectos, que a veces podemos tener diferencias o momentos difíciles, pero quiero que sepas que mi deseo sigue siendo el mismo: continuar eligiéndote, cuidándote, apoyándote y construyendo muchos recuerdos bonitos contigo.

Feliz aniversario, mi amor. ❤️

Gracias por ser parte de mi vida y por permitirme ser parte de la tuya. Que este sea un aniversario más de los muchos que todavía nos esperan.

Te amo muchísimo, y si algo tengo claro, es que quiero seguir sumando meses, años y momentos inolvidables a tu lado.`;
const FOTOS = [
  { archivo: "fotos/6.jpeg", frase: "" },
  { archivo: "fotos/2.jpeg", frase: "" },
  { archivo: "fotos/3.jpeg", frase: "" },
  { archivo: "fotos/8.jpeg", frase: "" },
];
const RAZONES = [
  "Tu risa me cambia el día",
  "Me escuchas de verdad",
  "Tus abrazos se sienten como casa",
  "Crees en mí",
  "Haces especial lo más simple",
  "Porque eres tú",
];
// =================================

const $ = id => document.getElementById(id);
$("nombres").textContent = NOMBRES;
$("carta").textContent = CARTA;

// Estrellas
for (let n = 0; n < 70; n++) {
  const e = document.createElement("i");
  e.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;
  $("cielo").append(e);
}

// Slider
let actual = 0, turno;
FOTOS.forEach((f, n) => {
  const caja = document.createElement("div");
  caja.className = "foto";
  caja.textContent = "Coloca aquí " + f.archivo;
  const img = new Image();
  img.alt = f.frase;
  img.onerror = () => img.remove();
  img.src = f.archivo;
  caja.append(img);
  $("pista").append(caja);
  const punto = document.createElement("button");
  punto.setAttribute("aria-label", "Ver foto " + (n + 1));
  punto.onclick = () => ir(n);
  $("puntos").append(punto);
});

function ir(n) {
  actual = (n + FOTOS.length) % FOTOS.length;
  $("pista").style.transform = `translateX(-${actual * 100}%)`;
  $("frase").textContent = FOTOS[actual].frase;
  [...$("puntos").children].forEach((p, k) => p.classList.toggle("activo", k === actual));
  clearInterval(turno);
  turno = setInterval(() => ir(actual + 1), 4500);
}
$("antes").onclick = () => ir(actual - 1);
$("despues").onclick = () => ir(actual + 1);
let x = 0;
$("slider").ontouchstart = e => x = e.touches[0].clientX;
$("slider").ontouchend = e => {
  const d = e.changedTouches[0].clientX - x;
  if (Math.abs(d) > 40) ir(actual + (d < 0 ? 1 : -1));
};
ir(0);

// Contador de años, meses y días
const [a, m, d] = FECHA_INICIO.split("-").map(Number);
const hoy = new Date(); hoy.setHours(0,0,0,0);
const sumar = n => new Date(a, m - 1 + n, Math.min(d, new Date(a, m + n, 0).getDate()));
let meses = (hoy.getFullYear() - a) * 12 + hoy.getMonth() - (m - 1);
if (sumar(meses) > hoy) meses--;
const dias = Math.round((hoy - sumar(meses)) / 864e5);
[[Math.floor(meses/12), "año", "años"], [meses % 12, "mes", "meses"], [dias, "día", "días"]]
  .forEach(([n, uno, varios]) => $("reloj").insertAdjacentHTML("beforeend", `<div><b>${n}</b>${n === 1 ? uno : varios}</div>`));

// Música
const audio = $("audio");
const tocar = () => audio.play().catch(() => {});
audio.onplay = () => $("musica").textContent = "Pausar música";
audio.onpause = () => $("musica").textContent = "Poner música";
audio.onerror = () => $("musica").textContent = "Falta musica/cancion.mp3";
$("musica").onclick = () => audio.paused ? tocar() : audio.pause();
$("abrir").onclick = () => { $("portada").classList.add("fuera"); tocar(); ir(0); };
tocar(); // intenta reproducir al entrar

// ===== Detallitos =====
for (let n = 0; n < 14; n++) $("luces").append(document.createElement("i"));
for (let n = 0; n < 16; n++) {
  const p = document.createElement("i");
  p.className = "petalo";
  p.style.cssText = `left:${Math.random()*100}vw;animation-duration:${8+Math.random()*9}s;animation-delay:-${Math.random()*12}s`;
  document.body.append(p);
}
function estallido(x, y, total = 6) {
  for (let n = 0; n < total; n++) {
    const c = document.createElement("span");
    c.className = "chispa"; c.textContent = "♥";
    c.style.cssText = `left:${x}px;top:${y}px;--x:${Math.random()*200-100}px;--y:${Math.random()*200-130}px`;
    document.body.append(c);
    setTimeout(() => c.remove(), 1000);
  }
}
document.addEventListener("pointerdown", e => estallido(e.clientX, e.clientY));

RAZONES.forEach(texto => {
  const b = document.createElement("button");
  b.textContent = "♥";
  b.onclick = () => { const v = b.classList.toggle("vista"); b.textContent = v ? texto : "♥"; };
  $("razones").append(b);
});
$("sobre").onclick = () => { $("sobre").hidden = true; $("carta").hidden = false; };

// El botón "No" se escapa (juego)
const escapar = () => $("no").style.translate = `${Math.random()*180-90}px ${Math.random()*100-50}px`;
$("no").onpointerenter = escapar;
$("no").onclick = escapar;
$("si").onclick = () => {
  $("respuesta").textContent = "¡Te amo muchísimo!";
  $("no").hidden = true;
  estallido(innerWidth/2, innerHeight/2, 60);
};
