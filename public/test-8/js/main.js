(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menu mobile et ombre de l'en-tête
  const header = $('.header'), nav = $('.nav'), burger = $('.burger');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });

  // Apparition douce au défilement
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$('.reveal').forEach(el => io.observe(el));

    // Compteurs animés
    const counter = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      counter.unobserve(e.target);
      const raw = e.target.dataset.count, plus = raw.startsWith('+') ? '+' : '';
      const end = parseFloat(raw), dec = raw.includes('.') ? 1 : 0, t0 = performance.now();
      const step = t => {
        const k = Math.min((t - t0) / 1400, 1);
        e.target.textContent = k < 1 ? plus + (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) : raw;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    $$('[data-count]').forEach(el => counter.observe(el));
  }

  // Bouton « Voir la vidéo »
  $$('[data-video]').forEach(b => b.addEventListener('click', () => {
    const d = document.createElement('dialog');
    d.innerHTML = '<h3>Vidéo de présentation</h3><p>La vidéo de l’agence sera ajoutée ici.</p><button>Fermer</button>';
    document.body.append(d);
    d.querySelector('button').onclick = () => d.close();
    d.addEventListener('close', () => d.remove());
    d.showModal();
  }));

  // Formulaire : ouvre la messagerie en attendant le branchement serveur
  const form = $('form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = [...d].map(([k, v]) => `${k} : ${v}`).join('\n');
    location.href = `mailto:info@aos.africa?subject=${encodeURIComponent(d.get('Objet') || 'Contact depuis le site')}&body=${encodeURIComponent(body)}`;
    $('.form-msg').textContent = 'Votre messagerie s’ouvre pour envoyer le message.';
  });

  // Sélecteur de langue : français (défaut), anglais, portugais, espagnol -- traduction intégrée (i18n.js)
  const select = $('.lang select'), flag = $('.lang .flag');
  const cur = window.AOS_getLang ? window.AOS_getLang() : 'fr';
  select.value = cur; flag.dataset.l = cur;
  select.addEventListener('change', () => {
    flag.dataset.l = select.value;
    if (window.AOS_setLang) window.AOS_setLang(select.value);
  });
})();

// Pause des défilements quand ils ne sont pas visibles (économie de batterie)
(() => {
  const els = [...document.querySelectorAll('.reel .track, .rows .row')];
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '100px' });
  els.forEach(el => io.observe(el));
  document.addEventListener('visibilitychange', () => els.forEach(el => el.classList.toggle('paused', document.hidden)));
})();

// Modernisation : apparitions échelonnées, inclinaison des projets
(() => {
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const groups = ['.s2 .wrap>*', '.cards4 .card', '.s3 .wrap>*', '.stat', '.s4 .top', '.brands h2', '.s5 .wrap>*'];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    groups.forEach(g => document.querySelectorAll(g).forEach((el, i) => {
      if (el.classList.contains('reveal') || el.matches('.watermark,.man,.cards4,.stats')) return;
      el.classList.add('reveal'); el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`; io.observe(el);
    }));
  }
  document.querySelectorAll('.pitem').forEach(it => {
    const c = it.querySelector('.pcard');
    it.addEventListener('pointermove', e => { const r = it.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.setProperty('--ry', `${x * 9}deg`); c.style.setProperty('--rx', `${-y * 9}deg`); });
    it.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
  });
})();

// Sélecteur de langue : menu personnalisé avec drapeaux ronds (FR, EN, PT, ES)
(() => {
  const box = document.querySelector('.lang'), select = box && box.querySelector('select');
  if (!select) return;
  const R = (a, b) => `<svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${a}${b || ''}</svg>`;
  const FL = {
    fr: R('<rect width="8" height="24" fill="#1f3f94"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#e1293a"/>'),
    en: R('<rect width="24" height="24" fill="#1b3a8a"/><path d="M0 0l24 24M24 0L0 24" stroke="#fff" stroke-width="4.4"/><path d="M0 0l24 24M24 0L0 24" stroke="#d1202f" stroke-width="1.6"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="7"/><path d="M12 0v24M0 12h24" stroke="#d1202f" stroke-width="4"/>'),
    es: R('<rect width="24" height="24" fill="#c8202f"/><rect y="6" width="24" height="12" fill="#f5c518"/>'),
    pt: R('<rect width="24" height="24" fill="#d2202f"/><rect width="9.6" height="24" fill="#0b7a3b"/>', '<circle cx="9.6" cy="12" r="4.4" fill="#f5c518"/><circle cx="9.6" cy="12" r="2.4" fill="#1b3a8a"/>')
  };
  const opts = [...select.options];
  box.classList.add('lang-ui');
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'lang-btn'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Langue');
  const menu = document.createElement('ul'); menu.className = 'lang-menu'; menu.setAttribute('role', 'listbox'); menu.hidden = true;
  const paint = () => { const v = select.value; btn.innerHTML = `<span class="fl">${FL[v]}</span><b>${v.toUpperCase()}</b><i class="chev"></i>`; menu.querySelectorAll('li').forEach(li => li.setAttribute('aria-selected', li.dataset.v === v)); };
  opts.forEach(o => { const li = document.createElement('li'); li.setAttribute('role', 'option'); li.tabIndex = -1; li.dataset.v = o.value; li.innerHTML = `<span class="fl">${FL[o.value]}</span>${o.textContent}`; menu.append(li); });
  box.append(btn, menu);
  const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const choose = li => { if (li.dataset.v !== select.value) { select.value = li.dataset.v; select.dispatchEvent(new Event('change')); } paint(); close(); btn.focus(); };
  btn.addEventListener('click', () => { const o = menu.hidden; menu.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) menu.querySelector('[aria-selected=true]')?.focus(); });
  menu.addEventListener('click', e => { const li = e.target.closest('li'); if (li) choose(li); });
  menu.addEventListener('keydown', e => { const items = [...menu.children], i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(document.activeElement); } });
  document.addEventListener('click', e => { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  paint();
})();
