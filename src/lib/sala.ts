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
  let L = 0, A = 0, dpr = 1;
  let cone = { x: 0, y: 0, topo: 0, base: 0, altura: 0 };

  function medir() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    L = innerWidth; A = innerHeight;
    canvas.width = L * dpr; canvas.height = A * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = document.querySelector('.luminaria .cone')?.getBoundingClientRect();
    if (c) cone = { x: c.left + c.width / 2, y: c.top, topo: 46, base: c.width, altura: c.height };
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

  let antes = performance.now();
  let rodando = true;
  function quadro(agora: number) {
    if (document.hidden) { rodando = false; return; }
    const dt = Math.min((agora - antes) / 1000, .05);
    antes = agora;
    const escuro = parseFloat(getComputedStyle(raiz).getPropertyValue('--escuro')) || 0;

    atualX += (alvoX - atualX) * .06;
    atualY += (alvoY - atualY) * .06;
    raiz.style.setProperty('--mx', atualX.toFixed(4));
    raiz.style.setProperty('--my', atualY.toFixed(4));

    ctx.clearRect(0, 0, L, A);

    // o canvas fica na frente da sala inteira, menos dos monitores: recorta cada um
    // (o canvas anda -4 e -3 px com o mouse, então a conta desconta esse deslocamento)
    const ox = atualX * -4, oy = atualY * -3;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, L, A);
    // monitor inteiro (moldura e pé); busca de novo a cada quadro, porque o da direita é trocado na navegação
    for (const parte of document.querySelectorAll<HTMLElement>('.monitor .bezel, .monitor .stand')) {
      const r = parte.getBoundingClientRect();
      ctx.roundRect(r.left - ox, r.top - oy, r.width, r.height, parte.classList.contains('bezel') ? 16 : 4);
    }
    ctx.clip('evenodd');

    // poeira: só aparece com a lâmpada acesa
    const luz = 1 - escuro;
    if (luz > .02 && cone.altura > 0) {
      for (const g of graos) {
        g.u += g.du * dt * 10; g.v += g.dv * dt * 10; g.fase += dt;
        if (g.v < .04 || g.v > 1 || Math.abs(g.u) > 1) { g.u = sorteia(-.9, .9); g.v = sorteia(.3, 1); }
        const meia = (cone.topo + (cone.base - cone.topo) * g.v) / 2;
        const x = cone.x + g.u * meia;
        const y = cone.y + g.v * cone.altura;
        const a = luz * (.25 + .35 * (0.5 + 0.5 * Math.sin(g.fase * 1.7))) * (1 - Math.abs(g.u)) * (1 - g.v * .6);
        ctx.fillStyle = `rgba(255, 226, 180, ${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, y, 1.1, 0, Math.PI * 2); ctx.fill();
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
      const raio = 3 + b * 16;
      const grad = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, raio);
      grad.addColorStop(0, `rgba(226, 255, 140, ${(.9 * b).toFixed(3)})`);
      grad.addColorStop(.35, `rgba(190, 240, 90, ${(.35 * b).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(160, 220, 60, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(v.x, v.y, raio, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    requestAnimationFrame(quadro);
  }

  medir();
  addEventListener('resize', medir);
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
