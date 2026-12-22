/* =========================================================================
   MI CUADERNO DE BIENESTAR · ICONOS SVG — ESTILO 4 (ORGÁNICO & CELESTIAL)
   Trazos finos orgánicos (1.55px) con destellos estelares · Cero emoticonos
   ========================================================================= */
(function () {
  "use strict";

  const PATHS = {
    // Navegación principal (Estilo 4 Orgánico & Celestial)
    hoy: '<path class="cel-fill cel-acc" d="M12 3c.6 4.7 4.3 8.4 9 9-4.7.6-8.4 4.3-9 9-.6-4.7-4.3-8.4-9-9 4.7-.6 8.4-4.3 9-9Z"/><circle class="cel-dot" cx="18.3" cy="5.7" r="1.15"/>',
    gym: '<path d="M5.5 12h13"/><rect class="cel-fill cel-acc" x="3.5" y="8.2" width="2.8" height="7.6" rx="1.2"/><rect class="cel-fill cel-acc" x="17.7" y="8.2" width="2.8" height="7.6" rx="1.2"/><path d="M7.5 9.5v5M16.5 9.5v5"/><circle class="cel-dot-acc" cx="12" cy="6.2" r="1.1"/>',
    cycle: '<path d="M12 19.5c-3.8-1-6.5-3.8-6.5-7.4 0-1.6.6-3.1 1.7-4.2 1.8.8 3.5 2.4 4.8 4.4 1.3-2 3-3.6 4.8-4.4 1.1 1.1 1.7 2.6 1.7 4.2 0 3.6-2.7 6.4-6.5 7.4Z"/><path class="cel-fill cel-acc" d="M12 13.5c-1.8-2.4-2.2-5.4 0-8.2 2.2 2.8 1.8 5.8 0 8.2Z"/><circle class="cel-dot-acc" cx="12" cy="3.6" r="0.95"/>',
    body: '<path d="M4.5 19h15"/><path class="cel-acc" d="M6 15.2 10 11l3.2 2.8 4.8-6.2"/><circle class="cel-dot-acc" cx="18" cy="7.6" r="1.25"/><circle class="cel-dot" cx="10" cy="11" r="1"/>',
    steps: '<path d="M7.5 13.5c-1.5 0-2.5-1.4-2.5-3.3 0-2.2 1.2-4.2 2.8-4.2 1.5 0 2.3 1.4 2.3 3.4 0 2.3-1 4.1-2.6 4.1Z"/><path class="cel-acc" d="M16.5 18c-1.5 0-2.5-1.4-2.5-3.3 0-2.2 1.2-4.2 2.8-4.2 1.5 0 2.3 1.4 2.3 3.4 0 2.3-1 4.1-2.6 4.1Z"/><circle class="cel-dot-acc" cx="7.5" cy="16.4" r="1.1"/><circle class="cel-dot-acc" cx="16.5" cy="7.6" r="1.1"/>',
    diary: '<path d="M12 19.8c-4.8-3.1-7.8-6-7.8-9.3A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.8 2.9c0 3.3-3 6.2-7.8 9.3Z"/><path class="cel-dot-acc" d="M12 10.2l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z"/>',
    pause: '<circle cx="12" cy="12" r="8"/><path class="cel-acc" d="M9.8 9v6M14.2 9v6" stroke-width="1.95"/><circle class="cel-dot-acc" cx="12" cy="4" r="1.25"/>',
    noche: '<path d="M18.5 14.5A7.2 7.2 0 0 1 9.5 5.5a7.2 7.2 0 1 0 9 9Z"/><path class="cel-dot-acc" d="M16.5 4.8l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5.5-1.4Z"/>',
    ajustes: '<circle class="cel-acc" cx="12" cy="12" r="2.8"/><path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20M6.4 6.4l1.7 1.7M15.9 15.9l1.7 1.7M17.6 6.4l-1.7 1.7M8.1 15.9l-1.7 1.7"/>',

    // Secciones secundarias (Vida, Meditar, Recetas, Compra, Drive, Excel)
    compass: '<circle cx="12" cy="12" r="8"/><polygon class="cel-fill cel-acc" points="15.4,8.6 13.4,13.4 8.6,15.4 10.6,10.6"/>',
    meditate: '<circle class="cel-acc" cx="12" cy="6.4" r="2"/><path d="M7.5 16.8c1.5-1.8 3-2.6 4.5-2.6s3 .8 4.5 2.6"/><path d="M5 17.5c2.2 1.2 4.6 1.7 7 1.7s4.8-.5 7-1.7"/><path class="cel-acc" d="M8.8 12.2 12 10l3.2 2.2"/><circle class="cel-dot-acc" cx="12" cy="3" r="0.9"/>',
    recipes: '<path d="M4.5 17.5c2.2-1.2 5.2-1.2 7.5 0 2.3-1.2 5.3-1.2 7.5 0V6.5c-2.2-1.2-5.2-1.2-7.5 0-2.3-1.2-5.3-1.2-7.5 0v11Z"/><path class="cel-acc" d="M12 6.5v11"/><circle class="cel-dot-acc" cx="12" cy="3.4" r="1.1"/>',
    shop: '<path d="M5.5 8.5h13l-1.2 10.2a1.8 1.8 0 0 1-1.8 1.6h-7a1.8 1.8 0 0 1-1.8-1.6L5.5 8.5Z"/><path class="cel-acc" d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7"/><circle class="cel-dot-acc" cx="12" cy="14" r="1.15"/>',
    folder: '<path d="M3.8 7.2A1.8 1.8 0 0 1 5.6 5.4h4.2l1.8 2h6.8a1.8 1.8 0 0 1 1.8 1.8v8.2a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8V7.2Z"/><circle class="cel-dot-acc" cx="15.8" cy="13.2" r="1.1"/>',
    doc: '<path d="M6.5 3.8h7.5l3.5 3.5V19a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19V5.3A1.5 1.5 0 0 1 6.5 3.8Z"/><path class="cel-acc" d="M14 3.8v3.7h3.5M8.5 12h7M8.5 15.2h4.8"/>',

    // Iconos de apoyo (hábitos, emociones, casa, comida, música, alertas)
    sun: '<circle class="cel-fill cel-acc" cx="12" cy="12" r="4.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    spark: '<path class="cel-fill cel-acc" d="M12 4c.5 3.8 3.2 6.5 7 7-3.8.5-6.5 3.2-7 7-.5-3.8-3.2-6.5-7-7 3.8-.5 6.5-3.2 7-7Z"/><circle class="cel-dot" cx="18" cy="5.5" r="1"/>',
    drop: '<path class="cel-fill cel-acc" d="M12 4c-3.5 4.4-5.5 7.4-5.5 10.2a5.5 5.5 0 1 0 11 0C17.5 11.4 15.5 8.4 12 4Z"/>',
    leaf: '<path d="M19 5c-7 0-12.5 4.2-13.5 11.5 7.3-1 13.5-4.5 13.5-11.5Z"/><path class="cel-acc" d="M5.5 19.5c2.2-3.8 5.5-7 9.5-9.5"/>',
    wave: '<path d="M3.5 10.5c2-2 4-2 6 0s4 2 6 0 4-2 5 0"/><path class="cel-acc" d="M3.5 15c2-2 4-2 6 0s4 2 6 0 4-2 5 0"/>',
    flame: '<path class="cel-fill cel-acc" d="M12.3 3.5c.8 3 4.7 4.8 4.7 9a5 5 0 1 1-10 0c0-2.5 1.4-4.5 2.8-5.8.2 1.5 1 2.2 1.8 2.2-.2-1.8.2-3.8.7-5.4Z"/><circle class="cel-dot" cx="12" cy="14" r="1.1"/>',
    mist: '<path d="M5 9.5h12M7 13h12M4.5 16.5h10"/><circle class="cel-dot-acc" cx="19" cy="9.5" r="0.9"/>',
    bolt: '<path class="cel-fill cel-acc" d="M13 3.5 6.5 13h5l-1 7.5L17.5 11h-5l.5-7.5Z"/>',
    clock: '<circle cx="12" cy="12.5" r="7.5"/><path class="cel-acc" d="M12 8.2v4.3l3 1.8"/><path d="M9.5 3h5"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8 3.5v3.5M16 3.5v3.5M4 10h16"/><circle class="cel-dot-acc" cx="12" cy="14.5" r="1.3"/>',
    save: '<path d="M5.5 4.5h10.5l2.5 2.5v11.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5v-12.5A1.5 1.5 0 0 1 5.5 4.5Z"/><path class="cel-acc" d="M8 4.5v4.5h7V4.5"/><rect x="7.5" y="13" width="9" height="7" rx="1"/>',
    copy: '<rect x="8.5" y="8.5" width="10.5" height="11" rx="2"/><path class="cel-acc" d="M5.5 15.5H5A1.5 1.5 0 0 1 3.5 14V5.5A1.5 1.5 0 0 1 5 4h8.5A1.5 1.5 0 0 1 15 5.5v.5"/>',
    search: '<circle cx="11" cy="11" r="6.2"/><path class="cel-acc" d="M15.6 15.6 20 20"/><circle class="cel-dot-acc" cx="9.2" cy="9.2" r="0.95"/>',
    check: '<circle cx="12" cy="12" r="8"/><path class="cel-acc" d="M8.5 12.2l2.4 2.4 4.8-5" stroke-width="1.8"/>',
    feather: '<path d="M19.2 4.8c-4.5 0-9.6 3.1-12.2 8.2L5 19l6-2c5.1-2.6 8.2-7.7 8.2-12.2Z"/><path class="cel-acc" d="M5 19 14.5 9.5"/>',
    home: '<path d="M4.5 11.2 12 4.8l7.5 6.4v7.6a1.4 1.4 0 0 1-1.4 1.4H5.9a1.4 1.4 0 0 1-1.4-1.4v-7.6Z"/><path class="cel-acc" d="M9.8 20.2v-5.5a2.2 2.2 0 0 1 4.4 0v5.5"/>',
    dialogo: '<path d="M5 11.2c0-3.7 3.1-6.7 7-6.7s7 3 7 6.7-3.1 6.7-7 6.7c-1.1 0-2.2-.2-3.2-.7L5 18.8l1-3.1A6.4 6.4 0 0 1 5 11.2Z"/><circle class="cel-dot-acc" cx="9.2" cy="11.2" r="1.05"/><circle class="cel-dot-acc" cx="12" cy="11.2" r="1.05"/><circle class="cel-dot-acc" cx="14.8" cy="11.2" r="1.05"/>',
    bowl: '<path d="M4 11.5h16a8 8 0 0 1-16 0Z"/><path class="cel-acc" d="M8.5 19.5h7M9 7.2c0 1 .7 1.3.7 2.2M12 6.5c0 1 .7 1.3.7 2.2M15 7.2c0 1 .7 1.3.7 2.2"/>',
    pill: '<rect x="5" y="9" width="14" height="6" rx="3" transform="rotate(-35 12 12)"/><path class="cel-acc" d="M9.8 9.8l4.4 4.4"/>',
    brain: '<path d="M12 6.2a3.3 3.3 0 0 0-5.8 2A3.1 3.1 0 0 0 5 13.8a3.2 3.2 0 0 0 4.5 4.2A2.5 2.5 0 0 0 12 19"/><path d="M12 6.2a3.3 3.3 0 0 1 5.8 2A3.1 3.1 0 0 1 19 13.8a3.2 3.2 0 0 1-4.5 4.2A2.5 2.5 0 0 1 12 19"/><path class="cel-acc" d="M12 6v13"/>',
    music: '<path d="M9 17V6.5l10-2V15"/><circle class="cel-fill cel-acc" cx="6.8" cy="17" r="2.2"/><circle class="cel-fill cel-acc" cx="16.8" cy="15" r="2.2"/>',
    briefcase: '<rect x="4" y="7.5" width="16" height="12" rx="2.4"/><path class="cel-acc" d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7M4 12.5h16"/>',
    palette: '<circle cx="12" cy="12" r="8"/><circle class="cel-dot-acc" cx="9" cy="10" r="1.2"/><circle class="cel-dot-acc" cx="12.5" cy="8.2" r="1.2"/><circle class="cel-dot-acc" cx="15.5" cy="10.8" r="1.2"/><circle class="cel-dot" cx="14.2" cy="15" r="1.4"/>',
    users: '<circle cx="9.2" cy="8.8" r="2.8"/><path d="M4.2 18.5c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3"/><circle class="cel-acc" cx="15.8" cy="9.4" r="2.2"/><path class="cel-acc" d="M15.6 14.3c2 .3 3.6 1.6 4.2 4.2"/>',
    lock: '<rect x="5.5" y="10.5" width="13" height="9.2" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><circle class="cel-dot-acc" cx="12" cy="15" r="1.2"/>',
    link: '<path d="M9.8 14.2 14.2 9.8"/><path d="M7.5 16.5a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 0"/><path class="cel-acc" d="M16.5 7.5a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 0 1-5 0"/>',
    phone: '<rect x="7" y="3.5" width="10" height="17" rx="2.4"/><circle class="cel-dot-acc" cx="12" cy="17.2" r="1"/>',
    plug: '<path d="M9.5 4.5v4M14.5 4.5v4M7 8.5h10v2.8a5 5 0 0 1-10 0V8.5Z"/><path class="cel-acc" d="M12 16.3V20"/>',
    volume: '<path d="M5.5 10h3.5l4.5-3.8v11.6L9 14H5.5v-4Z"/><path class="cel-acc" d="M16.5 9.2a4 4 0 0 1 0 5.6M18.8 7a7 7 0 0 1 0 10"/>',
    mute: '<path d="M5.5 10h3.5l4.5-3.8v11.6L9 14H5.5v-4Z"/><path class="cel-acc" d="M16.5 9.5 20.5 13.5M20.5 9.5 16.5 13.5"/>',
    warning: '<path d="M12 4.2 3.8 18.8h16.4L12 4.2Z"/><path class="cel-acc" d="M12 9.8v4.2"/><circle class="cel-dot-acc" cx="12" cy="16.4" r="0.95"/>',
    spiral: '<path d="M12.5 12c0-1.1-.9-2-2-2-1.7 0-3 1.4-3 3.1 0 2.5 2 4.4 4.5 4.4 3.3 0 5.8-2.7 5.8-6 0-4.1-3.3-7.3-7.4-7.3-4.6 0-7.6 3.5-7.6 7.8"/><circle class="cel-dot-acc" cx="12.5" cy="12" r="1.15"/>',
    bulb: '<path d="M9 16.5h6M9.8 19.2h4.4"/><path d="M8.5 14c-1.5-1.1-2.5-2.8-2.5-4.7a6 6 0 1 1 12 0c0 1.9-1 3.6-2.5 4.7"/><circle class="cel-dot-acc" cx="12" cy="9.2" r="1.4"/>',
    trash: '<path d="M5 7h14M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M7 7l1 12.2A1.6 1.6 0 0 0 9.6 20.5h4.8A1.6 1.6 0 0 0 16 19.2L17 7"/><path class="cel-acc" d="M10.2 11v5.5M13.8 11v5.5"/>',
    stop: '<circle cx="12" cy="12" r="8"/><rect class="cel-fill cel-acc" x="9" y="9" width="6" height="6" rx="1.2"/>',
    radar: '<polygon points="12,3.5 19.5,8.8 16.8,18.2 7.2,18.2 4.5,8.8"/><polygon class="cel-fill cel-acc" points="12,7.2 16,10.2 14.5,15.4 9.5,15.4 8,10.2"/><circle class="cel-dot-acc" cx="12" cy="12" r="1.1"/>',
    box: '<path d="M4.5 8.2 12 4.2l7.5 4v7.6L12 19.8l-7.5-4V8.2Z"/><path class="cel-acc" d="M4.5 8.2 12 12l7.5-3.8M12 12v7.8"/>',
    plus: '<circle cx="12" cy="12" r="8"/><path class="cel-acc" d="M12 8.2v7.6M8.2 12h7.6"/>',
    scale: '<path d="M12 4.5v15M7.5 19.5h9M5 8.5h14"/><path class="cel-acc" d="M5 8.5 3.3 13a2.4 2.4 0 0 0 3.4 0L5 8.5ZM19 8.5 17.3 13a2.4 2.4 0 0 0 3.4 0L19 8.5Z"/>',
    moon_full: '<circle class="cel-fill cel-acc" cx="12" cy="12" r="7.2"/><circle class="cel-dot" cx="17.8" cy="5.5" r="1"/>',
    battery: '<rect x="3.5" y="7.5" width="15" height="9" rx="2"/><path d="M18.5 10.5h2v3h-2"/><path class="cel-acc" d="M7.5 10.2v3.6M11 10.2v3.6"/>',
    globe: '<circle cx="12" cy="12" r="8"/><ellipse class="cel-acc" cx="12" cy="12" rx="3.8" ry="8"/><path d="M4.5 12h15"/>'
  };

  window.CEL_ICONS = PATHS;

  window.celIcon = function celIcon(name, size) {
    const s = size || 18;
    const inner = PATHS[name] || PATHS.spark;
    return '<svg class="cel-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  };

  window.celHydrate = function celHydrate(root) {
    const scope = root || document;
    scope.querySelectorAll("i[data-ico]").forEach((el) => {
      const name = el.getAttribute("data-ico");
      const size = Number(el.getAttribute("data-size")) || 18;
      el.outerHTML = window.celIcon(name, size);
    });
  };
})();
