/* =====================================================================
   PÁGINA DE INICIO: pestañas de categorías y carrusel de tarjetas 2×2.
   No hace falta tocar este archivo para añadir contenido:
   todo sale de data/projects.js y data/site.js.
   ===================================================================== */
(function () {
  const { t, tx, has, esc, pad, site } = window.APP;
  const CATS = window.CATEGORIES || [];
  const PROJ = window.PROJECTS || [];
  const PER_PAGE = 4;
  const $ = (id) => document.getElementById(id);

  const byCat = (id) => PROJ.filter((p) => p.category === id);
  let active = (CATS.find((c) => byCat(c.id).length) || CATS[0] || {}).id;
  let pageIndex = 0;

  /* Diagrama provisional dentro de la miniatura mientras no hay imagen */
  function diagramFor(p, i) {
    const cat = CATS.find((c) => c.id === p.category) || {};
    if (cat.icon === 'robot') return SYM.robot({ size: 96 });
    if (cat.icon === 'relay' || cat.icon === 'coil') return SYM.relay({ size: 96 });
    return i % 2 === 0 ? SYM.ladderRung() : SYM.gateDiagram();
  }

  function card(p, i) {
    const title = tx(p.title);
    /* Sin miniatura propia: si el vídeo es de YouTube, se usa su portada */
    const yt = !p.thumb && p.video && (p.video.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/) || [])[1];
    /* maxresdefault = 1280×720 (la mayor que da YouTube); si no existe, se usa hqdefault */
    const thumb = p.thumb || (yt ? `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg` : '');
    const fallback = yt && !p.thumb ? ` onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${yt}/hqdefault.jpg'"` : '';
    const media = thumb
      ? `<img src="${esc(thumb)}" alt="" loading="lazy" decoding="async"${fallback}>`
      : `<span class="diagram live">${diagramFor(p, i)}</span>${has(p.thumbPlaceholder) ? `<span>${esc(tx(p.thumbPlaceholder))}</span>` : ''}`;
    const hasVideo = p.video || tx(p.videoPlaceholder);
    return `<a class="card" href="proyecto.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb">${media}
        <span class="code mono"><span class="led" style="background:${esc(p.led || '#9CA3AF')}" aria-hidden="true"></span>${esc(p.code || '')}</span>
        ${hasVideo ? `<span class="play mono" aria-hidden="true">${esc(t('projects.video'))}</span>` : ''}
      </div>
      <div class="card-body"><h3>${esc(title)}</h3><p>${esc(tx(p.summary))}</p>
        <div class="card-foot"><span>${esc(tx(p.tags))}</span><span aria-hidden="true">${esc(t('projects.view'))}</span></div>
      </div></a>`;
  }

  function renderTabs() {
    $('tabs').innerHTML = CATS.map((c) => {
      const sel = c.id === active;
      return `<button type="button" class="tab" role="tab" id="tab-${esc(c.id)}" aria-controls="panel" aria-selected="${sel}" tabindex="${sel ? 0 : -1}" data-cat="${esc(c.id)}">${SYM.icon(c.icon, { size: 22 })}<span>${esc(tx(c.label))}</span> <span class="n">[${pad(byCat(c.id).length)}]</span></button>`;
    }).join('');
    $('panel').setAttribute('aria-labelledby', `tab-${active}`);
  }

  function pagesCount() { return Math.max(Math.ceil(byCat(active).length / PER_PAGE), 1); }

  function renderProjects() {
    const list = byCat(active);
    const cat = CATS.find((c) => c.id === active) || { label: '' };
    const pages = [];
    for (let i = 0; i < list.length; i += PER_PAGE) pages.push(list.slice(i, i + PER_PAGE));
    const n = pagesCount();
    const label = tx(cat.label);

    $('active-label').textContent = label;
    $('count-label').textContent = t('projects.count', {
      n: pad(list.length), p: pad(n), pages: t(n > 1 ? 'projects.pages' : 'projects.page')
    });
    $('track').innerHTML = pages.map((pg, k) =>
      `<div class="page" role="group" aria-label="${esc(t('projects.pageOf', { a: k + 1, b: n }))}">${pg.map((p, i) => card(p, k * PER_PAGE + i)).join('')}</div>`).join('');
    $('track').hidden = !list.length;
    $('empty').hidden = list.length !== 0;
    $('empty-label').textContent = label.charAt(0) + label.slice(1).toLowerCase();
    $('dots').innerHTML = n > 1
      ? Array.from({ length: n }, (_, k) => `<button type="button" data-page="${k}" aria-label="${esc(t('projects.pageOf', { a: k + 1, b: n }))}"></button>`).join('')
      : '';
    $('track').scrollLeft = 0;
    pageIndex = 0;
    updatePager();
  }

  function updatePager() {
    const n = pagesCount();
    /* Flechas redondas a los lados: solo se muestra la que lleva a otra página */
    $('prev').hidden = pageIndex <= 0;
    $('next').hidden = pageIndex >= n - 1;
    $('dots').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', String(k === pageIndex)));
  }

  function goTo(k) {
    const tr = $('track');
    pageIndex = Math.max(0, Math.min(k, pagesCount() - 1));
    const page = tr.children[pageIndex];
    if (page) tr.scrollTo({ left: page.offsetLeft - tr.children[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    updatePager();
  }

  function selectCat(id, focus) {
    active = id;
    renderTabs();
    renderProjects();
    if (focus) document.getElementById(`tab-${id}`).focus();
  }

  /* Eventos */
  $('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (b) selectCat(b.dataset.cat);
  });
  /* Teclado en la barra de pestañas: ← → Inicio Fin */
  $('tabs').addEventListener('keydown', (e) => {
    const ids = CATS.map((c) => c.id);
    let i = ids.indexOf(active);
    if (e.key === 'ArrowRight') i = (i + 1) % ids.length;
    else if (e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = ids.length - 1;
    else return;
    e.preventDefault();
    selectCat(ids[i], true);
  });
  $('prev').addEventListener('click', () => goTo(pageIndex - 1));
  $('next').addEventListener('click', () => goTo(pageIndex + 1));
  $('dots').addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]');
    if (b) goTo(+b.dataset.page);
  });
  /* Deslizamiento táctil / trackpad: el scroll-snap nativo mueve la página; aquí sincronizamos flechas y puntos */
  let raf;
  $('track').addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const tr = $('track');
      const k = Math.round(tr.scrollLeft / Math.max(tr.clientWidth, 1));
      if (k !== pageIndex) { pageIndex = k; updatePager(); }
    });
  }, { passive: true });

  /* Contador "PROYECTOS PLC" calculado desde los datos */
  function renderStats() {
    const el = $('stat-plc');
    if (el) el.textContent = pad(byCat('plc').length);
  }

  function renderPhoto() {
    if (!site.photo) return;
    $('photo').innerHTML = `<img src="${esc(site.photo)}" alt="${esc(t('hero.photoAlt'))}" loading="lazy" decoding="async">`;
  }

  /* Formación académica (data/profile.js → EDUCATION) */
  function renderEducation() {
    const el = $('edu-list');
    if (!el) return;
    el.innerHTML = (window.EDUCATION || []).map((e) => `<li class="edu-row">
      <div class="edu-main"><p class="edu-title">${esc(tx(e.title))}</p><p class="edu-inst">${esc(tx(e.institution))}</p></div>
      <div class="edu-meta"><span>${esc(tx(e.dates))}</span>${tx(e.pill) ? `<span class="pill${e.current ? ' pill-live' : ''}">${e.current ? '<span class="led" aria-hidden="true"></span>' : ''}${esc(tx(e.pill))}</span>` : ''}</div>
    </li>`).join('');
  }

  /* Herramientas y software (data/profile.js → TOOLS) */
  function renderTools() {
    const el = $('tools-list');
    if (!el) return;
    el.innerHTML = (window.TOOLS || []).map((x) => `<li class="tool">
      <span class="tool-icon">${SYM.icon(x.icon, { size: 22 })}</span>
      <div><h3 class="tool-title">${esc(tx(x.title))}</h3><p class="tool-sub">${esc(tx(x.subtitle))}</p></div>
      ${(x.tags || []).length ? `<ul class="tags">${x.tags.map((t2) => `<li>${esc(tx(t2))}</li>`).join('')}</ul>` : ''}
    </li>`).join('');
  }

  function renderAll() {
    renderEducation();
    renderTools();
    renderTabs();
    renderProjects();
    renderStats();
    renderPhoto();
    document.title = t('meta.title');
  }

  window.APP.init();
  renderAll();
  document.addEventListener('langchange', () => {
    const k = pageIndex;
    renderAll();
    if (k) goTo(k);
  });
})();
