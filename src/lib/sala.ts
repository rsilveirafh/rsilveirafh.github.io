// Vida da sala: relógio com a hora de quem visita, parallax leve com o mouse,
// poeira no cone da luminária e vaga-lumes que tomam a sala quando a luz apaga.
// Só em tela larga e sem "reduzir movimento"; o relógio anda sempre.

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
let alvoX = 0, alvoY = 0, atualX = 0, atualY = 0;
function aoMover(e: PointerEvent) {
  alvoX = (e.clientX / innerWidth) * 2 - 1;
  alvoY = (e.clientY / innerHeight) * 2 - 1;
}

// 3. Poeira e vaga-lumes, num canvas atrás dos monitores ----
type Vagalume = { x: number; y: number; ang: number; vel: number; proximo: number; inicio: number };
type Grao = { u: number; v: number; du: number; dv: number; fase: number };

const sorteia = (a: number, b: number) => a + Math.random() * (b - a);

function iniciarCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  // meia resolução: brilho difuso não precisa de mais, e o canvas cobre a tela inteira
  let L = 0, A = 0;
  let cone = { x: 0, y: 0, topo: 0, base: 0, altura: 0 };

  function medir() {
    L = innerWidth; A = innerHeight;
    canvas.width = Math.ceil(L / 2); canvas.height = Math.ceil(A / 2);
    ctx.setTransform(.5, 0, 0, .5, 0, 0);
    const c = document.querySelector('.luminaria .cone')?.getBoundingClientRect();
    if (c) cone = { x: c.left + c.width / 2, y: c.top, topo: 46, base: c.width, altura: c.height };
  }

  // o brilho do vaga-lume é desenhado uma vez só e depois carimbado com transparência
  const brilhoPronto = document.createElement('canvas');
  brilhoPronto.width = brilhoPronto.height = 64;
  {
    const b = brilhoPronto.getContext('2d')!;
    const g = b.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(226, 255, 140, .9)');
    g.addColorStop(.35, 'rgba(190, 240, 90, .35)');
    g.addColorStop(1, 'rgba(160, 220, 60, 0)');
    b.fillStyle = g; b.fillRect(0, 0, 64, 64);
  }

  const vagalumes: Vagalume[] = Array.from({ length: 64 }, () => ({
    x: sorteia(0, innerWidth), y: sorteia(0, innerHeight), ang: sorteia(0, Math.PI * 2),
    vel: sorteia(8, 20), proximo: performance.now() + sorteia(300, 6000), inicio: -1e9,
  }));
  // a poeira vive em coordenadas do cone: u (0 = centro, ±1 = bordas) e v (0 = lâmpada, 1 = chão)
  const graos: Grao[] = Array.from({ length: 34 }, () => ({
    u: sorteia(-1, 1), v: sorteia(.05, 1), du: sorteia(-.004, .004), dv: sorteia(-.006, .002), fase: sorteia(0, 6.3),
  }));

  // o piscar do vaga-lume: sobe rápido, segura um instante e apaga devagar
  const brilho = (t: number) => (t < 0 ? 0 : t < 250 ? t / 250 : t < 350 ? 1 : t < 1300 ? 1 - (t - 350) / 950 : 0);

  // monitores (moldura e pé), recortados do canvas; medidos de tempos em tempos, não a cada quadro
  let recortes: { x: number; y: number; w: number; h: number; r: number }[] = [];
  let contaQuadros = 0;
  function medirMonitores() {
    const ox = atualX * -4, oy = atualY * -3;  // o canvas também anda com o mouse
    recortes = Array.from(document.querySelectorAll<HTMLElement>('.monitor .bezel, .monitor .stand'), (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - ox, y: r.top - oy, w: r.width, h: r.height, r: el.classList.contains('bezel') ? 16 : 4 };
    });
  }

  let escuro = raiz.classList.contains('apagado') ? 1 : 0;
  let antes = performance.now();
  let ultimo = 0;
  let rodando = true;
  function quadro(agora: number) {
    if (document.hidden) { rodando = false; return; }
    requestAnimationFrame(quadro);
    if (agora - ultimo < 33) return;  // 30 quadros por segundo bastam
    ultimo = agora;
    const dt = Math.min((agora - antes) / 1000, .08);
    antes = agora;

    // escuro: só lê o CSS durante a piscada; fora dela, segue a classe
    if (raiz.classList.contains('piscando')) escuro = parseFloat(getComputedStyle(raiz).getPropertyValue('--escuro')) || 0;
    else escuro += ((raiz.classList.contains('apagado') ? 1 : 0) - escuro) * Math.min(1, dt * 12);

    // parallax: só mexe no CSS enquanto o mouse anda; parado, a página não é redesenhada
    const dx = alvoX - atualX, dy = alvoY - atualY;
    if (Math.abs(dx) > .0005 || Math.abs(dy) > .0005) {
      atualX += dx * .12; atualY += dy * .12;
      raiz.style.setProperty('--mx', atualX.toFixed(3));
      raiz.style.setProperty('--my', atualY.toFixed(3));
    }
    if (contaQuadros++ % 15 === 0) medirMonitores();

    ctx.clearRect(0, 0, L, A);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, L, A);
    for (const m of recortes) ctx.roundRect(m.x, m.y, m.w, m.h, m.r);
    ctx.clip('evenodd');

    // poeira: só aparece com a lâmpada acesa
    const luz = 1 - escuro;
    if (luz > .02 && cone.altura > 0) {
      ctx.fillStyle = 'rgb(255, 226, 180)';
      for (const g of graos) {
        g.u += g.du * dt * 10; g.v += g.dv * dt * 10; g.fase += dt;
        if (g.v < .04 || g.v > 1 || Math.abs(g.u) > 1) { g.u = sorteia(-.9, .9); g.v = sorteia(.3, 1); }
        const meia = (cone.topo + (cone.base - cone.topo) * g.v) / 2;
        ctx.globalAlpha = luz * (.25 + .35 * (0.5 + 0.5 * Math.sin(g.fase * 1.7))) * (1 - Math.abs(g.u)) * (1 - g.v * .6);
        ctx.fillRect(cone.x + g.u * meia - 1, cone.y + g.v * cone.altura - 1, 2, 2);
      }
    }

    // vaga-lumes: tímidos com a luz acesa, donos da sala no escuro
    const forca = .22 + escuro * .78;
    for (const v of vagalumes) {
      v.ang += sorteia(-1.2, 1.2) * dt;
      v.x += Math.cos(v.ang) * v.vel * dt;
      v.y += Math.sin(v.ang) * v.vel * dt * .7;
      if (v.x < -20) v.x = L + 20; if (v.x > L + 20) v.x = -20;
      if (v.y < -20) v.y = A + 20; if (v.y > A + 20) v.y = -20;
      if (agora >= v.proximo) { v.inicio = agora; v.proximo = agora + sorteia(1800, 6000); }
      const b = Math.max(brilho(agora - v.inicio), .1) * forca;
      if (b < .03) continue;  // com a luz acesa, o vaga-lume em repouso nem aparece
      const raio = 3 + b * 16;
      ctx.globalAlpha = b;
      ctx.drawImage(brilhoPronto, v.x - raio, v.y - raio, raio * 2, raio * 2);
    }
    ctx.restore();
  }

  medir();
  addEventListener('resize', medir);
  document.addEventListener('astro:after-swap', medirMonitores);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); }
  });
  requestAnimationFrame(quadro);
}

export function iniciarSala() {
  relogio();
  setInterval(relogio, 1000);
  if (!largo.matches || calmo.matches) return;
  addEventListener('pointermove', aoMover, { passive: true });
  const canvas = document.querySelector<HTMLCanvasElement>('canvas.vagalumes');
  if (canvas) iniciarCanvas(canvas);
}
