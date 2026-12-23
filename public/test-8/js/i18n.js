/* Traduction intégrée (FR par défaut · EN / PT / ES) -- aucun service externe, fonctionne hors ligne.
   Les textes d'origine sont français ; le dictionnaire (i18n-data.js) donne la traduction de chaque fragment. */
(() => {
  const LANGS = ['fr', 'en', 'pt', 'es'];
  const D = window.AOS_I18N || {};
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const skip = el => el.closest('script,style,noscript,svg,.notranslate,[translate=no],[data-t]');
  const blocks = []; // éléments traduits d'un bloc (texte avec balises internes)
  const nodes = [];   // {n: textNode, o: original}
  const attrs = [];   // {el, a, o}
  let ready = false, titleO = document.title;

  function scan() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!n.nodeValue.trim() || skip(n.parentElement)) continue;
      nodes.push({ n, o: n.nodeValue });
    }
    document.querySelectorAll('[data-t]').forEach(el => { if (!el.closest('.notranslate')) blocks.push({ el, o: el.innerHTML, k: norm(el.textContent) }); });
    document.querySelectorAll(ATTRS.map(a => `[${a}]`).join(',')).forEach(el => {
      if (skip(el)) return;
      ATTRS.forEach(a => { if (el.hasAttribute(a) && el.getAttribute(a).trim()) attrs.push({ el, a, o: el.getAttribute(a) }); });
    });
    ready = true;
  }
  function tr(dict, s) {
    const k = norm(s), v = dict[k];
    if (!v) return s;
    const m = /^(\s*)[\s\S]*?(\s*)$/.exec(s);
    return m[1] + v + m[2];
  }
  function apply(lang) {
    if (!ready) scan();
    const dict = lang === 'fr' ? null : (D[lang] || {});
    nodes.forEach(x => { const v = dict ? tr(dict, x.o) : x.o; if (x.n.nodeValue !== v) x.n.nodeValue = v; });
    blocks.forEach(x => { const v = dict && dict[x.k]; if (v) x.el.textContent = v; else x.el.innerHTML = x.o; });
    attrs.forEach(x => { const v = dict ? tr(dict, x.o) : x.o; if (x.el.getAttribute(x.a) !== v) x.el.setAttribute(x.a, v); });
    document.title = dict ? (dict[norm(titleO)] || titleO) : titleO;
    document.documentElement.lang = lang;
  }
  const store = { get() { try { return localStorage.getItem('aos-lang'); } catch (e) { return null; } },
                  set(v) { try { v === 'fr' ? localStorage.removeItem('aos-lang') : localStorage.setItem('aos-lang', v); } catch (e) {} } };
  window.AOS_setLang = lang => { if (!LANGS.includes(lang)) lang = 'fr'; store.set(lang); apply(lang); };
  window.AOS_getLang = () => { const l = store.get(); return LANGS.includes(l) ? l : 'fr'; };
  const init = () => { const l = window.AOS_getLang(); if (l !== 'fr') apply(l); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
