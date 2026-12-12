/* =====================================================================
   SIMBOLOGÍA PLC — componentes SVG reutilizables
   ---------------------------------------------------------------------
   Todos los símbolos:
   · se dibujan con trazo de 1,5 px (vector-effect: non-scaling-stroke)
     y currentColor, así heredan el color del texto que los rodea;
   · son decorativos (aria-hidden="true") salvo que se pase { title };
   · devuelven una cadena SVG:  el.innerHTML = SYM.contactNO({ size: 24 })
   En HTML estático también se pueden usar con:
     <span data-sym="contactNO" data-size="24"></span>
   Normas: puertas lógicas IEC 60617 (&, ≥1, =1, círculo de negación),
   KOP/Ladder (contactos, bobinas, carriles), bloques TON/TOF/CTU, GRAFCET.
   ===================================================================== */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const MONO = "'JetBrains Mono', ui-monospace, monospace";

  /* Envoltorio común. w = ancho en px; el alto sale de la proporción del viewBox. */
  function svg(vbW, vbH, inner, o = {}) {
    const w = o.size || vbW;
    const h = Math.round((w * vbH) / vbW * 100) / 100;
    const a11y = o.title
      ? `role="img" aria-label="${o.title}"`
      : 'aria-hidden="true" focusable="false"';
    return `<svg xmlns="${NS}" class="sym ${o.cls || ''}" width="${w}" height="${h}" viewBox="0 0 ${vbW} ${vbH}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${inner}</svg>`;
  }
  const txt = (x, y, s, size = 7, extra = '') =>
    `<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-family="${MONO}" font-size="${size}" text-anchor="middle" dominant-baseline="central" ${extra}>${s}</text>`;

  /* ---------- KOP / LADDER ---------- */

  /* Contacto normalmente abierto —| |—. La pieza .sym-bridge aparece al "cerrarse" (hover). */
  function contactNO(o = {}) {
    return svg(32, 16, `
      <path d="M1 8H12M20 8H31M12 3V13M20 3V13"/>
      <path class="sym-bridge" d="M12 8H20"/>`, { size: 32, ...o });
  }
  /* Contacto normalmente cerrado —|/|— */
  function contactNC(o = {}) {
    return svg(32, 16, `<path d="M1 8H12M20 8H31M12 3V13M20 3V13M11 13.5L21 2.5"/>`, { size: 32, ...o });
  }
  /* Bobina —( )—, con letra opcional: 'S' (set), 'R' (reset) */
  function coil(o = {}) {
    const l = o.letter ? txt(16, 8.4, o.letter, 7) : '';
    return svg(32, 16, `
      <path d="M1 8H10.5M21.5 8H31"/>
      <path class="sym-coil" d="M13 2.5A7 7 0 0 0 13 13.5M19 2.5A7 7 0 0 1 19 13.5"/>${l}`, { size: 32, ...o });
  }
  const coilS = (o = {}) => coil({ ...o, letter: 'S' });
  const coilR = (o = {}) => coil({ ...o, letter: 'R' });

  /* Escalón completo: carriles de alimentación, contacto NA, contacto NC y bobina.
     La señal (.sym-flow) recorre el escalón al pasar el ratón por la tarjeta. */
  function ladderRung(o = {}) {
    return svg(240, 72, `
      <path d="M6 6V66M234 6V66"/>
      <path d="M6 36H54M74 36H106M126 36H166M188 36H234"/>
      <path d="M54 26V46M74 26V46"/><path class="sym-bridge" d="M54 36H74"/>
      <path d="M106 26V46M126 26V46M104 47L128 25"/>
      <path class="sym-coil" d="M170 25A12 12 0 0 0 170 47M184 25A12 12 0 0 1 184 47"/>
      <path class="sym-flow" d="M6 36H234" stroke-dasharray="6 234"/>
      ${txt(64, 16, 'I0.0', 7)}${txt(116, 16, 'I0.1', 7)}${txt(177, 16, 'Q0.0', 7)}`, { size: 240, ...o });
  }

  /* ---------- PUERTAS LÓGICAS IEC 60617 ---------- */
  function gate(kind = 'and', o = {}) {
    const sign = { and: '&amp;', or: '≥1', xor: '=1', not: '1' }[kind] || '&amp;';
    const ins = kind === 'not' ? 'M1 16H10' : 'M1 10H10M1 22H10';
    const out = kind === 'not'
      ? '<circle cx="32.5" cy="16" r="2.5"/><path class="sym-out" d="M35 16H43"/>'
      : '<path class="sym-out" d="M30 16H43"/>';
    return svg(44, 32, `<rect x="10" y="3" width="20" height="26" rx="1"/>
      <path class="sym-in" d="${ins}"/>${out}${txt(20, 16, sign, 9)}`, { size: 44, ...o });
  }
  const gateAND = (o) => gate('and', o);
  const gateOR = (o) => gate('or', o);
  const gateXOR = (o) => gate('xor', o);
  const gateNOT = (o) => gate('not', o);

  /* Pequeño diagrama de puertas: (A & B) ≥1 C → Q */
  function gateDiagram(o = {}) {
    return svg(200, 80, `
      <rect x="40" y="10" width="34" height="36" rx="1"/>${txt(57, 28, '&amp;', 11)}
      <rect x="118" y="24" width="34" height="44" rx="1"/>${txt(135, 46, '≥1', 11)}
      <path d="M8 20H40M8 36H40M74 28H96V36H118M8 60H118M152 46H192"/>
      <path class="sym-flow" d="M8 20H40M74 28H96V36H118M152 46H192" stroke-dasharray="6 260"/>
      ${txt(4, 20, 'A', 7)}${txt(4, 36, 'B', 7)}${txt(4, 60, 'C', 7)}${txt(196, 38, 'Q', 7)}`, { size: 200, ...o });
  }

  /* ---------- BLOQUES DE FUNCIÓN ---------- */
  /* type: 'TON' | 'TOF' | 'CTU' */
  function fb(type = 'TON', o = {}) {
    const pins = type === 'CTU'
      ? [['CU', 'Q'], ['PV', 'CV']]
      : [['IN', 'Q'], ['PT', 'ET']];
    return svg(56, 40, `
      <rect x="12" y="2" width="32" height="36" rx="1"/>
      <path d="M12 11H44"/>${txt(28, 7, type, 6)}
      <path d="M2 20H12M2 30H12M44 20H54M44 30H54"/>
      ${txt(18, 20, pins[0][0], 5)}${txt(18, 30, pins[1][0], 5)}
      ${txt(38, 20, pins[0][1], 5)}${txt(38, 30, pins[1][1], 5)}`, { size: 56, ...o });
  }
  /* Versión mínima (sin texto) para iconos de 14–18 px */
  function fbMini(o = {}) {
    return svg(16, 16, `<rect x="4" y="2" width="8" height="12" rx="0.5"/><path d="M4 5H12M1 8H4M1 11H4M12 8H15M12 11H15"/>`, { size: 16, ...o });
  }

  /* ---------- GRAFCET ---------- */
  function grafcet(o = {}) {
    return svg(60, 96, `
      <rect x="18" y="2" width="24" height="20"/><rect x="21" y="5" width="18" height="14"/>${txt(30, 12, '0', 7)}
      <path d="M30 22V40M22 31H38"/>
      <rect x="18" y="40" width="24" height="20"/>${txt(30, 50, '1', 7)}
      <path d="M42 50H48"/><rect x="48" y="44" width="11" height="12"/>
      <path d="M30 60V78M22 69H38"/>
      <rect x="18" y="78" width="24" height="16"/>${txt(30, 86, '2', 7)}`, { size: 60, ...o });
  }
  function grafcetStep(o = {}) {
    return svg(16, 16, `<rect x="2" y="2" width="12" height="12"/><rect x="4.5" y="4.5" width="7" height="7"/>`, { size: 16, ...o });
  }

  /* ---------- ROBÓTICA Y ESQUEMAS ---------- */
  /* Brazo robótico de dos articulaciones */
  function robot(o = {}) {
    return svg(24, 24, `
      <path d="M3 21H15M6 21V18H12V21"/>
      <circle cx="9" cy="15" r="2"/><path d="M10.2 13.4L14.8 7.6"/>
      <circle cx="16" cy="6" r="2"/><path d="M17.8 6.9L21 9.5M21 9.5L22.5 8M21 9.5L20 11.5"/>`, { size: 24, ...o });
  }
  /* Relé: bobina IEC (rectángulo) + contacto que acciona */
  function relay(o = {}) {
    return svg(24, 24, `
      <rect x="3" y="7" width="8" height="10"/><path d="M7 2V7M7 17V22"/>
      <path d="M11 12H14" stroke-dasharray="1.5 1.5"/>
      <path d="M19 2V8M19 16V22M19 16L15.5 9"/>`, { size: 24, ...o });
  }
  /* Iconos de 24 px para pestañas */
  const contact = (o = {}) => svg(24, 24, `<path d="M1 12H8M16 12H23M8 6V18M16 6V18"/><path class="sym-bridge" d="M8 12H16"/>`, { size: 24, ...o });
  const coilIcon = (o = {}) => svg(24, 24, `<path d="M1 12H6.5M17.5 12H23"/><path d="M9 6A7 7 0 0 0 9 18M15 6A7 7 0 0 1 15 18"/>`, { size: 24, ...o });
  const andIcon = (o = {}) => svg(24, 24, `<rect x="6" y="4" width="12" height="16" rx="0.5"/><path d="M1 9H6M1 15H6M18 12H23"/>${txt(12, 12, '&amp;', 7)}`, { size: 24, ...o });
  const tonIcon = (o = {}) => svg(24, 24, `<rect x="6" y="3" width="12" height="18" rx="0.5"/><path d="M6 8H18M1 12H6M1 17H6M18 12H23M18 17H23"/>`, { size: 24, ...o });

  /* Iconos de herramientas (24 px, sección "Herramientas y software") */
  const hmi = (o = {}) => svg(24, 24, `<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M7 13l3-3 2 2 4-4M9 21h6M12 17v4"/>`, { size: 24, ...o });
  const motor = (o = {}) => svg(24, 24, `<circle cx="12" cy="12" r="7.5"/><path d="M9 14.5V9.5l3 3 3-3v5"/>`, { size: 24, ...o });
  const panel = (o = {}) => svg(24, 24, `<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M4 15h16M8 6h3M8 12h3M8 18h3"/>`, { size: 24, ...o });
  const cylinder = (o = {}) => svg(24, 24, `<rect x="2" y="8" width="13" height="8"/><path d="M8 8v8M8 12h14"/>`, { size: 24, ...o });
  const code = (o = {}) => svg(24, 24, `<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/>`, { size: 24, ...o });

  /* ---------- SEÑALES ---------- */
  function pulse(o = {}) {
    return svg(64, 16, `<path d="M1 13H10V3H22V13H34V3H40V13H63"/>`, { size: 64, ...o });
  }
  function ramp(o = {}) {
    return svg(64, 24, `<path d="M1 20H12L44 5H63" /><path d="M1 22H63" stroke-dasharray="1 3"/>${txt(5, 14, '4', 5)}${txt(52, 13, '20 mA', 5)}`, { size: 64, ...o });
  }
  /* Diagrama de tiempos IN / Q / ET con cursor animado (clase .sym-cursor) */
  function timing(o = {}) {
    return svg(220, 90, `
      ${txt(10, 16, 'IN', 7)}${txt(10, 44, 'Q', 7)}${txt(10, 72, 'ET', 7)}
      <path d="M24 22H50V8H170V22H210"/>
      <path d="M24 50H90V36H170V50H210"/>
      <path d="M24 78H50L90 64H170L170 78H210"/>
      <path d="M50 84V88M90 84V88" />${txt(70, 86, 'PT', 5)}
      <path class="sym-cursor" d="M24 2V84" stroke-dasharray="2 3"/>`, { size: 220, ...o });
  }

  /* ---------- SEPARADOR DE SECCIÓN ----------
     Línea de bus / escalón que acaba en una bobina. Devuelve HTML. */
  function divider(o = {}) {
    return `<div class="bus ${o.cls || ''}" aria-hidden="true">
      <span class="bus-rail"></span>${contactNO({ size: 28 })}<span class="bus-line"></span>${coil({ size: 28, letter: o.letter || '' })}<span class="bus-rail"></span></div>`;
  }

  /* Símbolo por nombre (para data-sym en HTML) */
  const registry = {
    contactNO, contactNC, coil, coilS, coilR, ladderRung,
    gateAND, gateOR, gateXOR, gateNOT, gateDiagram,
    fb, fbMini, grafcet, grafcetStep, robot, relay,
    contact, coilIcon, andIcon, tonIcon, pulse, ramp, timing, divider,
    hmi, motor, panel, cylinder, code
  };
  /* Iconos de 24 px para las categorías (campo icon de data/projects.js) */
  const icons = { contact, robot, relay, coil: coilIcon, and: andIcon, ton: tonIcon, grafcet: grafcetStep, hmi, motor, panel, cylinder, code };
  const icon = (name, o = {}) => (icons[name] || contact)(o);

  /* Rellena <span data-sym="nombre" data-size="24" data-letter="S"></span> */
  function hydrate(root = document) {
    root.querySelectorAll('[data-sym]').forEach((el) => {
      const fn = registry[el.dataset.sym];
      if (!fn) return;
      const o = {};
      if (el.dataset.size) o.size = +el.dataset.size;
      if (el.dataset.letter) o.letter = el.dataset.letter;
      el.innerHTML = fn(o);
    });
  }

  window.SYM = { ...registry, gate, icon, hydrate };
})();
