// Accueil cinématique : séquences d'images (vidéos Higgsfield découpées) pilotées par le défilement.
// Chaque chapitre occupe une part de la hauteur de la section ; le canevas reste fixe pendant le défilement.
const root = document.querySelector('[data-cinema]');
if (root) initCinema(root);

function initCinema(root) {
  const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d', { alpha: false });
  const chapters = [...root.querySelectorAll('[data-chapter]')];
  const panels = [...root.querySelectorAll('[data-panel]')];
  const bar = root.querySelector('.cinema-progress i');
  const dots = [...root.querySelectorAll('.cinema-steps li')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)').matches;
  const dir = small ? 'm' : 'd';

  const seqs = chapters.map((el) => ({
    path: el.dataset.chapter, count: +el.dataset.frames, focus: +(el.dataset.focus || 0.5),
    frames: [], loaded: 0, requested: false,
  }));
  const src = (s, i) => `assets/cinema/${s.path}/${dir}/${String(i + 1).padStart(3, '0')}.webp`;

  function load(s, step = 1) {
    // Chargement progressif : une image sur 8, puis sur 4, puis toutes, pour un aperçu rapide.
    s.requested = true;
    const order = [];
    for (const k of [8, 4, 2, 1]) for (let i = 0; i < s.count; i += k) if (!order.includes(i)) order.push(i);
    let next = 0, active = 0;
    const pump = () => {
      while (active < 6 && next < order.length) {
        const i = order[next++], im = new Image();
        active++;
        im.decoding = 'async';
        im.onload = () => { s.frames[i] = im; s.loaded++; active--; dirty = true; pump(); };
        im.onerror = () => { active--; pump(); };
        im.src = src(s, i);
      }
    };
    pump();
  }
  // Image la plus proche déjà chargée
  function nearest(s, i) {
    for (let d = 0; d < s.count; d++) {
      if (s.frames[i - d]) return s.frames[i - d];
      if (s.frames[i + d]) return s.frames[i + d];
    }
    return null;
  }

  let W = 0, H = 0, dpr = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    dirty = true;
  }

  function cover(im, focus, zoom = 1) {
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const s = Math.max(canvas.width / iw, canvas.height / ih) * zoom;
    const w = iw * s, h = ih * s;
    const x = (canvas.width - w) * focus, y = (canvas.height - h) / 2;
    ctx.drawImage(im, x, y, w, h);
  }

  function drawSeq(s, p, alpha, zoom) {
    const f = p * (s.count - 1), i = Math.floor(f), t = f - i;
    const a = nearest(s, i), b = s.frames[i + 1];
    if (!a) return false;
    ctx.globalAlpha = alpha; cover(a, s.focus, zoom);
    if (b && t > 0.02) { ctx.globalAlpha = alpha * t; cover(b, s.focus, zoom); }
    ctx.globalAlpha = 1;
    return true;
  }

  const n = seqs.length;
  let target = 0, current = 0, dirty = true, visible = true;
  function measure() {
    const r = root.getBoundingClientRect();
    const total = r.height - innerHeight;
    target = Math.min(1, Math.max(0, -r.top / total));
  }

  const smooth = (x) => x * x * (3 - 2 * x);
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const prev = current;
    current += (target - current) * (reduce ? 1 : 0.12);
    if (Math.abs(target - current) < 0.0004) current = target;
    if (!dirty && prev === current) return;
    dirty = false;

    // Position dans la séquence globale ; fondu enchaîné sur 12 % de chaque chapitre
    const g = current * n, k = Math.min(n - 1, Math.floor(g)), local = g - k;
    const fade = 0.12;
    ctx.fillStyle = '#0b2440'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const zoom = 1 + 0.04 * local;
    drawSeq(seqs[k], Math.min(1, local / (1 - fade)), 1, zoom);
    if (k < n - 1 && local > 1 - fade) {
      const q = smooth((local - (1 - fade)) / fade);
      drawSeq(seqs[k + 1], 0, q, 1);
    }
    // Préchargement du chapitre suivant
    if (seqs[k + 1] && !seqs[k + 1].requested && local > 0.2) load(seqs[k + 1]);

    // Textes : chaque panneau a une plage [début, fin] sur la progression globale
    for (const el of panels) {
      const [a, b] = el.dataset.panel.split(',').map(Number);
      const span = b - a, x = (current - a) / span;
      const inn = smooth(Math.min(1, Math.max(0, x / 0.25)));
      const out = smooth(Math.min(1, Math.max(0, (1 - x) / 0.25)));
      const o = x <= 0 || x >= 1 ? 0 : Math.min(inn, out);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - inn) * 40 - (1 - out) * 40).toFixed(1)}px, 0)`;
      el.style.filter = o < 0.999 ? `blur(${((1 - o) * 8).toFixed(1)}px)` : 'none';
      el.classList.toggle('is-active', o > 0.5);
      el.inert = o < 0.5;
    }
    const lead = panels.reduce((m, el) => (+el.style.opacity > (m ? +m.style.opacity : 0) ? el : m), null);
    const shade = lead && +lead.style.opacity > 0.35 ? lead.dataset.shade || '' : '';
    if (root.dataset.shade !== shade) root.dataset.shade = shade;
    bar.style.transform = `scaleX(${current.toFixed(4)})`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === k));
    root.classList.toggle('is-started', current > 0.01);
  }

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) dirty = true; }, { rootMargin: '200px' }).observe(root);
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', () => { resize(); measure(); });
  dots.forEach((d, i) => d.querySelector('button')?.addEventListener('click', () => {
    const r = root.getBoundingClientRect(), total = r.height - innerHeight;
    scrollTo({ top: scrollY + r.top + total * ((i + 0.02) / n), behavior: reduce ? 'auto' : 'smooth' });
  }));

  resize(); measure();
  load(seqs[0]);
  requestAnimationFrame(frame);
}

// Apparitions au défilement et inclinaison 3D légère des cartes
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('[data-tilt]');
    document.querySelectorAll('[data-tilt].is-tilting').forEach((c) => { if (c !== card) { c.classList.remove('is-tilting'); c.style.transform = ''; } });
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.classList.add('is-tilting');
    card.style.transform = `perspective(900px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg) translateZ(0)`;
    card.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  }, { passive: true });
}
