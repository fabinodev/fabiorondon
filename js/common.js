/* =====================================================================
   NÚCLEO COMÚN: idioma, traducciones, datos del sitio, utilidades.
   Las páginas escuchan el evento 'langchange' para volver a pintarse.
   ===================================================================== */
(function () {
  const LANGS = ['es', 'en'];
  const KEY = 'lang';

  function initialLang() {
    try {
      const saved = localStorage.getItem(KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* almacenamiento bloqueado */ }
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return nav === 'en' ? 'en' : 'es';
  }

  let lang = initialLang();
  const site = window.SITE || {};

  /* Texto de interfaz por clave, con variables {name} */
  function t(key, vars = {}) {
    const dict = window.I18N[lang] || {};
    let s = dict[key] ?? window.I18N.es[key] ?? key;
    const all = { name: site.name, ...vars };
    return s.replace(/\{(\w+)\}/g, (m, k) => (all[k] ?? m));
  }

  /* Campo de datos que puede ser texto simple o { es, en } */
  function tx(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] ?? v.es ?? '';
  }
  const has = (v) => {
    if (v == null) return false;
    if (Array.isArray(v)) return v.length > 0;
    return tx(v).trim() !== '';
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Escapa y convierte saltos de línea en <br> */
  const escBr = (s) => esc(s).replace(/\n/g, '<br>');
  const pad = (n) => String(n).padStart(2, '0');

  /* Aplica data-i18n, data-i18n-html y data-i18n-attr */
  function applyI18n(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((x) => x.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
  }

  /* Rellena datos generales: data-site="email" | "brand" | "name" | "year" ... */
  function applySite(root = document) {
    root.querySelectorAll('[data-site]').forEach((el) => { el.textContent = site[el.dataset.site] ?? ''; });
    root.querySelectorAll('[data-site-href]').forEach((el) => {
      const k = el.dataset.siteHref;
      el.setAttribute('href', k === 'email' ? `mailto:${site.email}` : (site[k] || '#'));
      /* Sin CV todavía: el botón se oculta para no enlazar a un archivo que no existe */
      if (k === 'cv') el.hidden = !site.cv;
    });
  }

  function syncLangButtons() {
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  function setLang(next, silent) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* sin almacenamiento */ }
    document.documentElement.lang = lang;
    applyI18n();
    syncLangButtons();
    syncThemeButtons();
    if (!silent) document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  /* Copiar correo */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove();
      return ok;
    }
  }
  function initCopy() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await copyText(site.email || '');
        const label = btn.querySelector('[data-i18n]');
        const status = document.getElementById('copy-status');
        const msg = t(ok ? 'contact.copied' : 'contact.copyFail');
        if (label) label.textContent = msg;
        if (status) status.textContent = msg;
        clearTimeout(btn._t);
        btn._t = setTimeout(() => { if (label) label.textContent = t('contact.copy'); if (status) status.textContent = ''; }, 2000);
      });
    });
  }

  /* Modo claro / oscuro. El tema inicial lo pone un script en <head>
     (elección guardada o tema del sistema) para que no haya parpadeo. */
  const THEME_KEY = 'theme';
  const theme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  function syncThemeButtons() {
    const dark = theme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      b.setAttribute('aria-pressed', String(dark));
      b.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    });
  }
  function setTheme(next, save) {
    document.documentElement.dataset.theme = next;
    if (save) { try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* sin almacenamiento */ } }
    syncThemeButtons();
  }
  function initTheme() {
    document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
      b.addEventListener('click', () => setTheme(theme() === 'dark' ? 'light' : 'dark', true)));
    /* Si el visitante no ha elegido, sigue los cambios del sistema */
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const follow = (e) => {
      let saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* nada */ }
      if (saved !== 'light' && saved !== 'dark') setTheme(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
    syncThemeButtons();
  }

  function init() {
    initTheme();
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
    applySite();
    if (window.SYM) window.SYM.hydrate();
    initCopy();
    setLang(lang, true);
  }

  window.APP = { t, tx, has, esc, escBr, pad, setLang, getLang: () => lang, applyI18n, site, init };
})();
