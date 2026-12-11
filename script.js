/* =========================================================
   MBA Consultoría — script.js
   Todo el contenido es visible por defecto: JS solo lo mejora.
   ========================================================= */

/* Único lugar donde vive el número de WhatsApp (formato 52 + 10 dígitos). Vacío = se oculta todo lo de WhatsApp. */
const WHATSAPP_NUMBER = "524426127143";

const WA_MSG = {
  caso: "Hola, quiero que revisen mi caso. ¿Me pueden orientar?",
  apoyo: "Hola, quiero información sobre mi apoyo por desempleo.",
  imss: "Hola, quiero afiliarme al IMSS. ¿Me orientan?",
  hipoteca: "Hola, quiero información de créditos hipotecarios.",
  avaluo: "Hola, quiero información sobre un avalúo inmobiliario.",
  "cap-empresa": "Hola, quiero capacitar a mi equipo. ¿Me comparten información?",
  "cap-personas": "Hola, quiero capacitarme. ¿Qué cursos tienen disponibles?",
  diplomado: "Hola, quiero apartar mi lugar en el Diplomado de Marketing Digital.",
  "diplomado-temario": "Hola, quiero el temario del Diplomado de Marketing Digital.",
  equipo: "Hola, quiero ser parte del equipo de MBA Consultoría.",
  duda: "Hola, tengo una duda y quiero que me orienten.",
  general: "Hola, me gustaría recibir más información de MBA Consultoría.",
  "flyer-desempleo": "Hola, vi la campaña de apoyo por desempleo y quiero esta oferta.",
  "flyer-hipotecario": "Hola, vi la campaña de créditos hipotecarios y quiero esta oferta.",
  "flyer-capacitacion": "Hola, vi la campaña de capacitación y quiero esta oferta.",
  "flyer-marketing": "Hola, vi la campaña del Diplomado de Marketing Digital y quiero esta oferta.",
  "flyer-imss": "Hola, vi la campaña de afiliaciones IMSS y quiero esta oferta."
};

