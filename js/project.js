/* =====================================================================
   PLANTILLA DE PROYECTO:  proyecto.html?id=<id del proyecto>
   Pinta la página desde data/projects.js. Si un campo falta o está
   vacío, su sección no se muestra.
   ===================================================================== */
(function () {
  const { t, tx, has, esc, escBr } = window.APP;
  const main = document.getElementById('main');
  const id = new URLSearchParams(location.search).get('id');
  const p = (window.PROJECTS || []).find((x) => x.id === id);
  const cat = p && (window.CATEGORIES || []).find((c) => c.id === p.category);
  let videoStarted = false;

  /* ---------- Vídeo: MP4 local, YouTube o Vimeo ---------- */
  function parseVideo(src) {
    if (!src) return null;
    let m = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
    if (m) return { kind: 'youtube', id: m[1] };
    m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { kind: 'vimeo', id: m[1] };
    return { kind: 'file', src };
  }
  function videoEmbed(v) {
    const title = esc(tx(p.title));
    if (v.kind === 'youtube') return `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    if (v.kind === 'vimeo') return `<iframe src="https://player.vimeo.com/video/${v.id}?autoplay=1" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    return `<video src="${esc(v.src)}" ${p.videoPoster ? `poster="${esc(p.videoPoster)}"` : ''} controls autoplay playsinline preload="metadata"></video>`;
  }
  function videoSection() {
    const v = parseVideo(p.video);
    if (!v && !has(p.videoPlaceholder)) return '';
    const poster = v && v.kind === 'youtube'
      ? `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg` : p.videoPoster;
    /* Fachada: el reproductor real solo se carga al pulsar (carga diferida) */
    return `<section class="section wrap"><div class="video" id="video">
      ${poster ? `<img class="poster" src="${esc(poster)}" alt="" loading="lazy" decoding="async"${v && v.kind === 'youtube' ? ` onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.id}/hqdefault.jpg'"` : ''}>` : ''}
      <button type="button" class="play-big" id="play" aria-label="${esc(t('project.play'))}" ${v ? '' : 'disabled'}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"></path></svg></button>
      ${has(p.videoLabel) ? `<span class="rec">${esc(tx(p.videoLabel))}</span>` : ''}
      ${!v && has(p.videoPlaceholder) ? `<span class="vlabel">${esc(tx(p.videoPlaceholder))}</span>` : ''}
    </div></section>`;
  }

  /* ---------- Ficha técnica ---------- */
  const SPEC_ICONS = { plc: 'fbMini', software: 'fbMini', language: 'contact', simulation: 'fbMini', yearRole: 'grafcetStep' };
  function specsBlock() {
    const s = p.specs || {};
    const keys = ['plc', 'software', 'language', 'simulation', 'yearRole'].filter((k) => has(s[k]));
    if (!keys.length) return '';
    return `<div class="specs">${keys.map((k) => `<div class="spec panel">
      <p class="label">${SYM[SPEC_ICONS[k]]({ size: 14 })}${esc(t('spec.' + k))}</p>
      <p class="v">${escBr(tx(s[k]))}</p></div>`).join('')}</div>`;
  }

  /* ---------- Reto / Solución ---------- */
  function storyBlock() {
    const parts = [];
    if (has(p.challenge)) parts.push(`<div class="block panel"><p class="label">${esc(t('project.challenge'))}</p><p class="body">${escBr(tx(p.challenge))}</p></div>`);
    if (has(p.solution) || has(p.keyDecision)) {
      parts.push(`<div class="block panel"><p class="label">${esc(t('project.solution'))}</p>
        ${has(p.solution) ? `<p class="body">${escBr(tx(p.solution))}</p>` : ''}
        ${has(p.keyDecision) ? `<p class="decision">${SYM.fb('TON', { size: 30 })}<span>${escBr(tx(p.keyDecision))}</span></p>` : ''}</div>`);
    }
    return parts.length ? `<section class="section wrap"><div class="two">${parts.join('')}</div></section>` : '';
  }

  /* ---------- Galería ---------- */
  const gallery = () => (p.gallery || []).filter((g) => g && (g.src || has(g.placeholder)));
  function galleryBlock() {
    const items = gallery();
    if (!items.length) return '';
    return `<section class="wrap bus-space" aria-labelledby="g-title">
      <div class="g-head"><h2 id="g-title">${esc(t('project.gallery'))}</h2><span>${esc(t('project.galleryHint'))}</span></div>
      <div class="gallery">${items.map((g, i) => `<button type="button" class="shot" data-shot="${i}" aria-label="${esc(t('project.enlarge', { n: i + 1 }))}${has(g.alt) ? ': ' + esc(tx(g.alt)) : ''}">
        ${g.src ? `<img src="${esc(g.thumb || g.src)}" alt="" loading="lazy" decoding="async">` : esc(tx(g.placeholder))}</button>`).join('')}</div>
    </section>`;
  }

  /* ---------- E/S y resultado ---------- */
  function ioBlock() {
    const rows = (p.io || []).filter((r) => r && (r.addr || has(r.desc)));
    if (!rows.length) return '';
    return `<div class="block panel"><p class="label" id="io-title">${esc(t('project.io'))}</p>
      <div class="io-wrap" role="region" aria-labelledby="io-title" tabindex="0"><table class="io">
        <caption class="visually-hidden">${esc(t('project.ioCaption'))}</caption>
        <thead><tr><th scope="col">${esc(t('project.ioAddr'))}</th><th scope="col">${esc(t('project.ioType'))}</th><th scope="col">${esc(t('project.ioDesc'))}</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${esc(r.addr)}</td><td>${esc(r.type)}</td><td>${esc(tx(r.desc))}</td></tr>`).join('')}</tbody>
      </table></div></div>`;
  }
  function resultBlock() {
    if (!has(p.result) && !p.pdf) return '';
    return `<div class="block panel result"><div><p class="label">${esc(t('project.result'))}</p>
      ${has(p.result) ? `<p class="body">${escBr(tx(p.result))}</p>` : ''}</div>
      ${p.pdf ? `<a class="pdf" href="${esc(p.pdf)}" download>${esc(t('project.pdf'))}</a>` : ''}</div>`;
  }
  function bottomBlock() {
    const a = ioBlock() + resultBlock();
    return a ? `<section class="section wrap"><div class="two">${a}</div></section>` : '';
  }

  function notFound() {
    main.innerHTML = `<section class="wrap p-hero"><div class="panel notfound">
      <p class="label">${SYM.contactNC({ size: 32 })}</p>
      <h1>${esc(t('project.notFound'))}</h1>
      <p class="lead" style="margin:0 auto 24px;color:var(--muted)">${esc(t('project.notFoundText'))}</p>
      <a class="cta cta-dark" href="index.html#proyectos">${esc(t('footer.back'))}</a></div></section>`;
    document.title = `${t('project.notFound')} — ${APP.site.name}`;
  }

  function render() {
    if (!p) return notFound();
    const status = has(p.status)
      ? `<span class="p-status" style="color:var(--green-ink)"><span class="led" style="background:${esc(p.led)}" aria-hidden="true"></span>${esc(tx(p.status))}</span>`
      : `<span class="p-status"><span class="led" style="background:${esc(p.led || '#9CA3AF')}" aria-hidden="true"></span></span>`;
    main.innerHTML = `
      <section class="wrap p-hero">
        <div class="panel p-hero-box">
          <div class="p-top"><span>${esc(tx(cat ? cat.label : ''))} / ${esc(p.code || '')}</span>${status}</div>
          <h1>${esc(tx(p.title))}</h1>
          ${has(p.intro) || has(p.summary) ? `<p class="lead">${escBr(tx(has(p.intro) ? p.intro : p.summary))}</p>` : ''}
        </div>
        ${specsBlock()}
      </section>
      ${videoSection()}
      ${storyBlock()}
      ${galleryBlock()}
      ${bottomBlock()}`;

    const title = `${tx(p.title)} — ${APP.site.name}`;
    document.title = title;
    const desc = tx(p.summary);
    const set = (sel, val) => { const m = document.querySelector(sel); if (m && val) m.setAttribute('content', val); };
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', desc);

    const play = document.getElementById('play');
    if (play) play.addEventListener('click', startVideo);
    if (videoStarted) startVideo();
    main.querySelectorAll('[data-shot]').forEach((b) => b.addEventListener('click', () => openLightbox(+b.dataset.shot, b)));
  }

  function startVideo() {
    const v = parseVideo(p.video);
    const box = document.getElementById('video');
    if (!v || !box) return;
    videoStarted = true;
    box.innerHTML = videoEmbed(v);
  }

  /* ---------- Visor a pantalla completa ---------- */
  const lb = document.getElementById('lightbox');
  let lbIndex = 0;
  let lbOpener = null;
  function showShot() {
    const items = gallery();
    const g = items[lbIndex];
    document.getElementById('lb-count').textContent = t('lightbox.count', { a: lbIndex + 1, b: items.length });
    document.getElementById('lb-figure').innerHTML = g.src
      ? `<img src="${esc(g.src)}" alt="${esc(tx(g.alt))}">${has(g.alt) ? `<figcaption>${esc(tx(g.alt))}</figcaption>` : ''}`
      : `<div class="lb-ph">${esc(tx(g.placeholder))}</div>`;
    const single = items.length < 2;
    document.getElementById('lb-prev').hidden = single;
    document.getElementById('lb-next').hidden = single;
  }
  function openLightbox(i, opener) {
    lbIndex = i;
    lbOpener = opener;
    showShot();
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    document.getElementById('lb-close').focus();
  }
  function step(d) {
    const n = gallery().length;
    lbIndex = (lbIndex + d + n) % n;
    showShot();
  }
  function closeLightbox() {
    if (lb.open) lb.close ? lb.close() : lb.removeAttribute('open');
  }
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => step(-1));
  document.getElementById('lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('close', () => { if (lbOpener) lbOpener.focus(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
  });
  /* Clic en el fondo oscuro → cerrar */
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-stage')) closeLightbox(); });
  /* Deslizamiento táctil en el visor */
  let x0 = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });

  window.APP.init();
  render();
  document.addEventListener('langchange', () => {
    /* Si el vídeo ya se está reproduciendo, se conserva sin reiniciarlo */
    const playing = videoStarted && document.getElementById('video');
    if (playing) videoStarted = false;
    render();
    const box = document.getElementById('video');
    if (playing && box) { box.replaceWith(playing); videoStarted = true; }
    if (lb.open) showShot();
  });
})();
