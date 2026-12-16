/* =====================================================================
   PLANTILLA DE PROYECTO:  proyecto.html?id=<id del proyecto>
   ---------------------------------------------------------------------
   · Datos básicos (título, resumen, vídeo, LED…): data/projects.js
   · Contenido largo opcional (capítulos): data/projects/<id>.js, si el
     proyecto tiene  detail: true.  Sus campos sustituyen a los básicos.
   Si un campo falta, su parte de la página no se muestra.
   ===================================================================== */
(function () {
  const { t, tx, has, esc, site } = window.APP;
  const main = document.getElementById('main');
  const id = new URLSearchParams(location.search).get('id') || '';
  const base = (window.PROJECTS || []).find((x) => x.id === id);
  let p = null;          // proyecto combinado (básico + detalle)
  let videoStarted = false;

  /* ---------- Formato de texto: **negrita**, *cursiva*, [[término|definición]] ---------- */
  function fmt(v) {
    return esc(tx(v))
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<dfn tabindex="0" data-tip="$2">$1</dfn>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|proyecto\.html|assets\/)[^)\s]+)\)/g, (m, txt, url) =>
        `<a href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''}>${txt}</a>`)
      .replace(/\n/g, '<br>');
  }
  const paras = (list) => (list || []).map((x) => `<p>${fmt(x)}</p>`).join('');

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
  /* Animación KOP ilustrativa (para proyectos sin vídeo): un segmento que se "escribe" */
  function ladderSVG() {
    let i = 0;
    const d = () => `style="--i:${i++}"`;
    const wire = (x1, y1, x2, y2) => `<path class="lw" ${d()} pathLength="1" d="M${x1} ${y1}L${x2} ${y2}"/>`;
    const no = (x, y, lab) => `<g class="le" ${d()}><path d="M${x} ${y - 16}v32M${x + 16} ${y - 16}v32"/><text x="${x + 8}" y="${y - 26}">${lab}</text></g>`;
    const nc = (x, y, lab) => `<g class="le" ${d()}><path d="M${x} ${y - 16}v32M${x + 16} ${y - 16}v32M${x - 3} ${y + 14}L${x + 19} ${y - 14}"/><text x="${x + 8}" y="${y - 26}">${lab}</text></g>`;
    const coil = (x, y, lab) => `<g class="le lc" ${d()}><path d="M${x + 6} ${y - 16}a22 22 0 0 0 0 32M${x + 26} ${y - 16}a22 22 0 0 1 0 32"/><text x="${x + 16}" y="${y - 26}">${lab}</text></g>`;
    const seg = (y, lab) => `<text class="ls" ${d()} x="76" y="${y}">${lab}</text>`;
    const s1 = t('pp.network', { n: 1 }), s2 = t('pp.network', { n: 2 });
    const parts = [
      `<path class="lr" d="M60 40V420M740 40V420"/>`,
      seg(70, s1),
      wire(60, 120, 170, 120), no(170, 120, 'I 0.0'), wire(186, 120, 330, 120),
      wire(110, 120, 110, 200), wire(110, 200, 170, 200), no(170, 200, 'Q 4.0'), wire(186, 200, 260, 200), wire(260, 200, 260, 120),
      nc(330, 120, 'I 0.1'), wire(346, 120, 470, 120), nc(470, 120, 'I 0.2'), wire(486, 120, 620, 120),
      coil(620, 120, 'Q 4.0'), wire(652, 120, 740, 120),
      seg(280, s2),
      wire(60, 340, 170, 340), no(170, 340, 'Q 4.0'), wire(186, 340, 330, 340), nc(330, 340, 'I 0.3'), wire(346, 340, 620, 340),
      coil(620, 340, 'Q 4.1'), wire(652, 340, 740, 340)
    ];
    return `<svg class="ladder" viewBox="0 0 800 450" role="img" aria-label="${esc(t('pp.ladderLabel'))}" style="--n:${i}">${parts.join('')}</svg>`;
  }

  function videoSection() {
    const v = parseVideo(p.video);
    const yt = v && v.kind === 'youtube';
    const poster = yt ? `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg` : p.videoPoster;
    const fallback = yt ? ` onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.id}/hqdefault.jpg'"` : '';
    if (!v && p.ladder) {
      return `<section class="video" aria-label="${esc(t('pp.ladderLabel'))}"><div class="wrap">
        <div class="frame lad">${ladderSVG()}<span class="tl">${esc(t('pp.ladderTag'))}</span></div></div></section>`;
    }
    return `<section class="video" aria-label="${esc(t('pp.video'))}"><div class="wrap">
      <div class="frame" id="frame">
        ${poster ? `<img class="poster" src="${esc(poster)}" alt="" loading="lazy" decoding="async"${fallback}>` : ''}
        ${v
          ? `<button type="button" class="play" id="play" aria-label="${esc(t('project.play'))}"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg></button>`
          : `<span class="play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg></span>`}
        ${has(p.videoLabel) ? `<span class="tl">${esc(tx(p.videoLabel))}</span>` : ''}
        ${v ? '' : `<span class="bl">${esc(has(p.videoPlaceholder) ? tx(p.videoPlaceholder) : t('pp.videoPending'))}</span>`}
      </div></div></section>`;
  }

  /* ---------- Héroe y ficha técnica ---------- */
  function heroSection() {
    const cat = (window.CATEGORIES || []).find((c) => c.id === p.category);
    const kicker = has(p.kicker) ? tx(p.kicker) : t('pp.kicker', { cat: cat ? tx(cat.label) : '' });
    const led = p.led || '#9CA3AF';
    const status = has(p.status)
      ? `<span class="status" style="--led:${esc(led)}">${esc(tx(p.status))}</span>` : '';
    const lead = has(p.intro) ? p.intro : p.summary;
    const badges = (p.badges || []).map((b) => `<span class="badge${b.accent ? ' ac' : ''}">${esc(tx(b.t))}</span>`).join('');
    return `<section class="hero"><div class="wrap hero-grid"><div class="hero-main">
      <div class="hero-meta"><span>${esc(kicker)}</span>${status}</div>
      <div><h1>${esc(tx(p.title))}${has(p.titleTail) ? ` <span>${esc(tx(p.titleTail))}</span>` : ''}</h1>
        ${has(lead) ? `<p class="lead">${fmt(lead)}</p>` : ''}
        ${has(p.note) ? `<p class="note">${fmt(p.note)}</p>` : ''}</div>
      ${badges ? `<div class="badges">${badges}</div>` : ''}
    </div></div></section>`;
  }
  function specsSection() {
    const specs = Array.isArray(p.specs) ? p.specs.filter((s) => has(s.v)) : [];
    const h = p.highlight;
    if (!specs.length && !(h && has(h.v))) return '';
    return `<section class="specs" aria-label="${esc(t('pp.specs'))}"><div class="wrap"><div class="bento">
      ${specs.map((s) => `<div class="tile"><p class="k">${esc(tx(s.k))}</p><p class="v">${fmt(s.v)}</p></div>`).join('')}
      ${h && has(h.v) ? `<div class="tile wide"><p class="k">${esc(tx(h.k))}</p><p class="v">${esc(tx(h.v))}</p>${has(h.x) ? `<p class="x">${esc(tx(h.x))}</p>` : ''}</div>` : ''}
    </div></div></section>`;
  }

  /* ---------- Bloques de los capítulos ---------- */
  let galleryItems = [];
  const BLOCKS = {
    prose: (b) => `<div class="prose">${paras(b.items)}</div>`,
    tldr: (b) => `<ol class="tldr">${b.items.map((i) => `<li><b>${esc(tx(i.t))}</b>${fmt(i.d)}</li>`).join('')}</ol>`,
    cols: (b) => `<div class="cols"><div class="prose">${paras(b.prose)}</div>
      ${b.panel ? `<aside class="panel"><h3>${esc(tx(b.panel.title))}</h3><ul class="check">${b.panel.items.map((i) => `<li>${fmt(i)}</li>`).join('')}</ul></aside>` : ''}</div>`,
    pipe: (b) => `<ol class="pipe">${b.items.map((i) => `<li>${has(i.tag) ? `<span class="t">${esc(tx(i.tag))}</span>` : ''}<h3>${esc(tx(i.t))}</h3><p>${fmt(i.d)}</p></li>`).join('')}</ol>`,
    route: (b) => `<div class="route">${has(b.label) ? `<p>${esc(tx(b.label))}</p>` : ''}<ol>${b.items.map((i) => `<li${i.key ? ' class="k"' : ''}>${esc(tx(i.t))}</li>`).join('')}</ol></div>`,
    tableProse: (b) => {
      const tb = b.table;
      const led = (on) => `<span class="led${on ? ' on' : ''}" role="img" aria-label="${esc(t(on ? 'pp.ledOn' : 'pp.ledOff'))}"></span>`;
      const head = tb.head.map((h, i) => `<th${i > 0 && i <= (tb.rows[0].leds || []).length + (tb.rows[0].code != null ? 1 : 0) ? ' class="c"' : ''}>${esc(tx(h))}</th>`).join('');
      const rows = tb.rows.map((r) => `<tr><td><strong>${esc(tx(r.label))}</strong></td>${(r.leds || []).map((l) => `<td class="c">${led(l)}</td>`).join('')}${r.code != null ? `<td class="c code">${esc(r.code)}</td>` : ''}${r.out != null ? `<td>${esc(tx(r.out))}</td>` : ''}</tr>`).join('');
      return `<div class="mx"><div class="tbl"><div class="tbl-s"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
        ${has(tb.legend) ? `<p>${esc(tx(tb.legend))}</p>` : ''}</div>
        <div class="prose">${paras(b.prose)}</div></div>`;
    },
    table: (b) => {
      const mono = b.mono || [];
      const cell = (c, i) => `<td${mono.includes(i) ? ' class="code"' : ''}>${i === 0 ? `<strong>${esc(tx(c))}</strong>` : esc(tx(c))}</td>`;
      const tbl = `<div class="tbl"><div class="tbl-s"><table><thead><tr>${b.head.map((h) => `<th>${esc(tx(h))}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>
        ${has(b.legend) ? `<p>${esc(tx(b.legend))}</p>` : ''}</div>`;
      return b.prose ? `<div class="mx">${tbl}<div class="prose">${paras(b.prose)}</div></div>` : tbl;
    },
    register: (b) => {
      const n = b.cells || 16;
      const cells = Array.from({ length: n }, (_, i) => `<span class="cell${i === b.target ? ' tgt' : ''}" style="animation-delay:${(i * 0.35).toFixed(2)}s">${i}</span>`).join('');
      return `<div class="reg"><div class="reg-h"><span class="clk">${esc(tx(b.left))}</span><span class="out">${esc(tx(b.right))}</span></div>
        <div class="lane" aria-hidden="true">${cells}</div>
        <div class="reg-f"><span>${fmt(b.note)}</span>${has(b.push) ? `<span class="push" aria-hidden="true">${esc(tx(b.push))}</span>` : ''}</div></div>`;
    },
    proseCode: (b) => {
      const code = esc(tx(b.code.text)).replace(/\{([cks]):([^}]*)\}/g, '<span class="$1">$2</span>');
      return `<div class="lg"><div class="prose">${paras(b.prose)}</div><pre aria-label="${esc(tx(b.code.label))}">${code}</pre></div>`;
    },
    chips: (b) => `<div class="chips">${b.groups.map((g) => `<div><h4>${esc(tx(g.h))}</h4><ul>${g.items.map((i) => `<li>${esc(tx(i))}</li>`).join('')}</ul></div>`).join('')}</div>`,
    seq: (b) => `<div class="seq">${b.items.map((i) => `<article>${has(i.tag) ? `<span class="tag">${esc(tx(i.tag))}</span>` : ''}<h3>${esc(tx(i.t))}</h3><p>${fmt(i.d)}</p>
      ${(i.steps || []).length ? `<ol class="steps">${i.steps.map((s) => `<li>${fmt(s)}</li>`).join('')}</ol>` : ''}</article>`).join('')}</div>`,
    guard: (b) => `<div class="guard">${b.items.map((i) => `<div><h4>${esc(tx(i.t))}</h4><p>${fmt(i.d)}</p></div>`).join('')}</div>`,
    gallery: (b) => {
      const start = galleryItems.length;
      const items = (b.items || []).filter((g) => g && (g.src || has(g.placeholder)));
      galleryItems = galleryItems.concat(items);
      return `<div class="gal">${items.map((g, k) => `<button type="button" class="shot" data-shot="${start + k}" aria-label="${esc(t('project.enlarge', { n: start + k + 1 }))}${has(g.alt) ? ': ' + esc(tx(g.alt)) : ''}">
        ${g.src ? `<img src="${esc(g.thumb || g.src)}" alt="" loading="lazy" decoding="async">` : esc(tx(g.placeholder))}</button>`).join('')}</div>`;
    },
    io: (b) => `<div class="tbl"><div class="tbl-s"><table>
      <caption class="visually-hidden">${esc(t('project.ioCaption'))}</caption>
      <thead><tr><th>${esc(t('project.ioAddr'))}</th><th>${esc(t('project.ioType'))}</th><th>${esc(t('project.ioDesc'))}</th></tr></thead>
      <tbody>${(b.rows || []).map((r) => `<tr><td class="code">${esc(r.addr)}</td><td>${esc(r.type)}</td><td>${fmt(r.desc)}</td></tr>`).join('')}</tbody></table></div></div>`
  };

  function chapter(c) {
    const blocks = (c.blocks || []).map((b) => (BLOCKS[b.type] ? BLOCKS[b.type](b) : '')).join('');
    return `<section class="chap" id="${esc(c.id)}">
      <h2>${esc(tx(c.title))}</h2>
      ${has(c.intro) ? `<p class="intro">${fmt(c.intro)}</p>` : ''}
      ${blocks}
      ${has(c.next) ? `<p class="next">${fmt(c.next)}</p>` : ''}
    </section>`;
  }

  function bodySection() {
    galleryItems = [];
    const chaps = (p.chapters || []).filter((c) => c && c.id);
    if (!chaps.length) {
      if (p.body === false) return '';
      return `<div class="body solo"><div class="wrap layout"><div class="todo">${esc(t('pp.todo'))}</div></div></div>`;
    }
    const toc = chaps.filter((c) => has(c.toc));
    return `<div class="body"><div class="wrap layout">
      <div class="flow" id="flow">${chaps.map(chapter).join('')}</div>
      ${toc.length ? `<aside class="side"><nav class="toc" aria-label="${esc(t('pp.tocLabel'))}"><h3>${esc(t('pp.toc'))}</h3>
        <ol id="toc">${toc.map((c) => `<li><a href="#${esc(c.id)}">${esc(tx(c.toc))}</a></li>`).join('')}</ol></nav></aside>` : ''}
    </div></div>`;
  }

  /* ---------- Formato "técnico" (layout: 'paper') ----------
     Variante más sobria de la plantilla: misma cabecera que los demás
     proyectos con la ficha técnica al lado, varios vídeos bajo el título
     y un cuerpo de lectura con secciones numeradas, tablas y pasos. */
  const PAPER = {
    p: (b) => `<div class="prose">${paras(b.items)}</div>`,
    table: (b, n) => {
      const mono = b.mono || [], num = b.num || [];
      const cls = (i) => [mono.includes(i) ? 'code' : '', num.includes(i) ? 'num' : ''].filter(Boolean).join(' ');
      const td = (c, i) => `<td${cls(i) ? ` class="${cls(i)}"` : ''}>${i === 0 ? `<strong>${fmt(c)}</strong>` : fmt(c)}</td>`;
      return `<figure class="ptab"><figcaption><b>${esc(t('paper.table', { n }))}</b>${fmt(b.caption)}</figcaption>
        <div class="tbl"><div class="tbl-s"><table><thead><tr>${b.head.map((h, i) => `<th${num.includes(i) ? ' class="num"' : ''}>${esc(tx(h))}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map((r) => `<tr>${r.map(td).join('')}</tr>`).join('')}</tbody></table></div>
        ${has(b.note) ? `<p>${fmt(b.note)}</p>` : ''}</div></figure>`;
    },
    steps: (b) => `<ol class="psteps">${b.items.map((i) => `<li>${fmt(i)}</li>`).join('')}</ol>`,
    note: (b) => `<aside class="pnote"><b>${esc(tx(b.label))}</b><p>${fmt(b.text)}</p></aside>`
  };

  function paperVideo(v, k) {
    const src = parseVideo(v.src);
    const yt = src && src.kind === 'youtube';
    const poster = yt ? `https://i.ytimg.com/vi/${src.id}/maxresdefault.jpg` : v.poster;
    const fallback = yt ? ` onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${src.id}/hqdefault.jpg'"` : '';
    const n = String(k + 1).padStart(2, '0');
    const playIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>';
    return `<figure class="pvid">
      <div class="pvid-f${src ? '' : ' empty'}" data-vid="${k}">
        ${poster ? `<img src="${esc(poster)}" alt="" loading="lazy" decoding="async"${fallback}>` : ''}
        <span class="pvid-n">${n}</span>
        ${src
          ? `<button type="button" class="pvid-play" aria-label="${esc(t('project.play'))} ${k + 1}">${playIcon}</button>`
          : `<span class="pvid-play" aria-hidden="true">${playIcon}</span><span class="pvid-ph">${esc(t('paper.videoPending', { n: k + 1 }))}</span>`}
      </div>
      ${has(v.caption) ? `<figcaption>${fmt(v.caption)}</figcaption>` : ''}</figure>`;
  }

  function paperPage() {
    const vids = (p.figure || {}).videos || [];
    const secs = (p.sections || []).filter((s) => s && s.id);
    let tableN = 0;
    const cat = (window.CATEGORIES || []).find((c) => c.id === p.category);
    const kicker = has(p.kicker) ? tx(p.kicker) : t('pp.kicker', { cat: cat ? tx(cat.label) : '' });
    const led = p.led || '#9CA3AF';
    const meta = (p.meta || []).filter((m) => has(m.v));
    const badges = (p.keywords || []).map((x, i) => `<span class="badge${i < 2 ? ' ac' : ''}">${esc(tx(x))}</span>`).join('');
    const refs = p.references || [];
    const pad2 = (i) => String(i + 1).padStart(2, '0');
    const section = (s, i) => {
      const blocks = (s.blocks || []).map((b) => (PAPER[b.type] ? PAPER[b.type](b, b.type === 'table' ? ++tableN : 0) : '')).join('');
      return `<section class="psec" id="${esc(s.id)}"><h2><span class="pnum">${pad2(i)}</span>${esc(tx(s.title))}</h2>${blocks}</section>`;
    };
    return `<section class="hero"><div class="wrap hero-grid"><div class="hero-main rb">
        <div class="rb-l">
          <div class="hero-meta"><span>${esc(kicker)}</span>
            ${has(p.status) ? `<span class="status">${esc(tx(p.status))}</span>` : ''}</div>
          <div><h1>${esc(tx(p.title))}</h1>
            ${(p.abstract || []).map((x) => `<p class="lead">${fmt(x)}</p>`).join('')}</div>
          ${badges ? `<div class="badges">${badges}</div>` : ''}
        </div>
        ${meta.length ? `<dl class="rb-spec">${meta.map((m) => `<div><dt>${esc(tx(m.k))}</dt><dd>${fmt(m.v)}</dd></div>`).join('')}</dl>` : ''}
      </div></div></section>
      ${vids.length ? `<section class="video rb-vids" id="videos" aria-label="${esc(t('pp.video'))}"><div class="wrap"><div class="pvids">${vids.map(paperVideo).join('')}</div></div></section>` : ''}
      <div class="body"><div class="wrap layout">
        <div class="sheet">${secs.map(section).join('')}
          ${refs.length ? `<section class="psec prefs" id="referencias"><h2><span class="pnum">—</span>${esc(t('paper.refs'))}</h2><ol>${refs.map((r) =>
            `<li>${fmt(r.text)}${r.url ? ` <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.url.replace(/^https?:\/\//, ''))}</a>` : ''}</li>`).join('')}</ol></section>` : ''}
        </div>
        <aside class="side"><nav class="toc ptoc" aria-label="${esc(t('pp.tocLabel'))}"><h3>${esc(t('paper.contents'))}</h3>
          <ol id="toc">${secs.map((s, i) => `<li><a href="#${esc(s.id)}"><span>${pad2(i)}</span>${esc(tx(s.title))}</a></li>`).join('')}
          ${refs.length ? `<li><a href="#referencias"><span>—</span>${esc(t('paper.refs'))}</a></li>` : ''}</ol></nav></aside>
      </div></div>`;
  }

  function startPaperVideo(k) {
    const v = ((p.figure || {}).videos || [])[k];
    const src = v && parseVideo(v.src);
    const box = main.querySelector(`[data-vid="${k}"]`);
    if (!src || !box) return;
    box.innerHTML = videoEmbed(src);
  }

  function ctaSection() {
    const c = p.cta || {};
    return `<section class="cta" id="contacto"><div class="wrap"><div class="cta-box">
      <div><h2>${esc(has(c.title) ? tx(c.title) : t('pp.ctaTitle'))}</h2><p>${fmt(has(c.text) ? c.text : t('pp.ctaText'))}</p></div>
      <div class="acts">
        <a class="p" href="mailto:${esc(site.email || '')}">${esc(t('pp.contact'))}</a>
        ${p.pdf ? `<a class="g" href="${esc(p.pdf)}" download>${esc(t('project.pdf'))}</a>` : ''}
      </div></div></div></section>`;
  }

  function notFound() {
    main.innerHTML = `<section class="hero nf"><div class="wrap hero-grid"><div class="hero-main">
      <div><h1>${esc(t('project.notFound'))}</h1><p class="lead">${esc(t('project.notFoundText'))}</p></div>
      <a href="index.html#proyectos">${esc(t('pp.footBack'))}</a></div></div></section>`;
    document.getElementById('sec-links').innerHTML = '';
    document.title = `${t('project.notFound')} | ${site.name}`;
  }

  /* ---------- Pintar ---------- */
  function render() {
    if (!p) return notFound();
    const paper = p.layout === 'paper';
    document.body.classList.toggle('is-paper', paper);
    main.innerHTML = paper
      ? paperPage() + ctaSection()
      : heroSection() + videoSection() + specsSection() + bodySection() + ctaSection();

    /* Enlaces de sección en la cabecera (capítulos con "nav") */
    document.getElementById('sec-links').innerHTML = (p.chapters || []).filter((c) => has(c.nav))
      .map((c) => `<a class="sec" href="#${esc(c.id)}">${esc(tx(c.nav))}</a>`).join('');
    document.getElementById('foot-tags').textContent = tx(p.footerTags || p.tags || '');

    const title = `${tx(p.title)}${has(p.titleTail) ? ' ' + tx(p.titleTail).replace(/\.$/, '') : ''} | ${site.name}`;
    document.title = title;
    const desc = tx(p.summary);
    const set = (sel, val) => { const m = document.querySelector(sel); if (m && val) m.setAttribute('content', val); };
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', desc);

    const play = document.getElementById('play');
    if (play) play.addEventListener('click', startVideo);
    main.querySelectorAll('.pvid-play').forEach((b) => { if (b.tagName === 'BUTTON') b.addEventListener('click', () => startPaperVideo(+b.closest('[data-vid]').dataset.vid)); });
    main.querySelectorAll('[data-shot]').forEach((b) => b.addEventListener('click', () => openLightbox(+b.dataset.shot, b)));
    initScroll();
  }

  function startVideo() {
    const v = parseVideo(p.video);
    const box = document.getElementById('frame');
    if (!v || !box) return;
    videoStarted = true;
    box.innerHTML = videoEmbed(v);
  }

  /* ---------- Línea de proceso e índice: se encienden al hacer scroll ---------- */
  let onScroll = null;
  function initScroll() {
    const flow = document.getElementById('flow') || main.querySelector('.sheet');
    const bar = document.getElementById('bar');
    const chaps = flow ? [...flow.querySelectorAll('.chap, .psec')] : [];
    const links = [...document.querySelectorAll('#toc a')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      bar.style.setProperty('--p', (doc.scrollTop / Math.max(1, doc.scrollHeight - vh)).toFixed(4));
      if (!flow) return;
      const r = flow.getBoundingClientRect();
      flow.style.setProperty('--fp', Math.min(1, Math.max(0, (vh * 0.55 - r.top) / r.height)).toFixed(4));
      let active = -1;
      chaps.forEach((c, i) => {
        const on = c.getBoundingClientRect().top < vh * 0.55;
        c.classList.toggle('on', on);
        if (on) active = i;
      });
      const activeId = active >= 0 ? chaps[active].id : null;
      const ids = chaps.map((c) => c.id);
      links.forEach((a) => {
        const k = ids.indexOf(a.getAttribute('href').slice(1));
        a.classList.toggle('act', chaps[k] && chaps[k].id === activeId);
        a.classList.toggle('done', k > -1 && k < active);
      });
    };
    if (onScroll) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
    onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Visor a pantalla completa ---------- */
  const lb = document.getElementById('lightbox');
  let lbIndex = 0;
  let lbOpener = null;
  function showShot() {
    const g = galleryItems[lbIndex];
    if (!g) return;
    document.getElementById('lb-count').textContent = t('lightbox.count', { a: lbIndex + 1, b: galleryItems.length });
    document.getElementById('lb-figure').innerHTML = g.src
      ? `<img src="${esc(g.src)}" alt="${esc(tx(g.alt))}">${has(g.alt) ? `<figcaption>${esc(tx(g.alt))}</figcaption>` : ''}`
      : `<div class="lb-ph">${esc(tx(g.placeholder))}</div>`;
    const single = galleryItems.length < 2;
    document.getElementById('lb-prev').hidden = single;
    document.getElementById('lb-next').hidden = single;
  }
  function openLightbox(i, opener) {
    lbIndex = i; lbOpener = opener; showShot();
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    document.getElementById('lb-close').focus();
  }
  const step = (d) => { const n = galleryItems.length; lbIndex = (lbIndex + d + n) % n; showShot(); };
  const closeLightbox = () => { if (lb.open) { if (lb.close) lb.close(); else lb.removeAttribute('open'); } };
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => step(-1));
  document.getElementById('lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('close', () => { if (lbOpener) lbOpener.focus(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
  });
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-stage')) closeLightbox(); });
  let x0 = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });

  /* ---------- Arranque: carga el detalle (si existe) y pinta ---------- */
  function start() {
    const detail = (window.PROJECT_DETAILS || {})[id];
    p = base ? { ...base, ...(detail || {}) } : null;
    render();
    /* Si la URL trae #capítulo, saltar a él una vez pintado */
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  window.APP.init();
  if (base && base.detail && /^[\w-]+$/.test(id)) {
    const s = document.createElement('script');
    s.src = `data/projects/${id}.js`;
    s.onload = start;
    s.onerror = start;
    document.head.appendChild(s);
  } else {
    start();
  }

  document.addEventListener('langchange', () => {
    if (!p) return render();
    /* Si el vídeo ya se está reproduciendo, se conserva sin reiniciarlo */
    const playing = videoStarted && document.getElementById('frame');
    const y = window.scrollY;
    render();
    const box = document.getElementById('frame');
    if (playing && box) box.replaceWith(playing);
    window.scrollTo(0, y);
    if (lb.open) showShot();
  });
})();