(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover)').matches;
  let pinOk = false;

  function setPin() {
    pinOk = innerWidth >= 1024 && !reduce;
    root.classList.toggle('pin-ok', pinOk);
  }
  setPin();

  /* ---------- WhatsApp ---------- */
  const waUrl = (t) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`;
  function wireWA() {
    if (!WHATSAPP_NUMBER) { root.classList.add('nowa'); return; }
    $$('[data-wa]').forEach((a) => {
      a.href = waUrl(WA_MSG[a.dataset.wa] || WA_MSG.general);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  wireWA();

  /* ---------- Cargador ---------- */
  const loader = $('#loader');
  let closed = false;
  function closeLoader() {
    if (closed) return;
    closed = true;
    const bar = $('#ldBar'), num = $('#ldNum');
    if (bar) bar.style.width = '100%';
    if (num) num.textContent = '100%';
    root.classList.add('ready');
    if (loader) {
      loader.classList.add('done');
      setTimeout(() => loader.remove(), 900);
    }
    setTimeout(() => { const w = $('#waFloat'); if (w) w.classList.add('show'); }, 600);
    setTimeout(() => { const b = $('#waBub'); if (b && WHATSAPP_NUMBER) { b.classList.add('show'); setTimeout(() => b.classList.remove('show'), 6000); } }, 4200);
  }
  (function loaderInit() {
    if (!loader) return;
    if (reduce) { closeLoader(); return; }
    const bar = $('#ldBar'), num = $('#ldNum');
    let loaded = document.readyState === 'complete';
    addEventListener('load', () => { loaded = true; });
    const t0 = performance.now();
    (function tick(now) {
      if (closed) return;
      const t = now - t0;
      const p = clamp(t / 1300);
      const e = 1 - Math.pow(1 - p, 3);
      bar.style.width = (e * 100).toFixed(1) + '%';
      num.textContent = Math.round(e * 100) + '%';
      if ((t >= 1300 && loaded) || t >= 1700) { closeLoader(); return; }
      requestAnimationFrame(tick);
    })(t0);
    setTimeout(closeLoader, 1900);
  })();

  /* ---------- Header, menú y progreso ---------- */
  const hdr = $('#hdr'), sp = $('#sp'), burger = $('#burger'), menu = $('#menu');
  let lastY = 0;
  function headerScroll() {
    const y = scrollY;
    const max = root.scrollHeight - innerHeight;
    sp.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    if (!menu.classList.contains('open')) {
      hdr.classList.toggle('hide', y > lastY && y > 220);
    }
    lastY = y;
  }
  function toggleMenu(open) {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) hdr.classList.remove('hide');
  }
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) toggleMenu(false); });

  /* ---------- Revelado con respaldo por geometría ---------- */
  const rvs = $$('.rv');
  rvs.forEach((el) => { if (el.dataset.d) el.style.transitionDelay = el.dataset.d + 'ms'; });
  const reveal = (el) => el.classList.add('in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rvs.forEach((el) => io.observe(el));
  }
  function geoReveal() {
    const lim = innerHeight * 0.95;
    rvs.forEach((el) => {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < lim) reveal(el);
    });
  }
  setTimeout(geoReveal, 2000);
  setTimeout(() => rvs.forEach(reveal), 4000);
  if (reduce) rvs.forEach(reveal);

  /* ---------- Marquesina: duplicar contenido para bucle continuo ---------- */
  $$('[data-mq]').forEach((t) => { t.innerHTML = t.innerHTML + t.innerHTML; });

  /* ---------- Manifiesto: palabras ---------- */
  const mfP = $('#mfP');
  let words = [];
  if (mfP) {
    const wrap = (node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(tok));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = tok; frag.appendChild(s); }
        });
        node.replaceWith(frag);
      } else { [...node.childNodes].forEach(wrap); }
    };
    [...mfP.childNodes].forEach(wrap);
    words = $$('.w', mfP);
  }

  /* ---------- Scrub: --p por elemento ---------- */
  const track = $('#track'), galIn = $('#galIn'), panels = $$('.panel');
  const marks = $$('#galInd .marks i'), galNum = $('#galNum'), steps = $('#steps');
  const scr = $$('[data-scrub]').map((el) => ({ el, sticky: el.dataset.scrub === 'sticky', last: -1 }));

  const fns = {
    manifiesto(el, p) {
      const q = pinOk ? p : clamp((p - 0.15) / 0.4);
      el.style.setProperty('--a', clamp(q / 0.6).toFixed(3));
      el.style.setProperty('--lo', clamp((q - 0.6) / 0.4).toFixed(3));
      const N = words.length;
      words.forEach((w, i) => {
        const start = (i / N) * 0.85;
        w.style.opacity = (0.16 + 0.84 * clamp((q - start) / 0.08)).toFixed(2);
      });
    },
    checker(el, p) { el.style.setProperty('--e', clamp(p / 0.3).toFixed(3)); },
    gal(el, p) {
      if (!track) return;
      if (pinOk) {
        const dist = Math.max(0, track.scrollWidth - innerWidth);
        track.style.transform = `translateX(${(-p * dist).toFixed(1)}px)`;
      } else track.style.transform = '';
    },
    proceso(el, p, r) {
      if (!steps) return;
      const sr = steps.getBoundingClientRect();
      const q = clamp((innerHeight * 0.62 - sr.top) / sr.height);
      steps.style.setProperty('--q', q.toFixed(4));
      const head = sr.top + q * sr.height;
      $$('.step', steps).forEach((s) => {
        const n = s.querySelector('.node').getBoundingClientRect();
        s.classList.toggle('on', n.top + n.height / 2 <= head);
      });
    },
    capfig(el, p) { el.style.setProperty('--o', clamp(p * 2.2 - 0.3).toFixed(3)); }
  };
  scr.forEach((s) => {
    const el = s.el;
    s.fn = el.id === 'manifiesto' ? fns.manifiesto : el.id === 'checker' ? fns.checker : el.id === 'gal' ? fns.gal : el.id === 'proceso' ? fns.proceso : el.classList.contains('cp-fig') ? fns.capfig : null;
  });

  function scrubAll() {
    const vh = innerHeight;
    scr.forEach((s) => {
      const r = s.el.getBoundingClientRect();
      let p;
      if (reduce) p = 1;
      else if (s.sticky && pinOk) p = clamp(-r.top / Math.max(1, r.height - vh));
      else p = clamp((vh - r.top) / (vh + r.height));
      if (Math.abs(p - s.last) > 0.0005 || s.fn === fns.gal) {
        s.last = p;
        s.el.style.setProperty('--p', p.toFixed(4));
        if (s.fn) s.fn(s.el, p, r);
      }
    });
  }

  /* Galería: paneles que "se abren" según su cercanía al centro */
  function panelsUpdate() {
    if (!panels.length) return;
    const vw = innerWidth;
    let best = 0, bd = 1e9;
    panels.forEach((pn, i) => {
      const r = pn.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - vw / 2);
      if (dist < bd) { bd = dist; best = i; }
      const d = clamp(dist / (vw * 0.6));
      const inner = $('.pimg-in', pn);
      if (inner) {
        pn.style.setProperty('--i', reduce ? '0%' : (d * 22).toFixed(1) + '%');
        pn.style.setProperty('--k', reduce ? 0 : d.toFixed(3));
      }
    });
    marks.forEach((m, i) => m.classList.toggle('on', i === best));
    if (galNum) galNum.textContent = String(best + 1).padStart(2, '0') + ' / ' + String(panels.length).padStart(2, '0');
  }
  if (galIn) galIn.addEventListener('scroll', () => requestAnimationFrame(panelsUpdate), { passive: true });

  /* ---------- Bucle principal de scroll ---------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      headerScroll();
      scrubAll();
      panelsUpdate();
      geoReveal();
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setPin(); if (!pinOk && track) track.style.transform = ''; onScroll(); });
  scrubAll(); panelsUpdate(); headerScroll();
  addEventListener('load', onScroll);

  /* ---------- Contadores ---------- */
  const fmt = (n) => Math.round(n).toLocaleString('es-MX');
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
  function countUp(el) {
    const target = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1600;
    (function step(now) {
      const t = clamp((now - t0) / dur);
      el.textContent = pre + fmt(target * easeOutExpo(t)) + suf;
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }
  if ('IntersectionObserver' in window && !reduce) {
    const cio = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
    }), { threshold: 0.5 });
    $$('[data-count]').forEach((el) => cio.observe(el));
  }

  /* ---------- Hero: contador en bucle ---------- */
  const hcNum = $('#hcNum'), hero = $('#inicio');
  let heroVis = true;
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => { heroVis = es[0].isIntersecting; }).observe(hero);
  }
  if (hcNum && !reduce) {
    (function loop(now) {
      if (heroVis && !document.hidden) {
        const t = (now % 6000) / 6000;
        let v;
        if (t < 0.6) v = 23500 * easeOutExpo(t / 0.6);
        else if (t < 0.85) v = 23500;
        else v = 23500 * (1 - (t - 0.85) / 0.15);
        hcNum.textContent = fmt(v);
      }
      requestAnimationFrame(loop);
    })(performance.now());
  }

  /* ---------- Hero: campo de triángulos ---------- */
  (function field() {
    const cv = $('#field');
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    const cols = ['74,128,240', '142,208,79', '245,130,42'];
    let w = 0, h = 0, dpr = 1, parts = [], running = false, vis = true;
    const ptr = { x: -999, y: -999 };
    const R = Math.random;
    function init() {
      const n = w < 768 ? 38 : 70;
      parts = Array.from({ length: n }, () => ({
        x: R() * w, y: R() * h, s: 8 + R() * 30,
        vx: 0.1 + R() * 0.25, vy: -(0.06 + R() * 0.22),
        r: R() * 6.28, vr: (R() - 0.5) * 0.012,
        c: R() < 0.1 ? '245,184,46' : cols[(R() * 3) | 0],
        a: 0.12 + R() * 0.38
      }));
    }
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init(); draw();
    }
    function tri(p) {
      const s = p.s;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.58); ctx.lineTo(s * 0.5, s * 0.29); ctx.lineTo(-s * 0.5, s * 0.29); ctx.closePath();
      ctx.fillStyle = `rgba(${p.c},${p.a})`; ctx.fill();
      ctx.strokeStyle = `rgba(${p.c},${Math.min(1, p.a + 0.2)})`; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      if (w >= 768) {
        ctx.lineWidth = 1;
        for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y, d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(127,166,247,${0.16 * (1 - d / 130)})`;
            ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y); ctx.stroke();
          }
        }
      }
      parts.forEach(tri);
    }
    function step() {
      if (!running) return;
      parts.forEach((p) => {
        const dx = p.x - ptr.x, dy = p.y - ptr.y, d = Math.hypot(dx, dy);
        if (d < 160 && d > 0) { p.x += (dx / d) * (160 - d) * 0.03; p.y += (dy / d) * (160 - d) * 0.03; }
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      draw();
      requestAnimationFrame(step);
    }
    function run() {
      const should = vis && !document.hidden && !reduce;
      if (should && !running) { running = true; requestAnimationFrame(step); }
      else if (!should) running = false;
    }
    resize();
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', run);
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; run(); }).observe(cv);
    else run();
    hero.addEventListener('pointermove', (e) => {
      const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', () => { ptr.x = ptr.y = -999; });
    run();
  })();

  /* ---------- Hero: inclinación 3D con el puntero ---------- */
  const tilt = $('#tilt');
  if (tilt && canHover && !reduce) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tilt.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      tilt.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { tilt.style.setProperty('--px', 0); tilt.style.setProperty('--py', 0); });
  }

  /* ---------- Spotlight, botones magnéticos y halo ---------- */
  document.addEventListener('pointermove', (e) => {
    const s = e.target.closest && e.target.closest('.spot');
    if (s) {
      const r = s.getBoundingClientRect();
      s.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      s.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  }, { passive: true });
  if (canHover && !reduce) {
    $$('.btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1) * 8;
        const y = clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1) * 8;
        b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    const halo = document.createElement('div');
    halo.className = 'halo'; halo.setAttribute('aria-hidden', 'true');
    halo.style.opacity = '0';
    document.body.appendChild(halo);
    let hx = 0, hy = 0, tx = 0, ty = 0, started = false;
    document.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!started) { started = true; hx = tx; hy = ty; halo.style.opacity = '.9'; }
      halo.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,.ck,[role="checkbox"]')));
    }, { passive: true });
    (function loop() {
      hx += (tx - hx) * 0.18; hy += (ty - hy) * 0.18;
      halo.style.transform = `translate(${hx.toFixed(1)}px,${hy.toFixed(1)}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Verificador ¿Calificas? ---------- */
  (function checker() {
    const card = $('#checker'); if (!card) return;
    const btns = $$('.ck', card), arc = $('#mArc'), num = $('#mNum'), st = $('#ckSt');
    const cta = $('#ckBtn'), ctaT = $('#ckBtnT'), conf = $('#confetti');
    const C = 339.29;
    let prev = 0;
    function confetti() {
      if (reduce) return;
      const colors = ['#4A80F0', '#F5822A', '#8ED04F', '#F5B82E'];
      for (let i = 0; i < 18; i++) {
        const t = document.createElement('i');
        const a = (i / 18) * Math.PI * 2 + Math.random() * 0.4, d = 110 + Math.random() * 130;
        t.style.background = colors[i % 4];
        t.style.setProperty('--dx', Math.cos(a) * d + 'px');
        t.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px');
        t.style.setProperty('--r', (Math.random() * 540 - 270) + 'deg');
        conf.appendChild(t);
        setTimeout(() => t.remove(), 1500);
      }
    }
    function update() {
      const on = btns.filter((b) => b.getAttribute('aria-checked') === 'true');
      const n = on.length;
      arc.style.strokeDashoffset = (C * (1 - n / 4)).toFixed(2);
      num.textContent = n;
      st.textContent = n === 4 ? '¡4 de 4! Todo indica que puedes calificar' : n + ' de 4 requisitos';
      ctaT.textContent = n === 4 ? 'Cumplo los 4, ¿qué sigue?' : 'Quiero que revisen mi caso';
      let msg = 'Hola, quiero que revisen mi caso de apoyo por desempleo.';
      if (n) msg += ' Cumplo estos requisitos: ' + on.map((b) => $('.ck-t', b).textContent.toLowerCase()).join('; ') + '.';
      if (n === 4) msg = 'Hola, cumplo los 4 requisitos del apoyo por desempleo (' + on.map((b) => $('.ck-t', b).textContent.toLowerCase()).join('; ') + '). ¿Qué sigue?';
      if (WHATSAPP_NUMBER) { cta.href = waUrl(msg); cta.target = '_blank'; cta.rel = 'noopener'; }
      if (n === 4 && prev < 4) confetti();
      prev = n;
    }
    btns.forEach((b) => b.addEventListener('click', () => {
      const v = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', String(v));
      if (v) { b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump'); }
      update();
    }));
    update();
  })();

  /* ---------- Acordeones (capacitación y FAQ) ---------- */
  function accordion(itemSel, headSel, group) {
    $$(itemSel).forEach((item) => {
      const head = $(headSel, item);
      head.addEventListener('click', () => {
        const open = !item.classList.contains('open');
        if (group) $$(itemSel, group).forEach((o) => { o.classList.remove('open'); $(headSel, o).setAttribute('aria-expanded', 'false'); });
        item.classList.toggle('open', open);
        head.setAttribute('aria-expanded', String(open));
      });
    });
  }
  accordion('.acc', '.acc-h', $('.cp-r'));
  accordion('.fa', '.fa-h', $('.fq-r'));

  /* ---------- Cartelera: coverflow 3D ---------- */
  (function coverflow() {
    const cf = $('#cf'); if (!cf) return;
    const cards = $$('.cfc', cf), n = cards.length;
    const dotsEl = $('#cfDots'), title = $('#cfTitle'), btn = $('#cfBtn');
    const dlg = $('#lb'), lbImg = $('#lbImg');
    let cur = 0, timer = null, hov = false, inView = true, moved = false, sx = 0;
    const dots = cards.map((_, i) => {
      const d = document.createElement('i'); d.addEventListener('click', () => go(i)); dotsEl.appendChild(d); return d;
    });
    function layout() {
      cards.forEach((c, i) => {
        let o = i - cur;
        if (o > n / 2) o -= n; if (o < -n / 2) o += n;
        const a = Math.abs(o);
        c.style.transform = `translateX(${o * 62}%) translateZ(${-a * 140}px) rotateY(${a ? -Math.sign(o) * 38 : 0}deg) scale(${a === 0 ? 1 : a === 1 ? 0.82 : 0.66})`;
        c.style.opacity = a === 0 ? 1 : a === 1 ? 0.65 : a === 2 ? 0.3 : 0;
        c.style.filter = a ? 'blur(1px)' : 'none';
        c.style.zIndex = 10 - a;
        c.setAttribute('aria-hidden', a > 1 ? 'true' : 'false');
        c.style.cursor = a === 0 ? 'zoom-in' : 'pointer';
      });
      dots.forEach((d, i) => d.classList.toggle('on', i === cur));
      title.style.opacity = 0;
      setTimeout(() => {
        title.textContent = cards[cur].dataset.t;
        title.style.opacity = 1;
        btn.dataset.wa = cards[cur].dataset.k;
        if (WHATSAPP_NUMBER) btn.href = waUrl(WA_MSG[cards[cur].dataset.k] || WA_MSG.general);
      }, 160);
    }
    function go(i) { cur = (i + n) % n; layout(); }
    function play() {
      clearInterval(timer);
      if (reduce) return;
      timer = setInterval(() => { if (!hov && inView && !document.hidden) go(cur + 1); }, 3500);
    }
    $('#cfPrev').addEventListener('click', () => { go(cur - 1); play(); });
    $('#cfNext').addEventListener('click', () => { go(cur + 1); play(); });
    cf.addEventListener('pointerenter', () => { hov = true; });
    cf.addEventListener('pointerleave', () => { hov = false; });
    cf.addEventListener('focusin', () => { hov = true; });
    cf.addEventListener('focusout', () => { hov = false; });
    cf.addEventListener('pointerdown', (e) => { sx = e.clientX; moved = false; });
    cf.addEventListener('pointerup', (e) => {
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 40) { moved = true; go(dx < 0 ? cur + 1 : cur - 1); play(); }
    });
    cards.forEach((c, i) => {
      c.tabIndex = 0;
      const act = () => {
        if (moved) { moved = false; return; }
        if (i === cur) {
          const img = $('img', c);
          lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
          if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
        } else { go(i); play(); }
      };
      c.addEventListener('click', act);
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
    cf.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(cur + 1); play(); }
      if (e.key === 'ArrowLeft') { go(cur - 1); play(); }
    });
    $('#lbX').addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { inView = es[0].isIntersecting; }).observe(cf);
    layout(); play();
  })();

  /* ---------- Equipo: foto que se colorea ---------- */
  (function spotImg() {
    const box = $('#spotimg'); if (!box) return;
    let manual = false, vis = true;
    if (canHover) {
      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect(); manual = true;
        box.style.setProperty('--cx', (e.clientX - r.left) + 'px');
        box.style.setProperty('--cy', (e.clientY - r.top) + 'px');
      });
      box.addEventListener('pointerleave', () => { manual = false; });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(box);
    if (reduce) return;
    (function loop(now) {
      if (!manual && vis) {
        const r = box.getBoundingClientRect();
        const t = (now % 6000) / 6000;
        const k = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        box.style.setProperty('--cx', (k * r.width).toFixed(1) + 'px');
        box.style.setProperty('--cy', (r.height * (0.5 + 0.18 * Math.sin(t * Math.PI * 4))).toFixed(1) + 'px');
      }
      requestAnimationFrame(loop);
    })(performance.now());
  })();

  /* ---------- Diplomado: flyer 3D y red de nodos ---------- */
  (function dip() {
    const box = $('#flyer3d'), t = $('#f3t');
    if (box && t && canHover && !reduce) {
      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty('--ty', ((x - 0.5) * 16).toFixed(2) + 'deg');
        t.style.setProperty('--tx', ((0.5 - y) * 16).toFixed(2) + 'deg');
        t.style.setProperty('--sx', (x * 100).toFixed(1) + '%');
        t.style.setProperty('--sy', (y * 100).toFixed(1) + '%');
      });
      box.addEventListener('pointerleave', () => {
        t.style.setProperty('--ty', '0deg'); t.style.setProperty('--tx', '0deg');
      });
    }
    const net = $('#net'); if (!net) return;
    const NS = 'http://www.w3.org/2000/svg';
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const pts = Array.from({ length: 26 }, () => ({ x: rnd() * 800, y: rnd() * 600 }));
    pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => {
      if (Math.hypot(a.x - b.x, a.y - b.y) < 150) {
        const l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
        net.appendChild(l);
      }
    }));
    pts.forEach((p, i) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', 2.5 + (i % 3));
      c.style.animationDelay = (-(i % 7) * 0.6) + 's';
      net.appendChild(c);
    });
  })();

  /* ---------- Formulario de contacto -> WhatsApp ---------- */
  (function form() {
    const f = $('#form'); if (!f) return;
    const nom = $('#fNom'), srv = $('#fSrv'), msg = $('#fMsg'), err = $('#eNom');
    const btnT = $('#fBtnT'), note = $('#fNote');
    if (!WHATSAPP_NUMBER) {
      $('#fBtn').style.display = 'none';
      note.textContent = 'Por ahora escríbenos por correo o Facebook y te respondemos.';
    }
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!WHATSAPP_NUMBER) return;
      const name = nom.value.trim();
      if (name.length < 2) {
        err.textContent = 'Cuéntanos tu nombre para poder dirigirnos a ti.';
        nom.parentElement.classList.add('bad'); nom.focus(); return;
      }
      err.textContent = ''; nom.parentElement.classList.remove('bad');
      const extra = msg.value.trim();
      const text = `Hola, soy ${name}. Me interesa: ${srv.value}.${extra ? ' ' + extra : ''}`;
      btnT.textContent = 'Abriendo WhatsApp…';
      note.textContent = 'Si no se abre, revisa que tu navegador permita ventanas emergentes.';
      window.open(waUrl(text), '_blank', 'noopener');
      setTimeout(() => { btnT.textContent = 'Estoy listo, enviar por WhatsApp'; }, 4000);
    });
    nom.addEventListener('input', () => { if (nom.value.trim().length >= 2) { err.textContent = ''; nom.parentElement.classList.remove('bad'); } });
  })();

  /* Respaldo final: si algo falló, que nada quede oculto */
  setTimeout(() => { closeLoader(); geoReveal(); }, 2600);
})();
