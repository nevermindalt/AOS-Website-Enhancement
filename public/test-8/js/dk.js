/* Accueil sombre + 3D : apparitions, légende au survol des projets */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('[data-r]');
  if ('IntersectionObserver' in window && !reduce) {
    document.body.classList.add('rv-on');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  }
  // légende : nom du projet survolé
  document.querySelectorAll('.ring, .rib, .globe').forEach(stage => {
    const cap = stage.parentElement.querySelector('.ring-cap');
    if (!cap) return;
    const b = cap.querySelector('b'); if (matchMedia('(hover: none)').matches) b.textContent = 'Touchez un projet'; const def = b.textContent;
    stage.querySelectorAll('.rp, .rr, .gc').forEach(a => {
      const set = () => { b.textContent = a.dataset.title; cap.classList.add('on'); };
      const reset = () => { b.textContent = def; cap.classList.remove('on'); };
      a.addEventListener('pointerover', set); a.addEventListener('pointerout', reset);
      a.addEventListener('focus', set); a.addEventListener('blur', reset);
    });
  });
  // pause hors écran (économie d'énergie)
  if ('IntersectionObserver' in window) {
    const sp = document.querySelectorAll('.ring-spin, .rib-spin, .globe-spin');
    const io2 = new IntersectionObserver(es => es.forEach(e => { e.target.style.animationPlayState = e.isIntersecting ? '' : 'paused'; }), { rootMargin: '80px' });
    sp.forEach(s => io2.observe(s));
  }
})();

/* Globe : les cartes arrivent en désordre, forment le globe, tournent, puis se dispersent */
(() => {
  const g = document.querySelector('.globe'); if (!g) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  let hov = false, vis = false, timer = 0;
  g.classList.add('scatter');
  const cycle = () => {
    clearTimeout(timer);
    if (!vis || hov) { timer = setTimeout(cycle, 600); return; }
    if (g.classList.contains('scatter')) { g.classList.remove('scatter'); timer = setTimeout(cycle, 16000); }
    else { g.classList.add('scatter'); timer = setTimeout(cycle, 2600); }
  };
  g.addEventListener('pointerenter', () => hov = true); g.addEventListener('pointerleave', () => hov = false);
  g.addEventListener('focusin', () => hov = true); g.addEventListener('focusout', () => hov = false);
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && g.classList.contains('scatter')) { clearTimeout(timer); timer = setTimeout(cycle, 250); } }, { threshold: .25 }).observe(g);
})();

