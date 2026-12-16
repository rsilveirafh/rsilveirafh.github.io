// Vida da sala: relógio com a hora de quem visita e parallax leve com o mouse.
// Os vaga-lumes e a poeira são só CSS (componente Vagalumes e Parede).
// O parallax só roda em tela larga e sem "reduzir movimento"; o relógio anda sempre.

const raiz = document.documentElement;
const largo = matchMedia('(min-width: 821px)');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Relógio ----
function relogio() {
  const agora = new Date();
  const s = agora.getSeconds();
  const m = agora.getMinutes() + s / 60;
  const h = (agora.getHours() % 12) + m / 60;
  const gira = (sel: string, graus: number) => {
    const el = document.querySelector<SVGGElement>(`.relogio .${sel}`);
    if (el) el.style.transform = `rotate(${graus}deg)`;
  };
  gira('horas', h * 30);
  gira('minutos', m * 6);
  gira('segundos', s * 6);
}

// 2. Parallax: o mouse anda, as camadas seguem em velocidades diferentes ----
// o laço só existe enquanto as camadas ainda estão chegando no lugar; com o mouse parado, nada roda
let alvoX = 0, alvoY = 0, atualX = 0, atualY = 0;
let andando = false;

function passo() {
  const dx = alvoX - atualX, dy = alvoY - atualY;
  if (Math.abs(dx) < .001 && Math.abs(dy) < .001) { andando = false; return; }
  atualX += dx * .12; atualY += dy * .12;
  raiz.style.setProperty('--mx', atualX.toFixed(3));
  raiz.style.setProperty('--my', atualY.toFixed(3));
  requestAnimationFrame(passo);
}

function aoMover(e: PointerEvent) {
  alvoX = (e.clientX / innerWidth) * 2 - 1;
  alvoY = (e.clientY / innerHeight) * 2 - 1;
  if (!andando) { andando = true; requestAnimationFrame(passo); }
}

export function iniciarSala() {
  relogio();
  setInterval(relogio, 1000);
  if (!largo.matches || calmo.matches) return;
  addEventListener('pointermove', aoMover, { passive: true });
}