/* Offres 360° : défilement en anneau 4 s, puis chaque carte prend sa place 7 s, et ainsi de suite */
(() => {
  const box = document.querySelector('.offers3d'); if (!box) return;
  const mq = matchMedia('(min-width: 900px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = [...box.children], N = cards.length, STEP = 360 / N, SPD = .06;
  let cw, ch, R, on = false, vis = true, hover = false, phase = 'spin', t0 = performance.now(), last = t0, S = 0;
  const D = { spin: 4000, toGrid: 1500, hold: 7000, toRing: 1500 };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const geo = () => { const W = box.clientWidth, gap = 18; cw = Math.floor((W - 2 * gap) / 3); ch = 196; R = (cw + gap) / (2 * Math.sin(Math.PI / N)) * 1.02;
    box.style.setProperty('--cw', cw + 'px'); box.style.setProperty('--ch', ch + 'px'); box.style.setProperty('--oh', (3 * ch + 2 * gap + 30) + 'px'); };
  const norm = a => { a = ((a % 360) + 540) % 360 - 180; return a; };
  const render = b => cards.forEach((c, i) => {
    const gap = 18, a = norm(i * STEP + S), rad = a * Math.PI / 180;
    const gx = (i % 3 - 1) * (cw + gap), gy = (Math.floor(i / 3) - 1) * (ch + gap);
    const x = R * Math.sin(rad) * (1 - b) + gx * b, y = gy * b, z = (R * Math.cos(rad) - R) * (1 - b), r = a * (1 - b);
    c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${r.toFixed(2)}deg)`;
  });
  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(now - last, 64); last = now;
    if (!mq.matches || reduce) { if (on) { on = false; cards.forEach(c => c.style.transform = ''); } return; }
    if (!on) { on = true; geo(); t0 = now; }
    if (!vis) { t0 += dt; return; }
    const frozen = hover && (phase === 'spin' || phase === 'hold');
    if (frozen) t0 += dt;
    const el = now - t0; let b;
    if (phase === 'spin') { if (!frozen) S += dt * SPD; b = 0; if (el >= D.spin) { phase = 'toGrid'; t0 = now; } }
    else if (phase === 'toGrid') { const k = Math.min(1, el / D.toGrid); b = ease(k); S += dt * SPD * (1 - k); if (k >= 1) { phase = 'hold'; t0 = now; } }
    else if (phase === 'hold') { b = 1; if (el >= D.hold) { phase = 'toRing'; t0 = now; } }
    else { const k = Math.min(1, el / D.toRing); b = 1 - ease(k); S += dt * SPD * k; if (k >= 1) { phase = 'spin'; t0 = now; } }
    render(b);
  };
  let dragging = false, lx = 0, moved = 0;
  box.addEventListener('dragstart', e => e.preventDefault());
  box.addEventListener('pointerdown', e => { if (e.button !== 0 || !mq.matches) return; dragging = true; lx = e.clientX; moved = 0; });
  addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx);
    if (moved > 6) { box.classList.add('drag'); if (phase === 'hold') { phase = 'toRing'; t0 = performance.now(); } if (phase === 'spin' || phase === 'toRing') S += dx * 57.3 / R; } });
  addEventListener('pointerup', () => { dragging = false; box.classList.remove('drag'); });
  box.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);
  addEventListener('resize', () => { if (on) geo(); });
  box.addEventListener('pointerenter', () => hover = true); box.addEventListener('pointerleave', () => hover = false);
  box.addEventListener('focusin', () => hover = true); box.addEventListener('focusout', () => hover = false);
  new IntersectionObserver(es => vis = es[0].isIntersecting, { rootMargin: '100px' }).observe(box);
  requestAnimationFrame(frame);
})();


/* Thème clair / sombre (mêmes couleurs de marque, autre ambiance) */
(() => {
  const root = document.documentElement, btn = document.querySelector('.theme-btn'); if (!btn) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  const cur = () => root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const set = t => { root.setAttribute('data-theme', t); try { localStorage.setItem('aos-theme', t); } catch (e) {} btn.setAttribute('aria-pressed', t === 'light'); };
  btn.setAttribute('aria-pressed', cur() === 'light');
  btn.addEventListener('click', () => set(cur() === 'light' ? 'dark' : 'light'));
})();

/* Défilement manuel : on attrape le cylindre / le globe à la souris ; sans souris, il tourne seul */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = (el, n) => parseFloat(getComputedStyle(el).getPropertyValue(n)) || 1;
  const setup = (stage, spin, opts) => {
    if (!stage) return;
    spin.style.animation = 'none';
    let ang = opts.start || 0, vel = 0, drag = false, over = false, lx = 0, ly = 0, moved = 0, leaveAt = 0, vis = true, tilt = opts.tilt0 || 0, tiltT = tilt, last = performance.now();
    new IntersectionObserver(es => vis = es[0].isIntersecting, { rootMargin: '100px' }).observe(stage);
    stage.addEventListener('dragstart', e => e.preventDefault());
    stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; });
    stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { over = false; leaveAt = performance.now(); } });
    stage.addEventListener('pointerdown', e => { if (e.button !== 0) return; drag = true; lx = e.clientX; ly = e.clientY; moved = 0; vel = 0; });
    addEventListener('pointermove', e => { if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 6) { stage.classList.add('drag'); const d = dx * opts.pxToDeg(); ang -= d * opts.dir; vel = -d * opts.dir / 16; if (opts.tilt) tiltT = Math.max(opts.tilt[0], Math.min(opts.tilt[1], tiltT + dy * .25)); } });
    addEventListener('pointerup', () => { drag = false; stage.classList.remove('drag'); leaveAt = performance.now(); });
    stage.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);
    const tick = now => { requestAnimationFrame(tick);
      const dt = Math.min(now - last, 64); last = now; if (!vis) return;
      const auto = !drag && !over && now - leaveAt > 500 && !reduce;
      if (auto) { vel *= Math.pow(.9, dt / 16); ang += opts.speed * dt + vel * dt; tiltT = opts.tilt0 || 0; }
      else if (!drag) { vel *= Math.pow(.94, dt / 16); ang += vel * dt; }
      tilt += (tiltT - tilt) * Math.min(1, dt / 160);
      opts.paint(spin, ang, tilt);
    };
    requestAnimationFrame(tick);
  };
  const ring = document.querySelector('.ring');
  if (ring) { const sp = ring.querySelector('.ring-spin');
    setup(ring, sp, { speed: 360 / 70000, dir: 1, pxToDeg: () => 57.3 / (num(ring, '--R') * num(ring, '--k')),
      paint: (el, a) => { const k = num(ring, '--k'), R = num(ring, '--R'); el.style.transform = `scale3d(${k},${k},${k}) translateZ(${-R}px) rotateY(${-a}deg)`; } }); }
  const globe = document.querySelector('.globe');
  if (globe) { const pos = globe.querySelector('.globe-pos'), sp = globe.querySelector('.globe-spin');
    setup(globe, sp, { speed: -360 / 70000, dir: -1, tilt: [-55, 30], tilt0: -14, start: 0, pxToDeg: () => 57.3 / (num(globe, '--R') * num(globe, '--k')),
      paint: (el, a, t) => { const k = num(globe, '--k'); pos.style.transform = `scale3d(${k},${k},${k}) rotateX(${t}deg)`; el.style.transform = `rotateY(${a}deg)`; } }); }
})();

/* Visionneuse photo des pages projet */
(() => {
  const lb = document.querySelector('.lb'), btns = [...document.querySelectorAll('.xg')];
  if (!lb || !btns.length) return;
  const img = lb.querySelector('img'), cnt = lb.querySelector('.lb-c'), root = document.documentElement;
  let cur = 0, last = null;
  const show = i => {
    cur = (i + btns.length) % btns.length;
    const src = btns[cur].dataset.l;
    img.classList.add('sw');
    const n = new Image(); n.onload = n.onerror = () => { img.src = src; img.classList.remove('sw'); };
    n.src = src;
    cnt.textContent = (cur + 1) + ' / ' + btns.length;
    [cur + 1, cur - 1].forEach(j => { const p = new Image(); p.src = btns[(j + btns.length) % btns.length].dataset.l; });
  };
  const open = i => { last = document.activeElement; lb.hidden = false; root.classList.add('lbo'); show(i); requestAnimationFrame(() => lb.classList.add('on')); lb.querySelector('.lb-x').focus(); };
  const close = () => { lb.classList.remove('on'); root.classList.remove('lbo'); setTimeout(() => { lb.hidden = true; img.removeAttribute('src'); }, 220); if (last) last.focus(); };
  btns.forEach((b, i) => b.addEventListener('click', () => open(i)));
  lb.querySelector('.lb-x').addEventListener('click', close);
  lb.querySelector('.lb-p').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.lb-n').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'Tab') { const f = [...lb.querySelectorAll('button')], a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  });
  let x0 = null;
  lb.addEventListener('pointerdown', e => { x0 = e.clientX; });
  lb.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1)); });
})();

/* Carte d'Afrique : les pièces se désassemblent (sable) puis se réassemblent ; survol = le bloc remonte */
(() => {
  const st = document.querySelector('.amap'); if (!st) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover)').matches;
  const cap = st.parentElement.querySelector('.ring-cap'), b = cap && cap.querySelector('b'), def = b ? b.textContent : '';
  if (b && !fine) b.textContent = 'Touchez un projet';
  const dflt = b ? b.textContent : '';
  st.querySelectorAll('.rg').forEach(r => {
    const set = () => { if (b) { b.textContent = r.dataset.title; cap.classList.add('on'); } };
    const reset = () => { if (b) { b.textContent = dflt; cap.classList.remove('on'); } };
    r.addEventListener('pointerover', set); r.addEventListener('pointerout', reset); r.addEventListener('focus', set); r.addEventListener('blur', reset);
  });
  if (reduce) return;
  // inclinaison douce selon la souris
  const inn = st.querySelector('.amap-in'); let raf = 0;
  if (fine) {
    st.addEventListener('pointermove', e => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const r = st.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; inn.style.setProperty('--ty', (x * 9).toFixed(2) + 'deg'); inn.style.setProperty('--tx', (-y * 7).toFixed(2) + 'deg'); }); });
    st.addEventListener('pointerleave', () => { inn.style.setProperty('--ty', '0deg'); inn.style.setProperty('--tx', '0deg'); });
  }
  // cycle : assemblée 7 s → dispersion → réassemblage
  let vis = false, timer = 0;
  const wait = ms => new Promise(r => timer = setTimeout(r, ms));
  const hovered = () => st.querySelector('.rg:hover, .rg:focus-visible');
  const ok = () => vis && !document.hidden && !hovered();
  async function loop() {
    // entrée : pièces dispersées puis arrivée
    st.classList.add('nt', 'scatter'); void st.offsetWidth; st.classList.remove('nt');
    while (!vis) await wait(200);
    st.classList.add('run'); st.classList.remove('scatter'); await wait(2000); st.classList.remove('run');
    for (;;) {
      await wait(13000); while (!ok()) await wait(500);
      st.classList.add('run', 'scatter'); await wait(4000);
      st.classList.remove('scatter'); await wait(2000); st.classList.remove('run');
    }
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; }), { threshold: .25 }).observe(st); else vis = true;
  loop();
})();
