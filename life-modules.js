// =========================================================================
// MI CUADERNO DE BIENESTAR — Life & Self-Care Modules (Zero personal data)
// 1. Live Moon Phase + Celestial 7-Day Habit Strip + Brain-Dump + Sleep Ring
// 2. Interactive Feelings Wheel + Somatic Body Map + 4-Week Patterns
// 3. Weekly Planner + Sin Fecha Inbox
// 4. Wheel of Life (10 Areas Radar SVG) + Weekly Reflection
// 5. Casa 3x3 Priority × Urgency Matrix + Budget + WhatsApp Export
// =========================================================================

(function () {
  "use strict";
  function ico(name, size) { return window.celIcon ? window.celIcon(name, size || 16) : ""; }

  const B = () => window.BienestarApp || {};
  const esc = (s) => (B().esc ? B().esc(s) : String(s == null ? "" : s));
  const todayKey = () => (B().todayKey ? B().todayKey() : new Date().toISOString().slice(0, 10));

  function isoOfDate(d) {
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function parseISO(str) {
    const m = String(str || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function mondayOf(dateObj) {
    const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    const wd = d.getDay(); // 0=Sun..6=Sat
    const diff = wd === 0 ? -6 : 1 - wd;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function addDays(d, n) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() + n);
    return x;
  }

  function safeParseJSON(str, fallback) {
    try {
      const parsed = JSON.parse(str);
      return parsed == null ? fallback : parsed;
    } catch {
      return fallback;
    }
  }

  function findLatestExtra(extras, category, detail) {
    if (!Array.isArray(extras)) return null;
    for (let i = extras.length - 1; i >= 0; i--) {
      const it = extras[i];
      if (it.category === category && (detail == null || it.detail === detail)) {
        return it;
      }
    }
    return null;
  }

  // =========================================================================
  // 1. ASTRONOMICAL MOON PHASE + CELESTIAL 7-DAY HABIT STRIP
  // =========================================================================
  function getMoonInfo(dateObj) {
    const d = dateObj || new Date();
    const synodic = 29.53058867;
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (d.getTime() - knownNewMoon) / 86400000;
    let phase = (days % synodic) / synodic;
    if (phase < 0) phase += 1;

    const illum = Math.round(((1 - Math.cos(phase * 2 * Math.PI)) / 2) * 100);
    let name = "Luna nueva";
    let icon = "noche";
    if (phase < 0.03 || phase >= 0.97) { name = "Luna nueva"; icon = "noche"; }
    else if (phase < 0.22) { name = "Creciente iluminante"; icon = "noche"; }
    else if (phase < 0.28) { name = "Cuarto creciente"; icon = "noche"; }
    else if (phase < 0.47) { name = "Gibosa creciente"; icon = "moon_full"; }
    else if (phase < 0.53) { name = "Luna llena"; icon = "moon_full"; }
    else if (phase < 0.72) { name = "Gibosa menguante"; icon = "moon_full"; }
    else if (phase < 0.78) { name = "Cuarto menguante"; icon = "noche"; }
    else { name = "Menguante"; icon = "noche"; }

    let distToFull = 0.5 - phase;
    if (distToFull < -0.02) distToFull += 1;
    const daysToFull = Math.max(0, Math.round(distToFull * synodic));

    return { phase, illum, name, icon, daysToFull };
  }

  const ASTRO_DAYS = [
    { dow: 0, short: "Lun", astro: "Luna", kind: "moon" },
    { dow: 1, short: "Mar", astro: "Marte", kind: "mars" },
    { dow: 2, short: "Mié", astro: "Mercurio", kind: "mercury" },
    { dow: 3, short: "Jue", astro: "Júpiter", kind: "jupiter" },
    { dow: 4, short: "Vie", astro: "Venus", kind: "venus" },
    { dow: 5, short: "Sáb", astro: "Saturno", kind: "saturn" },
    { dow: 6, short: "Dom", astro: "Sol", kind: "sun" }
  ];

  function buildAstroSVG(kind, pct) {
    const glow = (0.28 + (pct / 100) * 0.72).toFixed(2);
    if (kind === "moon") {
      return '<svg viewBox="0 0 60 60" style="opacity:' + glow + '">' +
        '<circle cx="30" cy="30" r="16" fill="#C9D0F8"/>' +
        '<circle cx="25" cy="25" r="3.4" fill="#9FA8DE" opacity="0.7"/>' +
        '<circle cx="35" cy="34" r="4.2" fill="#9FA8DE" opacity="0.6"/>' +
        '<circle cx="23" cy="35" r="2.1" fill="#9FA8DE" opacity="0.55"/>' +
      '</svg>';
    }
    if (kind === "mars") {
      return '<svg viewBox="0 0 60 60" style="opacity:' + glow + '">' +
        '<circle cx="30" cy="30" r="15" fill="#E89D8B"/>' +
        '<circle cx="24" cy="26" r="3" fill="#C66B58" opacity="0.55"/>' +
        '<circle cx="35" cy="34" r="3.8" fill="#C66B58" opacity="0.45"/>' +
      '</svg>';
    }
    if (kind === "mercury") {
      return '<svg viewBox="0 0 60 60" style="opacity:' + glow + '">' +
        '<circle cx="30" cy="30" r="12" fill="#D5D0EA"/>' +
        '<circle cx="27" cy="28" r="2.2" fill="#ABA3CE" opacity="0.65"/>' +
        '<circle cx="34" cy="33" r="1.8" fill="#ABA3CE" opacity="0.55"/>' +
      '</svg>';
    }
    if (kind === "jupiter") {
      return '<svg viewBox="0 0 60 60" style="opacity:' + glow + '">' +
        '<defs><clipPath id="jupClip"><circle cx="30" cy="30" r="19"/></clipPath></defs>' +
        '<circle cx="30" cy="30" r="19" fill="#DDB89E"/>' +
        '<g clip-path="url(#jupClip)">' +
          '<rect x="8" y="18" width="44" height="4.5" fill="#BE8C74" opacity="0.75"/>' +
          '<rect x="8" y="27" width="44" height="5" fill="#F2DEC9" opacity="0.8"/>' +
          '<rect x="8" y="36" width="44" height="4" fill="#B8826E" opacity="0.7"/>' +
          '<ellipse cx="36" cy="34" rx="4" ry="2.4" fill="#C86D4B" opacity="0.85"/>' +
        '</g>' +
      '</svg>';
    }
    if (kind === "venus") {
      return '<svg viewBox="0 0 60 60" style="opacity:' + glow + '">' +
        '<circle cx="30" cy="30" r="15" fill="#F2D99D"/>' +
        '<path d="M18 26 Q30 22 42 27" stroke="#DFB970" stroke-width="2.5" fill="none" opacity="0.65"/>' +
        '<path d="M19 35 Q30 39 41 34" stroke="#DFB970" stroke-width="2.2" fill="none" opacity="0.55"/>' +
      '</svg>';
    }
    if (kind === "saturn") {
      return '<svg viewBox="0 0 68 60" style="opacity:' + glow + '">' +
        '<ellipse cx="34" cy="31" rx="26" ry="7.5" fill="none" stroke="#E4D6B6" stroke-width="3.5" transform="rotate(-16 34 31)" opacity="0.85"/>' +
        '<circle cx="34" cy="30" r="12.5" fill="#DEC89A"/>' +
        '<path d="M11 36 Q34 42 56 26" fill="none" stroke="#F6EBCE" stroke-width="2.6" opacity="0.9"/>' +
      '</svg>';
    }
    // Sun
    return '<svg viewBox="0 0 64 64" style="opacity:' + glow + '">' +
      '<circle cx="32" cy="32" r="13.5" fill="#FFE37A"/>' +
      '<g stroke="#FFE37A" stroke-width="2.5" stroke-linecap="round">' +
        '<line x1="32" y1="8" x2="32" y2="14"/>' +
        '<line x1="32" y1="50" x2="32" y2="56"/>' +
        '<line x1="8" y1="32" x2="14" y2="32"/>' +
        '<line x1="50" y1="32" x2="56" y2="32"/>' +
        '<line x1="15" y1="15" x2="19.5" y2="19.5"/>' +
        '<line x1="44.5" y1="44.5" x2="49" y2="49"/>' +
        '<line x1="49" y1="15" x2="44.5" y2="19.5"/>' +
        '<line x1="19.5" y1="44.5" x2="15" y2="49"/>' +
      '</g>' +
    '</svg>';
  }

  let selectedAstroDay = null;

  function computeDayIllumination(dateIso, data) {
    const extras = (data && data.extras) || [];
    let habits = 0;
    let water = 0;
    let sleep = 0;
    let med = false;

    extras.forEach((it) => {
      if (String(it.date || "").trim() !== dateIso) return;
      if (it.category === "Hábito" && it.value === "✓") habits++;
      if (it.category === "Agua") {
        const v = parseFloat(String(it.value).replace(",", "."));
        if (!isNaN(v)) water = Math.max(water, v);
      }
      if (it.category === "Sueño") {
        const raw = String(it.value || "").trim();
        if (!/^\d{4}-\d{2}-\d{2}|GMT|UTC/i.test(raw)) {
          const v = parseFloat(raw.replace(",", "."));
          if (!isNaN(v) && v >= 2 && v <= 16) sleep = v;
        }
      }
      if (it.category === "Meditación" && it.value && it.value !== "—") med = true;
    });

    // If it's today, prefer live optimistic sleep state
    if (dateIso === todayKey() && sleepDirty && todaySleep > 0) {
      sleep = todaySleep;
    }

    let score = 0;
    score += Math.min(45, habits * 9); // up to 5 habits = 45%
    if (water >= 2.0) score += 20;
    else if (water >= 1.0) score += 12;
    else if (water > 0) score += 6;
    if (sleep >= 7.5) score += 20;
    else if (sleep >= 6.5) score += 12;
    else if (sleep > 0) score += 6;
    if (med) score += 15;

    const pct = Math.min(100, Math.round(score));
    const tags = [];
    if (habits > 0) tags.push(habits + " hábitos");
    if (water > 0) tags.push(water.toFixed(2).replace(/\.00$/, "").replace(".", ",") + " L agua");
    if (sleep > 0) tags.push(String(sleep).replace(".", ",") + " h sueño");
    if (med) tags.push("meditación");

    return { pct, tags };
  }

  function renderAstroAndMoon(data) {
    const moon = getMoonInfo(new Date());
    const briefDate = document.getElementById("brief-date");
    if (briefDate && B().formattedSpanishDate) {
      briefDate.innerHTML = esc(B().formattedSpanishDate()) + " · " + ico(moon.icon, 13) + " " + esc(moon.name.toUpperCase()) + " (" + moon.illum + "%)";
    }

    const moonLine = document.getElementById("astro-moon-line");
    if (moonLine) {
      const fullTxt = moon.daysToFull === 0
        ? "¡Hoy es Luna llena!"
        : "Luna llena en " + moon.daysToFull + (moon.daysToFull === 1 ? " día" : " días");
      moonLine.innerHTML = ico(moon.icon, 15) + " " + esc(moon.name) + " · " + moon.illum + "% iluminada · " + esc(fullTxt);
    }

    const strip = document.getElementById("astro-strip");
    if (!strip) return;

    const now = new Date();
    const tk = todayKey();
    const mon = mondayOf(now);
    let weekSum = 0;
    let passedDays = 0;

    strip.innerHTML = "";
    ASTRO_DAYS.forEach((ad) => {
      const dt = addDays(mon, ad.dow);
      const iso = isoOfDate(dt);
      const isToday = iso === tk;
      const isFuture = iso > tk;
      const info = computeDayIllumination(iso, data);
      if (!isFuture) {
        weekSum += info.pct;
        passedDays++;
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "astro-day" + (isToday ? " today" : "") + (selectedAstroDay === iso ? " selected" : "") + (info.pct >= 65 ? " lit" : "");
      btn.setAttribute("role", "listitem");
      btn.innerHTML =
        '<div class="astro-orb-box">' + buildAstroSVG(ad.kind, isFuture ? 18 : info.pct) + '</div>' +
        '<div class="astro-num">' + dt.getDate() + '</div>' +
        '<div class="astro-dow">' + ad.short + '</div>' +
        '<div class="astro-bar"><span style="width:' + (isFuture ? 0 : info.pct) + '%"></span></div>';

      btn.onclick = () => {
        selectedAstroDay = selectedAstroDay === iso ? null : iso;
        renderAstroAndMoon(data);
      };
      strip.appendChild(btn);
    });

    const avgWeek = passedDays ? Math.round(weekSum / passedDays) : 0;
    const badge = document.getElementById("astro-week-pct");
    if (badge) badge.innerHTML = avgWeek > 0 ? ico("spark", 13) + " " + avgWeek + "% luz semanal" : "Semana lista";

    const detEl = document.getElementById("astro-detail");
    if (detEl) {
      if (selectedAstroDay) {
        const dt = parseISO(selectedAstroDay);
        const dow = dt ? (dt.getDay() === 0 ? 6 : dt.getDay() - 1) : 0;
        const ad = ASTRO_DAYS[dow];
        const info = computeDayIllumination(selectedAstroDay, data);
        detEl.classList.remove("hidden");
        detEl.innerHTML =
          '<strong>' + ad.short + ' ' + (dt ? dt.getDate() : "") + ' · ' + ad.astro + ' (' + info.pct + '%)</strong> — ' +
          (info.tags.length ? esc(info.tags.join(" · ")) : "Sin hábitos marcados este día aún.");
      } else {
        detEl.classList.add("hidden");
      }
    }
  }

  // =========================================================================
  // 2. INTERACTIVE SLEEP RING & SLIDER (Overview Fuel Card)
  // =========================================================================
  const SLEEP_GOAL = 8.0;
  let todaySleep = 0;
  let sleepDirty = false;
  let sleepSaveTimer = null;

  function syncSleepFromData(data) {
    if (sleepDirty) return;
    const tk = todayKey();
    todaySleep = 0;
    ((data && data.extras) || []).forEach((it) => {
      if (String(it.date || "").trim() === tk && it.category === "Sueño") {
        const raw = String(it.value || "").trim();
        if (/^\d{4}-\d{2}-\d{2}|GMT|UTC/i.test(raw)) return;
        const v = parseFloat(raw.replace(",", "."));
        if (!isNaN(v) && v >= 2 && v <= 16) todaySleep = v;
      }
    });
  }

  function renderSleepWidget() {
    const ringEl = document.getElementById("sleep-ring");
    const deltaEl = document.getElementById("sleep-delta");
    const slider = document.getElementById("sleep-slider");
    if (!ringEl || !slider) return;

    const val = todaySleep > 0 ? todaySleep : 0;
    slider.value = val > 0 ? val : SLEEP_GOAL;
    const pct = val > 0 ? Math.min(100, Math.round((val / SLEEP_GOAL) * 100)) : 0;
    const lbl = val > 0 ? String(val).replace(".", ",") + "h" : "—";

    const primaryCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#372B5A";
    if (B().buildRingSVG) {
      ringEl.innerHTML = B().buildRingSVG(pct, 58, 6, "rgba(55,43,90,0.12)", primaryCol, null, lbl);
    }

    if (deltaEl) {
      if (val <= 0) {
        deltaEl.textContent = "Desliza para anotar · meta 8 h";
        deltaEl.className = "sleep-delta";
      } else {
        const diff = +(val - SLEEP_GOAL).toFixed(1);
        if (diff >= 0) {
          deltaEl.textContent = diff === 0 ? "✓ En tu meta (8 h)" : "✓ +" + String(diff).replace(".", ",") + " h sobre meta";
          deltaEl.className = "sleep-delta ok";
        } else {
          deltaEl.textContent = String(diff).replace(".", ",") + " h respecto a 8 h";
          deltaEl.className = "sleep-delta warn";
        }
      }
    }
  }

  function updateSleep(newVal) {
    todaySleep = Math.max(4, Math.min(11, Math.round(newVal * 2) / 2));
    sleepDirty = true;
    renderSleepWidget();
    renderAstroAndMoon(B().getAppData());

    clearTimeout(sleepSaveTimer);
    sleepSaveTimer = setTimeout(async () => {
      B().setSync("saving", "Guardando sueño...");
      try {
        const updated = await B().apiPost({
          action: "saveExtra",
          date: todayKey(),
          category: "Sueño",
          detail: "Horas",
          value: todaySleep.toFixed(1).replace(".", ",") + " h"
        });
        sleepDirty = false;
        B().setSync("", "Sincronizado con Drive");
        B().showToast("Sueño guardado (" + String(todaySleep).replace(".", ",") + " h)");
        B().setAppData(updated);
      } catch (err) {
        sleepDirty = false;
        B().setSync("error", err.message);
      }
    }, 650);
  }

  // =========================================================================
  // 3. INTERACTIVE FEELINGS WHEEL + SOMATIC BODY MAP + PATTERNS (Tab Diary)
  // =========================================================================
  const EMO_CORES = [
    {
      id: "feliz", name: "Feliz", icon: "sun", color: "#D99B00", midColor: "#EFC04A", soft: "#F8DF9B", ink2: "#1F1A0A",
      subs: [
        { n: "Juguetona", o: ["Emocionada", "Pícara"] },
        { n: "Contenta", o: ["Libre", "Alegre"] },
        { n: "Interesada", o: ["Curiosa", "Inquisitiva"] },
        { n: "Orgullosa", o: ["Capaz", "Segura"] },
        { n: "Aceptada", o: ["Respetada", "Valorada"] },
        { n: "Poderosa", o: ["Valiente", "Creativa"] },
        { n: "En paz", o: ["Cariñosa", "Agradecida"] },
        { n: "Confiada", o: ["Sensible", "Cercana"] },
        { n: "Optimista", o: ["Esperanzada", "Inspirada"] }
      ]
    },
    {
      id: "sorpresa", name: "Sorpresa", icon: "spark", color: "#0E94A8", midColor: "#4CC2D4", soft: "#B4E8F0", ink2: "#0B2429",
      subs: [
        { n: "Sobresaltada", o: ["Impactada", "Desconcertada"] },
        { n: "Confundida", o: ["Desilusionada", "Perpleja"] },
        { n: "Asombrada", o: ["Atónita", "Maravillada"] },
        { n: "Entusiasmada", o: ["Impaciente", "Enérgica"] }
      ]
    },
    {
      id: "malestar", name: "Malestar", icon: "mist", color: "#52657A", midColor: "#879CB0", soft: "#CBD6E2", ink2: "#141D26",
      subs: [
        { n: "Aburrida", o: ["Indiferente", "Apática"] },
        { n: "Ocupada", o: ["Presionada", "Apresurada"] },
        { n: "Estresada", o: ["Abrumada", "Desbordada"] },
        { n: "Cansada", o: ["Con sueño", "Desenfocada"] }
      ]
    },
    {
      id: "miedo", name: "Miedo", icon: "wave", color: "#7048C6", midColor: "#A080E6", soft: "#D8CAFA", ink2: "#1B1233",
      subs: [
        { n: "Asustada", o: ["Indefensa", "Aterrada"] },
        { n: "Ansiosa", o: ["Agobiada", "Preocupada"] },
        { n: "Insegura", o: ["Insuficiente", "Pequeña"] },
        { n: "Débil", o: ["Sin valor", "Insignificante"] },
        { n: "Rechazada", o: ["Excluida", "Apartada"] },
        { n: "Amenazada", o: ["Nerviosa", "Expuesta"] }
      ]
    },
    {
      id: "ira", name: "Ira", icon: "flame", color: "#C9434F", midColor: "#E57A84", soft: "#F7C2C7", ink2: "#2C0E12",
      subs: [
        { n: "Defraudada", o: ["Traicionada", "Resentida"] },
        { n: "Humillada", o: ["Irrespetada", "Ridiculizada"] },
        { n: "Amargada", o: ["Indignada", "Vulnerada"] },
        { n: "Furiosa", o: ["Rabiosa", "Celosa"] },
        { n: "A la defensiva", o: ["Provocada", "Hostil"] },
        { n: "Frustrada", o: ["Exasperada", "Molesta"] },
        { n: "Distante", o: ["Retraída", "Fría"] },
        { n: "Crítica", o: ["Escéptica", "Desdeñosa"] }
      ]
    },
    {
      id: "asco", name: "Asco", icon: "leaf", color: "#3D8B62", midColor: "#73BA94", soft: "#BEE3CF", ink2: "#0D2418",
      subs: [
        { n: "Desaprobada", o: ["Juzgada", "Avergonzada"] },
        { n: "Decepcionada", o: ["Espantada", "Chocada"] },
        { n: "Aversión", o: ["Con náuseas", "Saturada"] },
        { n: "Repelida", o: ["Dudosa", "Disgustada"] }
      ]
    },
    {
      id: "tristeza", name: "Tristeza", icon: "drop", color: "#2F66C7", midColor: "#6998E8", soft: "#BED6FA", ink2: "#0D1C36",
      subs: [
        { n: "Sola", o: ["Aislada", "Abandonada"] },
        { n: "Vulnerable", o: ["Frágil", "Sin apoyo"] },
        { n: "Desesperada", o: ["Sin salida", "Impotente"] },
        { n: "Culpable", o: ["Arrepentida", "Apenada"] },
        { n: "Deprimida", o: ["Vacía", "Sin ganas"] },
        { n: "Herida", o: ["Dolida", "Desengañada"] }
      ]
    }
  ];

  const BODY_ZONES = [
    "Cabeza", "Mandíbula", "Garganta", "Pecho", "Estómago",
    "Hombros y espalda", "Brazos y manos", "Piernas", "Todo el cuerpo", "No lo noto"
  ];

  let emoCoreId = "feliz";
  let emoMidIdx = 6;
  let emoOutIdx = 1;
  let emoMidWord = "En paz";
  let emoSubWord = "Agradecida";
  let emoZoomCoreId = null;
  let emoIntensity = 5;
  let emoBodySelected = [];
  let emoNeedManage = false;

  function polarToXY(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function donutSlicePath(cx, cy, rIn, rOut, a0, a1) {
    const p1 = polarToXY(cx, cy, rOut, a0);
    const p2 = polarToXY(cx, cy, rOut, a1);
    const p3 = polarToXY(cx, cy, rIn, a1);
    const p4 = polarToXY(cx, cy, rIn, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return [
      "M", p1.x.toFixed(1), p1.y.toFixed(1),
      "A", rOut, rOut, 0, large, 1, p2.x.toFixed(1), p2.y.toFixed(1),
      "L", p3.x.toFixed(1), p3.y.toFixed(1),
      "A", rIn, rIn, 0, large, 0, p4.x.toFixed(1), p4.y.toFixed(1),
      "Z"
    ].join(" ");
  }

  function emoRadialText(cx, cy, r, deg, txt, fill, size, bold) {
    const pos = polarToXY(cx, cy, r, deg);
    let rot = deg - 90;
    if (deg > 180) rot += 180;
    return '<text x="' + pos.x.toFixed(1) + '" y="' + (pos.y + size * 0.34).toFixed(1) + '" ' +
      'text-anchor="middle" transform="rotate(' + rot.toFixed(1) + ' ' + pos.x.toFixed(1) + ' ' + pos.y.toFixed(1) + ')" ' +
      'fill="' + fill + '" font-size="' + size + '" font-weight="' + (bold ? 800 : 600) + '" pointer-events="none">' + esc(txt) + '</text>';
  }

  function syncEmoWords() {
    const core = EMO_CORES.find((c) => c.id === emoCoreId) || EMO_CORES[0];
    const mid = core.subs[emoMidIdx] || core.subs[0];
    const out = mid.o[emoOutIdx] || mid.o[0];
    emoMidWord = mid.n;
    emoSubWord = out;
    return { core, mid, out };
  }

  function renderFeelingsWheel() {
    const stage = document.getElementById("emo-wheel-svg");
    if (!stage) return;

    const { core: activeCore } = syncEmoWords();
    const cx = 450, cy = 450;
    const isZoom = Boolean(emoZoomCoreId);
    const families = isZoom ? EMO_CORES.filter((c) => c.id === emoZoomCoreId) : EMO_CORES;
    const totalOut = families.reduce((acc, f) => acc + f.subs.reduce((s, m) => s + m.o.length, 0), 0);

    const r0 = isZoom ? 74 : 68;
    const r1 = isZoom ? 168 : 178;
    const r2 = isZoom ? 300 : 308;
    const r3 = 442;
    const gap = isZoom ? 1.1 : 0.45;
    const f1 = isZoom ? 18 : 14.5;
    const f2 = isZoom ? 14.5 : 11.5;
    const f3 = isZoom ? 14 : 11;

    let cursor = 0;
    let svg = '<svg viewBox="0 0 900 900" class="emo-svg" style="max-width:520px;width:100%;height:auto;">';

    families.forEach((fam) => {
      const famOutCount = fam.subs.reduce((s, m) => s + m.o.length, 0);
      const famSpan = (famOutCount / totalOut) * 360;
      const fa0 = cursor;
      const fa1 = cursor + famSpan;
      const fMid = (fa0 + fa1) / 2;
      const isFamSel = fam.id === emoCoreId;

      if (isZoom) {
        svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="' + fam.color + '" stroke="#FFFDF9" stroke-width="2" class="ew-slice" data-lvl="1" data-core="' + fam.id + '"/>';
        svg += '<text x="' + cx + '" y="' + (cy - 102) + '" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="800" pointer-events="none">' + esc(fam.name) + '</text>';
      } else {
        svg += '<path class="ew-slice ew-core" data-lvl="1" data-core="' + fam.id + '" d="' + donutSlicePath(cx, cy, r0, r1, fa0 + 0.5, fa1 - 0.5) + '" fill="' + fam.color + '" stroke="#FFFDF9" stroke-width="2"/>';
        svg += emoRadialText(cx, cy, (r0 + r1) / 2, fMid, fam.name, "#FFFFFF", f1, true);
      }

      let mCursor = fa0;
      fam.subs.forEach((sub, mi) => {
        const mSpan = (sub.o.length / famOutCount) * famSpan;
        const ma0 = mCursor;
        const ma1 = mCursor + mSpan;
        const mMid = (ma0 + ma1) / 2;
        const isMidSel = isFamSel && mi === emoMidIdx;

        svg += '<path class="ew-slice" data-lvl="2" data-core="' + fam.id + '" data-mid="' + mi + '" d="' + donutSlicePath(cx, cy, r1 + 2, r2, ma0 + gap, ma1 - gap) + '" fill="' + (isMidSel ? fam.color : fam.midColor) + '" stroke="#FFFDF9" stroke-width="' + (isMidSel ? "2.4" : "1.4") + '"/>';
        svg += emoRadialText(cx, cy, (r1 + r2) / 2, mMid, sub.n, isMidSel ? "#FFFFFF" : fam.ink2, f2, false);

        const oSpan = mSpan / sub.o.length;
        sub.o.forEach((outW, oi) => {
          const oa0 = ma0 + oi * oSpan;
          const oa1 = oa0 + oSpan;
          const oMid = (oa0 + oa1) / 2;
          const isOutSel = isMidSel && oi === emoOutIdx;

          svg += '<path class="ew-slice" data-lvl="3" data-core="' + fam.id + '" data-mid="' + mi + '" data-out="' + oi + '" d="' + donutSlicePath(cx, cy, r2 + 2, r3, oa0 + gap * 0.7, oa1 - gap * 0.7) + '" fill="' + (isOutSel ? fam.color : fam.soft) + '" stroke="#FFFDF9" stroke-width="' + (isOutSel ? "2.5" : "1.1") + '"/>';
          svg += emoRadialText(cx, cy, (r2 + r3) / 2, oMid, outW, isOutSel ? "#FFFFFF" : fam.ink2, f3, false);
        });

        mCursor = ma1;
      });
      cursor = fa1;
    });

    svg += '<g id="emo-center-toggle" style="cursor:pointer;">';
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r0 - 2) + '" fill="#FFFDF9" stroke="' + activeCore.color + '" stroke-width="4"/>';
    if (isZoom) {
      svg += '<g transform="translate(' + (cx - 12) + ',' + (cy - 26) + ')" fill="none" stroke="' + activeCore.color + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ((window.CEL_ICONS && window.CEL_ICONS[activeCore.icon]) || '') + '</g>';
      svg += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" fill="#231D1A" font-size="13" font-weight="700">← Las 7</text>';
    } else {
      svg += '<g transform="translate(' + (cx - 12) + ',' + (cy - 26) + ')" fill="none" stroke="' + activeCore.color + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ((window.CEL_ICONS && window.CEL_ICONS[activeCore.icon]) || '') + '</g>';
      svg += '<text x="' + cx + '" y="' + (cy + 20) + '" text-anchor="middle" fill="#5E524B" font-size="12" font-weight="700">Acercar</text>';
    }
    svg += '</g></svg>';

    stage.innerHTML = svg;
    stage.querySelectorAll(".ew-slice").forEach((el) => {
      el.onclick = () => {
        const lvl = Number(el.dataset.lvl);
        emoCoreId = el.dataset.core;
        if (lvl === 1) {
          emoMidIdx = 0; emoOutIdx = 0;
          if (!emoZoomCoreId) emoZoomCoreId = emoCoreId;
        } else if (lvl === 2) {
          emoMidIdx = Number(el.dataset.mid); emoOutIdx = 0;
        } else {
          emoMidIdx = Number(el.dataset.mid); emoOutIdx = Number(el.dataset.out);
        }
        renderFeelingsWheel();
      };
    });

    const ct = document.getElementById("emo-center-toggle");
    if (ct) ct.onclick = () => { emoZoomCoreId = emoZoomCoreId ? null : emoCoreId; renderFeelingsWheel(); };

    // Update badge & side chips (3-level selector + zoom toggle)
    const badge = document.getElementById("emo-picked-badge");
    if (badge) badge.innerHTML = ico(activeCore.icon, 14) + " " + esc(activeCore.name) + " → " + esc(emoMidWord) + " → " + esc(emoSubWord);

    const coreLbl = document.getElementById("emo-core-label");
    if (coreLbl) coreLbl.textContent = "Rueda de 3 niveles · " + activeCore.name + " (toca el centro para acercar):";

    const chipsBox = document.getElementById("emo-sub-chips");
    if (chipsBox) {
      chipsBox.innerHTML = "";
      // Zoom toggle + 7 families
      const zBtn = document.createElement("button");
      zBtn.type = "button";
      zBtn.className = "emo-core-pill" + (emoZoomCoreId ? " active" : "");
      zBtn.style.setProperty("--ec", activeCore.color);
      zBtn.style.setProperty("--es", activeCore.soft);
      zBtn.innerHTML = emoZoomCoreId ? ico("globe", 14) + " Ver las 7 familias" : ico("search", 14) + " Acercar " + esc(activeCore.name);
      zBtn.onclick = () => { emoZoomCoreId = emoZoomCoreId ? null : emoCoreId; renderFeelingsWheel(); };
      chipsBox.appendChild(zBtn);

      EMO_CORES.forEach((c) => {
        const cb = document.createElement("button");
        cb.type = "button";
        cb.className = "emo-core-pill" + (c.id === emoCoreId ? " active" : "");
        cb.style.setProperty("--ec", c.color);
        cb.style.setProperty("--es", c.soft);
        cb.innerHTML = ico(c.icon, 14) + " " + esc(c.name);
        cb.onclick = () => {
          emoCoreId = c.id; emoMidIdx = 0; emoOutIdx = 0;
          if (emoZoomCoreId) emoZoomCoreId = c.id;
          renderFeelingsWheel();
        };
        chipsBox.appendChild(cb);
      });

      // Level 2 (Intermedias)
      const midRow = document.createElement("div");
      midRow.className = "emo-sub-row";
      activeCore.subs.forEach((s, mi) => {
        const sb = document.createElement("button");
        sb.type = "button";
        sb.className = "emo-sub-pill" + (mi === emoMidIdx ? " active" : "");
        sb.style.setProperty("--ec", activeCore.color);
        sb.textContent = s.n;
        sb.onclick = () => { emoMidIdx = mi; emoOutIdx = 0; renderFeelingsWheel(); };
        midRow.appendChild(sb);
      });
      chipsBox.appendChild(midRow);

      // Level 3 (Concretas del matiz seleccionado)
      const curMid = activeCore.subs[emoMidIdx] || activeCore.subs[0];
      const outRow = document.createElement("div");
      outRow.className = "emo-sub-row";
      curMid.o.forEach((w, oi) => {
        const ob = document.createElement("button");
        ob.type = "button";
        ob.className = "emo-sub-pill" + (oi === emoOutIdx ? " active" : "");
        ob.style.setProperty("--ec", activeCore.color);
        ob.textContent = "→ " + w;
        ob.onclick = () => { emoOutIdx = oi; renderFeelingsWheel(); };
        outRow.appendChild(ob);
      });
      chipsBox.appendChild(outRow);
    }

    // Body chips
    const bodyBox = document.getElementById("emo-body-chips");
    if (bodyBox) {
      bodyBox.innerHTML = "";
      BODY_ZONES.forEach((zone) => {
        const isSel = emoBodySelected.includes(zone);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "emo-body-chip" + (isSel ? " active" : "");
        btn.textContent = zone;
        btn.onclick = () => {
          if (zone === "No lo noto") {
            emoBodySelected = isSel ? [] : ["No lo noto"];
          } else {
            emoBodySelected = emoBodySelected.filter((z) => z !== "No lo noto");
            if (isSel) emoBodySelected = emoBodySelected.filter((z) => z !== zone);
            else emoBodySelected.push(zone);
          }
          renderFeelingsWheel();
        };
        bodyBox.appendChild(btn);
      });
    }

    updateIntensityLabel();
  }

  function updateIntensityLabel() {
    const lbl = document.getElementById("emo-int-val");
    if (!lbl) return;
    const desc = emoIntensity <= 3 ? "Suave" : emoIntensity <= 6 ? "Moderada" : emoIntensity <= 8 ? "Intensa" : "Muy intensa";
    lbl.textContent = emoIntensity + " / 10 · " + desc;
  }

  function getEmotionEntries(data) {
    const extras = (data && data.extras) || [];
    const list = [];
    extras.forEach((it) => {
      if (it.category !== "Emoción") return;
      const obj = safeParseJSON(it.value, null);
      if (!obj || !obj.sub) return;
      list.push(Object.assign({ date: it.date, time: it.detail }, obj));
    });
    return list.sort((a, b) => (String(b.date) + " " + String(b.time)).localeCompare(String(a.date) + " " + String(a.time)));
  }

  function renderEmotionPatternsAndHistory(data) {
    const entries = getEmotionEntries(data);
    const today = parseISO(todayKey()) || new Date();
    const recent28 = entries.filter((e) => {
      const dt = parseISO(e.date);
      if (!dt) return true;
      return (today - dt) / 86400000 <= 28;
    });

    const cntBadge = document.getElementById("emo-count-badge");
    if (cntBadge) cntBadge.textContent = recent28.length + (recent28.length === 1 ? " registro" : " registros");

    const patBody = document.getElementById("emo-patterns-body");
    if (patBody) {
      if (!recent28.length) {
        patBody.innerHTML = '<div class="empty-soft">Cuando registres tus primeras emociones con la rueda, verás aquí qué emociones y zonas del cuerpo se repiten en las últimas 4 semanas.</div>';
      } else {
        const emoCounts = {};
        const bodyCounts = {};
        let intSum = 0;
        recent28.forEach((e) => {
          const k = e.sub;
          emoCounts[k] = (emoCounts[k] || 0) + 1;
          intSum += Number(e.intensity) || 5;
          (e.body || []).forEach((z) => {
            if (z !== "No lo noto") bodyCounts[z] = (bodyCounts[z] || 0) + 1;
          });
        });

        const topEmos = Object.entries(emoCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const topBodies = Object.entries(bodyCounts).sort((a, b) => b[1] - a[1]).slice(0, 4);
        const avgInt = (intSum / recent28.length).toFixed(1).replace(".", ",");

        patBody.innerHTML =
          '<div class="pat-col">' +
            '<div class="pat-title">Emociones más frecuentes</div>' +
            '<div class="pat-pills">' + topEmos.map(([k, n]) => '<span class="pat-pill">' + esc(k) + ' <b>×' + n + '</b></span>').join("") + '</div>' +
          '</div>' +
          '<div class="pat-col">' +
            '<div class="pat-title">Dónde suele hablar tu cuerpo · Media ' + avgInt + '/10</div>' +
            '<div class="pat-pills">' + (topBodies.length
              ? topBodies.map(([z, n]) => '<span class="pat-pill soft">' + esc(z) + ' <b>×' + n + '</b></span>').join("")
              : '<span class="pat-pill soft">Sin zona física repetida aún</span>') + '</div>' +
          '</div>';
      }
    }

    const hist = document.getElementById("emo-history-list");
    if (hist) {
      if (!entries.length) {
        hist.innerHTML = "";
      } else {
        hist.innerHTML = entries.slice(0, 8).map((e) => {
          const core = EMO_CORES.find((c) => c.id === e.core) || EMO_CORES[0];
          const bodyTxt = (e.body && e.body.length) ? e.body.join(", ") : "";
          const rawTime = String(e.time || "");
          const cleanTime = rawTime.includes("1899") ? "" : rawTime;
          const emoLbl = e.mid ? (e.mid + " → " + e.sub) : e.sub;
          return '<div class="emo-hist-card" style="border-left:4px solid ' + core.color + ';">' +
            '<div class="eh-top">' +
              '<span class="eh-badge" style="background:' + core.soft + ';">' + ico(core.icon, 13) + ' ' + esc(emoLbl) + ' · ' + esc(e.intensity) + '/10</span>' +
              '<span class="eh-date">' + esc(e.date + (cleanTime ? " · " + cleanTime : "")) + '</span>' +
            '</div>' +
            (bodyTxt || e.sensation
              ? '<div class="eh-body">' + ico('wave', 13) + ' Cuerpo: <strong>' + esc(bodyTxt || "—") + '</strong>' + (e.sensation ? " · " + esc(e.sensation) : "") + '</div>'
              : "") +
            (e.why ? '<div class="eh-why">' + esc(e.why) + '</div>' : "") +
          '</div>';
        }).join("");
      }
    }
  }

  async function saveEmotionEntry() {
    const activeCore = EMO_CORES.find((c) => c.id === emoCoreId) || EMO_CORES[0];
    const sensation = (document.getElementById("emo-sensation").value || "").trim();
    const why = (document.getElementById("emo-why").value || "").trim();
    const mirror = document.getElementById("emo-mirror-weekly").checked;

    const now = new Date();
    const hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") + " h";
    const payloadObj = {
      core: activeCore.id,
      coreName: activeCore.name,
      emoji: activeCore.icon,
      mid: emoMidWord,
      sub: emoSubWord,
      intensity: emoIntensity,
      body: emoBodySelected.slice(),
      sensation,
      why,
      manage: emoNeedManage
    };

    const btn = document.getElementById("btn-save-emotion");
    btn.disabled = true;
    B().setSync("saving", "Guardando emoción en Drive...");
    try {
      let updated = await B().apiPost({
        action: "saveExtra",
        date: todayKey(),
        category: "Emoción",
        detail: hhmm,
        value: JSON.stringify(payloadObj)
      });

      if (mirror) {
        const parts = [activeCore.name + " → " + emoMidWord + " → " + emoSubWord + " (" + emoIntensity + "/10)"];
        if (emoBodySelected.length) parts.push("en " + emoBodySelected.join(", "));
        if (sensation) parts.push("[" + sensation + "]");
        if (why) parts.push("— " + why);
        const wkEl = document.getElementById("diary-week");
        const wkRaw = (wkEl && Number(wkEl.value)) || (B().getNextWeek ? Number(B().getNextWeek()) : 0);
        const wkNum = (wkRaw >= 1 && wkRaw <= 12) ? wkRaw : 2;
        updated = await B().apiPost({
          action: "saveDiary",
          weekNum: wkNum,
          mood: emoSubWord,
          text: parts.join(" ")
        });
      }

      document.getElementById("emo-sensation").value = "";
      document.getElementById("emo-why").value = "";
      emoBodySelected = [];
      B().setSync("", "Sincronizado con Drive");
      B().showToast("Registro emocional guardado en Drive");
      B().setAppData(updated);
    } catch (err) {
      B().setSync("error", err.message);
      B().showToast(err.message);
    } finally {
      btn.disabled = false;
    }
  }

  // =========================================================================
  // 4. WEEKLY PLANNER + SIN FECHA / BRAIN-DUMP INBOX (Tab Vida -> Plan)
  // =========================================================================
  const PLAN_TAGS = {
    personal: { icon: "leaf", color: "#5B693F", label: "Personal" },
    gym: { icon: "gym", color: "#372B5A", label: "Entreno" },
    musica: { icon: "music", color: "#C86D4B", label: "Música" },
    estudio: { icon: "recipes", color: "#34699A", label: "Estudio" },
    casa: { icon: "home", color: "#C89238", label: "Casa" }
  };

  let planState = { events: [], inbox: [] };
  let planDirty = false;
  let planSaveTimer = null;
  let planWeekOffset = 0;

  function syncPlanFromData(data) {
    if (planDirty) return;
    const row = findLatestExtra((data && data.extras) || [], "Plan", "Agenda");
    if (row && row.value) {
      const parsed = safeParseJSON(row.value, null);
      if (parsed && typeof parsed === "object") {
        planState = {
          events: Array.isArray(parsed.events) ? parsed.events : [],
          inbox: Array.isArray(parsed.inbox) ? parsed.inbox : []
        };
        return;
      }
    }
    planState = { events: [], inbox: [] };
  }

  function scheduleSavePlan(toastMsg) {
    planDirty = true;
    clearTimeout(planSaveTimer);
    planSaveTimer = setTimeout(async () => {
      B().setSync("saving", "Guardando tu agenda en Drive...");
      try {
        const updated = await B().apiPost({
          action: "saveExtra",
          date: "config",
          category: "Plan",
          detail: "Agenda",
          value: JSON.stringify(planState)
        });
        planDirty = false;
        B().setSync("", "Sincronizado con Drive");
        if (toastMsg) B().showToast(toastMsg);
        B().setAppData(updated);
      } catch (err) {
        planDirty = false;
        B().setSync("error", err.message);
      }
    }, 550);
  }

  function renderPlan() {
    const inboxPending = planState.inbox.filter((x) => !x.done);
    const cntTop = document.getElementById("inbox-count");
    if (cntTop) cntTop.textContent = String(inboxPending.length);

    const sfCnt = document.getElementById("sin-fecha-cnt");
    if (sfCnt) sfCnt.textContent = inboxPending.length + (inboxPending.length === 1 ? " nota" : " notas");

    const sfList = document.getElementById("sin-fecha-list");
    if (sfList) {
      if (!planState.inbox.length) {
        sfList.innerHTML = '<div class="empty-soft">Tu cabeza está despejada. Todo lo que escribas en «Suelta aquí lo que tengas en la cabeza» aparecerá aquí.</div>';
      } else {
        sfList.innerHTML = "";
        planState.inbox.forEach((item) => {
          const row = document.createElement("div");
          row.className = "sf-item" + (item.done ? " done" : "");
          row.innerHTML =
            '<button type="button" class="cal-chk" aria-label="Marcar">' + (item.done ? "✓" : "") + '</button>' +
            '<div class="sf-txt">' + esc(item.text) + '</div>' +
            '<button type="button" class="cal-del" aria-label="Borrar">×</button>';

          row.querySelector(".cal-chk").onclick = () => {
            item.done = !item.done;
            renderPlan();
            scheduleSavePlan("");
          };
          row.querySelector(".cal-del").onclick = () => {
            planState.inbox = planState.inbox.filter((x) => x.id !== item.id);
            renderPlan();
            scheduleSavePlan("");
          };
          sfList.appendChild(row);
        });
      }
    }
  }

  // =========================================================================
  // 5. WHEEL OF LIFE (10-AREA RADAR SVG) + WEEKLY REFLECTION
  // =========================================================================
  const WHEEL_AREAS = [
    { key: "cuerpo", label: "Cuerpo", icon: "gym" },
    { key: "mente", label: "Mente", icon: "meditate" },
    { key: "estudio", label: "Estudio", icon: "recipes" },
    { key: "arte", label: "Música / Arte", icon: "music" },
    { key: "trabajo", label: "Trabajo", icon: "briefcase" },
    { key: "casa", label: "Casa", icon: "home" },
    { key: "amor", label: "Pareja", icon: "diary" },
    { key: "familia", label: "Familia", icon: "users" },
    { key: "ocio", label: "Ocio y calma", icon: "leaf" },
    { key: "crecimiento", label: "Crecimiento", icon: "spark" }
  ];

  let wheelMonth = todayKey().slice(0, 7);
  let wheelScores = {};
  let wheelLoadedMonth = "";

  function defaultWheelScores() {
    const obj = {};
    WHEEL_AREAS.forEach((a) => { obj[a.key] = 7; });
    return obj;
  }

  function getSavedWheelMonths(data) {
    const map = {};
    ((data && data.extras) || []).forEach((it) => {
      if (it.category === "RuedaVida" && it.detail) {
        const parsed = safeParseJSON(it.value, null);
        if (parsed) map[it.detail] = parsed;
      }
    });
    return map;
  }

  function syncWheelFromData(data) {
    const saved = getSavedWheelMonths(data);
    if (wheelLoadedMonth !== wheelMonth) {
      wheelScores = Object.assign(defaultWheelScores(), saved[wheelMonth] || {});
      wheelLoadedMonth = wheelMonth;
    } else if (saved[wheelMonth] && !wheelDirty) {
      wheelScores = Object.assign(defaultWheelScores(), saved[wheelMonth]);
    }
  }

  let wheelDirty = false;

  function renderWheelRadarSVG() {
    const box = document.getElementById("wheel-radar-svg");
    if (!box) return;

    const size = 340;
    const cx = size / 2, cy = size / 2;
    const maxR = 112;
    const n = WHEEL_AREAS.length;
    const primaryCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#372B5A";
    const accentCol = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#C86D4B";

    let svg = '<svg viewBox="0 0 ' + size + ' ' + size + '" class="wheel-svg">';

    // Concentric rings
    [2, 4, 6, 8, 10].forEach((lvl) => {
      const r = (lvl / 10) * maxR;
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '" fill="none" stroke="rgba(110,103,116,0.18)" stroke-dasharray="' + (lvl === 10 ? "" : "3,3") + '"/>';
    });

    // Axes & labels
    const pts = [];
    WHEEL_AREAS.forEach((a, i) => {
      const ang = (i * 360) / n;
      const edge = polarToXY(cx, cy, maxR, ang);
      const lblP = polarToXY(cx, cy, maxR + 28, ang);
      const val = Number(wheelScores[a.key] != null ? wheelScores[a.key] : 7);
      const vp = polarToXY(cx, cy, (val / 10) * maxR, ang);
      pts.push({ x: vp.x, y: vp.y, val, a });

      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + edge.x.toFixed(1) + '" y2="' + edge.y.toFixed(1) + '" stroke="rgba(110,103,116,0.18)"/>';
      svg += '<text x="' + lblP.x.toFixed(1) + '" y="' + (lblP.y + 3).toFixed(1) + '" text-anchor="middle" class="wheel-axis-lbl">' + esc(a.label) + '</text>';
    });

    // Filled polygon
    const polyPts = pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
    svg += '<polygon points="' + polyPts + '" fill="' + primaryCol + '" fill-opacity="0.22" stroke="' + primaryCol + '" stroke-width="2.6" stroke-linejoin="round"/>';

    // Data nodes
    pts.forEach((p) => {
      const low = p.val <= 5;
      svg += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="' + (low ? accentCol : primaryCol) + '" stroke="#FFFDF9" stroke-width="2"/>';
    });

    svg += '</svg>';
    box.innerHTML = svg;
  }

  function renderWheel(data) {
    const sel = document.getElementById("wheel-month-select");
    const slBox = document.getElementById("wheel-sliders");
    const kpiBox = document.getElementById("wheel-kpis");
    if (!sel || !slBox) return;

    const saved = getSavedWheelMonths(data);
    const curM = todayKey().slice(0, 7);
    const months = Array.from(new Set([curM, wheelMonth, ...Object.keys(saved)])).sort().reverse();

    sel.innerHTML = months.map((m) => '<option value="' + m + '"' + (m === wheelMonth ? " selected" : "") + '>' + m + (saved[m] ? " ✓" : " (nuevo)") + '</option>').join("");

    // KPIs
    const arr = WHEEL_AREAS.map((a) => ({ a, v: Number(wheelScores[a.key] != null ? wheelScores[a.key] : 7) }));
    const avg = (arr.reduce((s, x) => s + x.v, 0) / arr.length).toFixed(1).replace(".", ",");
    const best = arr.slice().sort((x, y) => y.v - x.v)[0];
    const low = arr.slice().sort((x, y) => x.v - y.v)[0];

    if (kpiBox) {
      kpiBox.innerHTML =
        '<div class="wkpi"><span>Equilibrio medio</span><strong>' + avg + ' / 10</strong></div>' +
        '<div class="wkpi"><span>Tu pilar más fuerte</span><strong>' + ico(best.a.icon, 14) + ' ' + esc(best.a.label) + ' (' + best.v + ')</strong></div>' +
        '<div class="wkpi"><span>Área a mimar ahora</span><strong>' + ico(low.a.icon, 14) + ' ' + esc(low.a.label) + ' (' + low.v + ')</strong></div>';
    }

    renderWheelRadarSVG();

    slBox.innerHTML = "";
    WHEEL_AREAS.forEach((a) => {
      const v = Number(wheelScores[a.key] != null ? wheelScores[a.key] : 7);
      const row = document.createElement("div");
      row.className = "ws-row";
      row.innerHTML =
        '<div class="ws-lbl"><span>' + ico(a.icon, 14) + ' ' + esc(a.label) + '</span><strong class="ws-val">' + v + '</strong></div>' +
        '<input type="range" min="0" max="10" step="1" value="' + v + '" aria-label="' + esc(a.label) + '"/>';
      const inp = row.querySelector("input");
      const valEl = row.querySelector(".ws-val");
      inp.oninput = () => {
        wheelDirty = true;
        wheelScores[a.key] = Number(inp.value);
        valEl.textContent = inp.value;
        renderWheelRadarSVG();
        // refresh KPIs live
        const arr2 = WHEEL_AREAS.map((x) => ({ a: x, v: Number(wheelScores[x.key] != null ? wheelScores[x.key] : 7) }));
        const avg2 = (arr2.reduce((s, x) => s + x.v, 0) / arr2.length).toFixed(1).replace(".", ",");
        const best2 = arr2.slice().sort((x, y) => y.v - x.v)[0];
        const low2 = arr2.slice().sort((x, y) => x.v - y.v)[0];
        if (kpiBox) {
          kpiBox.innerHTML =
            '<div class="wkpi"><span>Equilibrio medio</span><strong>' + avg2 + ' / 10</strong></div>' +
            '<div class="wkpi"><span>Tu pilar más fuerte</span><strong>' + ico(best2.a.icon, 14) + ' ' + esc(best2.a.label) + ' (' + best2.v + ')</strong></div>' +
            '<div class="wkpi"><span>Área a mimar ahora</span><strong>' + ico(low2.a.icon, 14) + ' ' + esc(low2.a.label) + ' (' + low2.v + ')</strong></div>';
        }
      };
      slBox.appendChild(row);
    });
  }

  async function saveWheelMonth() {
    const btn = document.getElementById("btn-save-wheel");
    btn.disabled = true;
    B().setSync("saving", "Guardando Rueda de la Vida...");
    try {
      const updated = await B().apiPost({
        action: "saveExtra",
        date: todayKey(),
        category: "RuedaVida",
        detail: wheelMonth,
        value: JSON.stringify(wheelScores)
      });
      wheelDirty = false;
      B().setSync("", "Sincronizado con Drive");
      B().showToast("Rueda de la Vida (" + wheelMonth + ") guardada en Drive");
      B().setAppData(updated);
    } catch (err) {
      B().setSync("error", err.message);
    } finally {
      btn.disabled = false;
    }
  }

  // Weekly Reflection (synced in both Bulletin & Wheel)
  function renderWeeklyReflection(data) {
    const wk = B().getNextWeek ? B().getNextWeek() : 1;
    const key = "Sem-" + (wk < 10 ? "0" + wk : wk);
    const badge = document.getElementById("wheel-ref-wk");
    if (badge) badge.textContent = "Semana " + (wk < 10 ? "0" + wk : wk);

    const row = findLatestExtra((data && data.extras) || [], "Revisión", key);
    const obj = row ? safeParseJSON(row.value, { keep: "", adjust: "" }) : { keep: "", adjust: "" };

    ["wr-keep", "wr2-keep"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = obj.keep || "";
    });
    ["wr-adjust", "wr2-adjust"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = obj.adjust || "";
    });
  }

  async function saveWeeklyReflection(sourcePrefix) {
    const wk = B().getNextWeek ? B().getNextWeek() : 1;
    const key = "Sem-" + (wk < 10 ? "0" + wk : wk);
    const keep = (document.getElementById(sourcePrefix + "-keep").value || "").trim();
    const adjust = (document.getElementById(sourcePrefix + "-adjust").value || "").trim();
    if (!keep && !adjust) {
      B().showToast("Escribe algo en «Mantener» o «Ajustar»");
      return;
    }
    B().setSync("saving", "Guardando revisión semanal...");
    try {
      const updated = await B().apiPost({
        action: "saveExtra",
        date: todayKey(),
        category: "Revisión",
        detail: key,
        value: JSON.stringify({ keep, adjust })
      });
      B().setSync("", "Sincronizado con Drive");
      B().showToast("Revisión semanal guardada en Drive");
      B().setAppData(updated);
    } catch (err) {
      B().setSync("error", err.message);
    }
  }

  // =========================================================================
  // 6. CASA 3×3 PRIORITY × URGENCY MATRIX + BUDGET + WHATSAPP (Tab Vida -> Casa)
  // =========================================================================
  let casaItems = [];
  let casaDirty = false;
  let casaSaveTimer = null;

  function syncCasaFromData(data) {
    if (casaDirty) return;
    const row = findLatestExtra((data && data.extras) || [], "Casa", "Lista");
    if (row && row.value) {
      const parsed = safeParseJSON(row.value, []);
      if (Array.isArray(parsed)) {
        casaItems = parsed;
        return;
      }
    }
    casaItems = [];
  }

  function scheduleSaveCasa(toastMsg) {
    casaDirty = true;
    clearTimeout(casaSaveTimer);
    casaSaveTimer = setTimeout(async () => {
      B().setSync("saving", "Guardando lista de Casa...");
      try {
        const updated = await B().apiPost({
          action: "saveExtra",
          date: "config",
          category: "Casa",
          detail: "Lista",
          value: JSON.stringify(casaItems)
        });
        casaDirty = false;
        B().setSync("", "Sincronizado con Drive");
        if (toastMsg) B().showToast(toastMsg);
        B().setAppData(updated);
      } catch (err) {
        casaDirty = false;
        B().setSync("error", err.message);
      }
    }, 550);
  }

  function effectiveUrgency(item) {
    let u = Number(item.urg) || 1;
    if (item.due) {
      const dt = parseISO(item.due);
      const today = parseISO(todayKey());
      if (dt && today) {
        const diff = Math.round((dt - today) / 86400000);
        if (diff <= 7) u = 3;
      }
    }
    return Math.max(1, Math.min(3, u));
  }

  function renderCasa() {
    const grid = document.getElementById("casa-grid-3x3");
    if (!grid) return;

    const pending = casaItems
      .filter((x) => !x.done)
      .map((x) => {
        const effU = effectiveUrgency(x);
        const prio = Math.max(1, Math.min(3, Number(x.prio) || 2));
        // Higher score = higher priority & more urgent (top-right first)
        const score = prio * 10 + effU * 11 + (x.due ? 2 : 0);
        return { item: x, prio, effU, score };
      })
      .sort((a, b) => b.score - a.score);

    const doneList = casaItems.filter((x) => x.done);
    const totalBudget = pending.reduce((acc, p) => acc + (Number(p.item.budget) || 0), 0);

    const cBadge = document.getElementById("casa-count-badge");
    if (cBadge) cBadge.textContent = pending.length + (pending.length === 1 ? " pendiente" : " pendientes");

    const statPend = document.getElementById("casa-stat-pending");
    if (statPend) statPend.textContent = pending.length + (pending.length === 1 ? " cosa pendiente" : " cosas pendientes");

    const statBud = document.getElementById("casa-stat-budget");
    if (statBud) statBud.textContent = "Presupuesto previsto: " + totalBudget + " €";

    // Build 3x3 cells: rows prio 3, 2, 1; cols urg 1, 2, 3
    grid.innerHTML = "";
    for (let p = 3; p >= 1; p--) {
      for (let u = 1; u <= 3; u++) {
        const cell = document.createElement("div");
        const heat = p + u; // 2..6
        cell.className = "casa-cell" + (heat >= 5 ? " hot" : heat === 4 ? " warm" : "");
        const pins = [];
        pending.forEach((entry, idx) => {
          if (entry.prio === p && entry.effU === u) {
            pins.push('<span class="casa-pin" title="' + esc(entry.item.title) + '">' + (idx + 1) + '</span>');
          }
        });
        cell.innerHTML = pins.join("");
        grid.appendChild(cell);
      }
    }

    const firstEntries = [];
    const laterEntries = [];
    pending.forEach((entry, idx) => {
      entry.rank = idx + 1;
      if (entry.prio + entry.effU >= 5 || entry.effU === 3) firstEntries.push(entry);
      else laterEntries.push(entry);
    });

    const prioNames = { 3: "prioridad alta", 2: "prioridad media", 1: "prioridad baja" };
    const urgNames = { 3: "urgente", 2: "pronto", 1: "sin prisa" };

    function renderCasaRows(containerId, list, emptyMsg) {
      const box = document.getElementById(containerId);
      if (!box) return;
      if (!list.length) {
        box.innerHTML = '<div class="empty-soft">' + emptyMsg + '</div>';
        return;
      }
      box.innerHTML = "";
      list.forEach((entry) => {
        const it = entry.item;
        const metaParts = [prioNames[entry.prio], urgNames[entry.effU]];
        if (it.due) metaParts.push("antes del " + it.due);
        if (it.budget > 0) metaParts.push(it.budget + " €");

        const row = document.createElement("div");
        row.className = "casa-row";
        row.innerHTML =
          '<span class="casa-rank">' + entry.rank + '</span>' +
          '<button type="button" class="cal-chk" aria-label="Completar"></button>' +
          '<div class="casa-row-main">' +
            '<div class="casa-row-title">' + esc(it.title) + '</div>' +
            '<div class="casa-row-meta">' + esc(metaParts.join(" · ")) + '</div>' +
          '</div>' +
          '<button type="button" class="cal-del" aria-label="Eliminar">×</button>';

        row.querySelector(".cal-chk").onclick = () => {
          it.done = true;
          renderCasa();
          scheduleSaveCasa("✓ ¡Hecho en casa!");
        };
        row.querySelector(".cal-del").onclick = () => {
          casaItems = casaItems.filter((x) => x.id !== it.id);
          renderCasa();
          scheduleSaveCasa("Eliminado de Casa");
        };
        box.appendChild(row);
      });
    }

    renderCasaRows("casa-list-first", firstEntries, "Nada urgente de casa ahora mismo");
    renderCasaRows("casa-list-later", laterEntries, "Sin tareas secundarias en cola.");

    const doneCnt = document.getElementById("casa-done-cnt");
    if (doneCnt) doneCnt.textContent = String(doneList.length);
    const doneBox = document.getElementById("casa-list-done");
    if (doneBox) {
      if (!doneList.length) {
        doneBox.innerHTML = '<div class="empty-soft">Aún no hay tareas completadas.</div>';
      } else {
        doneBox.innerHTML = "";
        doneList.forEach((it) => {
          const row = document.createElement("div");
          row.className = "casa-row done";
          row.innerHTML =
            '<button type="button" class="cal-chk" aria-label="Reabrir">✓</button>' +
            '<div class="casa-row-main"><div class="casa-row-title">' + esc(it.title) + '</div></div>' +
            '<button type="button" class="cal-del" aria-label="Eliminar">×</button>';
          row.querySelector(".cal-chk").onclick = () => {
            it.done = false;
            renderCasa();
            scheduleSaveCasa("↩ Reabierta");
          };
          row.querySelector(".cal-del").onclick = () => {
            casaItems = casaItems.filter((x) => x.id !== it.id);
            renderCasa();
            scheduleSaveCasa("");
          };
          doneBox.appendChild(row);
        });
      }
    }
  }

  function copyCasaWhatsApp() {
    const pending = casaItems
      .filter((x) => !x.done)
      .map((x) => ({ item: x, prio: Number(x.prio) || 2, effU: effectiveUrgency(x) }))
      .sort((a, b) => (b.prio * 10 + b.effU * 11) - (a.prio * 10 + a.effU * 11));

    if (!pending.length) {
      B().showToast("No hay tareas pendientes de Casa para copiar");
      return;
    }

    const totalBudget = pending.reduce((s, p) => s + (Number(p.item.budget) || 0), 0);
    const first = pending.filter((p) => p.prio + p.effU >= 5 || p.effU === 3);
    const later = pending.filter((p) => !(p.prio + p.effU >= 5 || p.effU === 3));

    const lines = ["*Pendientes de Casa*"];
    if (first.length) {
      lines.push("", "*Primero:*");
      first.forEach((p, i) => {
        const extra = [p.item.budget > 0 ? p.item.budget + " €" : "", p.item.due ? "antes del " + p.item.due : ""].filter(Boolean).join(" · ");
        lines.push((i + 1) + ". " + p.item.title + (extra ? " (" + extra + ")" : ""));
      });
    }
    if (later.length) {
      lines.push("", "*Cuando haya hueco:*");
      later.forEach((p) => {
        const extra = p.item.budget > 0 ? " (" + p.item.budget + " €)" : "";
        lines.push("• " + p.item.title + extra);
      });
    }
    if (totalBudget > 0) lines.push("", "Presupuesto previsto: *" + totalBudget + " €*");

    const txt = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => B().showToast("Lista de Casa copiada para WhatsApp"));
    } else {
      window.prompt("Copia tu lista de Casa:", txt);
    }
  }

  // =========================================================================
  // UI BINDINGS & SUB-TAB SWITCHERS
  // =========================================================================
  function switchVidaSub(sub) {
    document.querySelectorAll("#vida-sub-bar .sub-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.vsub === sub);
    });
    ["plan", "wheel", "casa"].forEach((k) => {
      const el = document.getElementById("vsub-" + k);
      if (el) el.classList.toggle("hidden", k !== sub);
    });
    if (sub === "wheel") renderWheelRadarSVG();
  }

  function wireEvents() {
    // Sleep slider & +/-
    const sl = document.getElementById("sleep-slider");
    if (sl) sl.oninput = () => updateSleep(parseFloat(sl.value));
    const sDec = document.getElementById("sleep-dec");
    if (sDec) sDec.onclick = () => updateSleep((todaySleep || SLEEP_GOAL) - 0.5);
    const sInc = document.getElementById("sleep-inc");
    if (sInc) sInc.onclick = () => updateSleep((todaySleep || SLEEP_GOAL) + 0.5);

    // Quick Brain-Dump on Overview
    const bdForm = document.getElementById("brain-dump-form");
    if (bdForm) {
      bdForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById("brain-dump-input");
        const txt = (inp.value || "").trim();
        if (!txt) return;
        planState.inbox.unshift({ id: "in_" + Date.now(), text: txt, done: false });
        inp.value = "";
        renderPlan();
        scheduleSavePlan("Soltado en tu bandeja «Sin fecha»");
      };
    }
    const openInboxBtn = document.getElementById("btn-open-inbox");
    if (openInboxBtn) {
      openInboxBtn.onclick = () => {
        B().switchTab("vida");
        switchVidaSub("plan");
        setTimeout(() => {
          const el = document.getElementById("sin-fecha-list");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      };
    }

    // Diary mode switcher (Wheel vs Classic Quick Note)
    document.querySelectorAll("#diary-mode-bar .sub-pill").forEach((b) => {
      b.onclick = () => {
        const mode = b.dataset.dmode;
        document.querySelectorAll("#diary-mode-bar .sub-pill").forEach((x) => x.classList.toggle("active", x === b));
        document.getElementById("diary-wheel-wrap").classList.toggle("hidden", mode !== "wheel");
        document.getElementById("diary-quick-wrap").classList.toggle("hidden", mode !== "quick");
      };
    });

    // Feelings wheel intensity + manage toggles + save
    const intSlider = document.getElementById("emo-int-slider");
    if (intSlider) {
      intSlider.oninput = () => {
        emoIntensity = Number(intSlider.value);
        updateIntensityLabel();
      };
    }
    document.querySelectorAll(".emo-manage-btn").forEach((b) => {
      b.onclick = () => {
        emoNeedManage = b.dataset.manage === "yes";
        document.querySelectorAll(".emo-manage-btn").forEach((x) => x.classList.toggle("active", x === b));
        document.getElementById("emo-calm-banner").classList.toggle("hidden", !emoNeedManage);
      };
    });
    const emoGoMed = document.getElementById("btn-emo-go-meditate");
    if (emoGoMed) emoGoMed.onclick = () => B().openQuickCalm && B().openQuickCalm();
    const saveEmoBtn = document.getElementById("btn-save-emotion");
    if (saveEmoBtn) saveEmoBtn.onclick = saveEmotionEntry;

    // Vida sub-tabs
    document.querySelectorAll("#vida-sub-bar .sub-pill").forEach((b) => {
      b.onclick = () => switchVidaSub(b.dataset.vsub);
    });

    // Planner nav & forms
    const pPrev = document.getElementById("plan-prev");
    const pToday = document.getElementById("plan-today");
    const pNext = document.getElementById("plan-next");
    if (pPrev) pPrev.onclick = () => { planWeekOffset--; renderPlan(); };
    if (pToday) pToday.onclick = () => { planWeekOffset = 0; renderPlan(); };
    if (pNext) pNext.onclick = () => { planWeekOffset++; renderPlan(); };

    const planForm = document.getElementById("plan-add-form");
    if (planForm) {
      planForm.onsubmit = (e) => {
        e.preventDefault();
        const date = document.getElementById("plan-day-sel").value || todayKey();
        const time = document.getElementById("plan-time-in").value || "";
        const title = (document.getElementById("plan-title-in").value || "").trim();
        const tag = document.getElementById("plan-tag-sel").value || "personal";
        if (!title) return;
        planState.events.push({ id: "ev_" + Date.now(), date, time, title, tag, done: false });
        document.getElementById("plan-title-in").value = "";
        document.getElementById("plan-time-in").value = "";
        renderPlan();
        scheduleSavePlan("Añadido a tu semana");
      };
    }

    const inboxForm = document.getElementById("inbox-add-form");
    if (inboxForm) {
      inboxForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById("inbox-add-input");
        const txt = (inp.value || "").trim();
        if (!txt) return;
        planState.inbox.unshift({ id: "in_" + Date.now(), text: txt, done: false });
        inp.value = "";
        renderPlan();
        scheduleSavePlan("Guardado en Sin fecha");
      };
    }

    // Wheel of life events
    const wMonthSel = document.getElementById("wheel-month-select");
    if (wMonthSel) {
      wMonthSel.onchange = () => {
        wheelMonth = wMonthSel.value;
        wheelDirty = false;
        wheelLoadedMonth = "";
        syncWheelFromData(B().getAppData());
        renderWheel(B().getAppData());
      };
    }
    const saveWheelBtn = document.getElementById("btn-save-wheel");
    if (saveWheelBtn) saveWheelBtn.onclick = saveWheelMonth;

    const goWheelBul = document.getElementById("btn-go-wheel-from-bul");
    if (goWheelBul) {
      goWheelBul.onclick = () => {
        B().switchTab("vida");
        switchVidaSub("wheel");
      };
    }

    const refBtn1 = document.getElementById("btn-save-reflect");
    if (refBtn1) refBtn1.onclick = () => saveWeeklyReflection("wr");
    const refBtn2 = document.getElementById("btn-save-reflect-2");
    if (refBtn2) refBtn2.onclick = () => saveWeeklyReflection("wr2");

    // Casa form & WhatsApp
    const casaForm = document.getElementById("casa-add-form");
    if (casaForm) {
      casaForm.onsubmit = (e) => {
        e.preventDefault();
        const title = (document.getElementById("casa-title-in").value || "").trim();
        if (!title) return;
        const prio = Number(document.getElementById("casa-prio-in").value) || 2;
        const urg = Number(document.getElementById("casa-urg-in").value) || 2;
        const budget = Number(document.getElementById("casa-budget-in").value) || 0;
        const due = document.getElementById("casa-due-in").value || "";
        casaItems.unshift({ id: "casa_" + Date.now(), title, prio, urg, budget, due, done: false });
        document.getElementById("casa-title-in").value = "";
        document.getElementById("casa-budget-in").value = "";
        document.getElementById("casa-due-in").value = "";
        renderCasa();
        scheduleSaveCasa("Añadido a tu matriz de Casa");
      };
    }
    const casaWa = document.getElementById("btn-casa-whatsapp");
    if (casaWa) casaWa.onclick = copyCasaWhatsApp;

    // Zona de Pausa (SOS Calma · Surfear el Impulso)
    ["btn-top-pause", "sb-pause", "btn-brief-pause", "fab-pause"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = openPauseModal;
    });
    const closePause = document.getElementById("btn-close-pause");
    if (closePause) closePause.onclick = closePauseModal;
    const pBackdrop = document.getElementById("pause-modal");
    if (pBackdrop) {
      pBackdrop.onclick = (e) => { if (e.target === pBackdrop) closePauseModal(); };
    }
    document.querySelectorAll(".pause-trig").forEach((b) => {
      b.onclick = () => {
        pauseTrig = b.dataset.ptrig;
        document.querySelectorAll(".pause-trig").forEach((x) => x.classList.toggle("active", x === b));
        renderPauseGuide();
      };
    });
    document.querySelectorAll(".pause-out").forEach((b) => {
      b.onclick = () => {
        pauseOutcome = b.dataset.pout;
        document.querySelectorAll(".pause-out").forEach((x) => x.classList.toggle("active", x === b));
      };
    });
    const pbBtn = document.getElementById("btn-pb-toggle");
    if (pbBtn) pbBtn.onclick = togglePauseBreath;
    const pMed = document.getElementById("btn-pause-meditate");
    if (pMed) {
      pMed.onclick = () => {
        closePauseModal();
        if (B().openQuickCalm) B().openQuickCalm();
      };
    }
    const pSave = document.getElementById("btn-save-pause");
    if (pSave) pSave.onclick = savePauseEntry;
  }

  // =========================================================================
  // 7. ZONA DE PAUSA (SOS CALMA · SURFEAR EL IMPULSO · 90s)
  // =========================================================================
  const PAUSE_GUIDES = {
    antojo: {
      title: "Antojo o ganas de comer por impulso",
      check: "Chequeo HALT + biología: ¿es hambre física real, cansancio por haber dormido poco, estrés o fase lútea de tu ciclo?",
      q2: "¿Cómo me sentiré dentro de 20 minutos si paro ahora o si elijo una opción que me siente bien?",
      alts: [
        "Bebe un vaso grande de agua o una infusión caliente y espera 10 minutos mientras baja el pico.",
        "Si hay hambre real, elige un plan B saciante y rico (yogur/skyr, fruta con cottage, hummus o un puñado de frutos secos).",
        "Cambia de habitación o sal 5 minutos de la cocina: la ola del impulso suele desinflarse sola."
      ]
    },
    tabaco: {
      title: "Ganas de fumar por ansiedad",
      check: "Muchas veces no buscas nicotina, sino el ritual de 3 minutos: parar lo que estás haciendo y exhalar profundo.",
      q2: "¿Qué tensión estoy intentando descargar ahora mismo que podría soltar sin humo?",
      alts: [
        "Conserva el ritual sin humo: sal 3 minutos a la ventana o balcón y haz 5 suspiros fisiológicos largos.",
        "Toma agua muy fría o una infusión aromática para cambiar la sensación en la boca y relajar la garganta.",
        "Mueve el cuerpo 2 minutos: estira cuello y hombros o da una vuelta rápida para descargar la adrenalina."
      ]
    },
    pareja: {
      title: "Tensión o discusión de pareja",
      check: "Regla de los 20 minutos (Gottman): cuando sube el pulso, el cerebro entra en modo defensa y no puede escuchar bien.",
      q2: "¿Qué siento de verdad debajo del enfado (miedo, cansancio, necesidad de cuidado) y qué quiero pedir con calma?",
      alts: [
        "Pide una pausa con cariño: «Te quiero escuchar bien, dame 20 minutos para bajar pulsaciones y lo hablamos».",
        "Anota aquí abajo en una frase lo que necesitas (sin reproches) para aclararte antes de volver a hablar.",
        "Refresca muñecas o cara con agua fría y camina 5 minutos para cortar el pico de adrenalina."
      ]
    },
    agobio: {
      title: "Agobio o saturación mental",
      check: "Tu cabeza está intentando resolver diez cosas a la vez; solo hace falta bajar el ritmo y elegir una.",
      q2: "¿Cuál es la única cosa pequeña que sí depende de mí en los próximos 15 minutos?",
      alts: [
        "Anclaje 5-4-3-2-1: nombra 3 cosas que ves, 2 que tocas y 1 sonido que escuchas ahora mismo.",
        "Suelta todo lo que te ronda en la caja «En la cabeza» y quédate solo con una tarea mini de 5 minutos.",
        "Regálate 3 minutos de ojos cerrados en tu estudio «Meditar» para resetear el sistema nervioso."
      ]
    }
  };

  let pauseTrig = "antojo";
  let pauseOutcome = "Surfeé la ola";
  let pbRunning = false;
  let pbRem = 90;
  let pbEndMs = 0;
  let pbTimer = null;

  function renderPauseGuide() {
    const box = document.getElementById("pause-guide-box");
    if (!box) return;
    const g = PAUSE_GUIDES[pauseTrig] || PAUSE_GUIDES.antojo;
    box.innerHTML =
      '<div class="pg-check"><strong>2 · Mira qué hay debajo</strong><span>' + esc(g.check) + '</span></div>' +
      '<div class="pg-q2">' + ico('dialogo', 14) + ' <em>' + esc(g.q2) + '</em></div>' +
      '<div class="pg-alts-title">' + ico('spark', 14) + ' 3 alternativas saludables para este momento:</div>' +
      '<ul class="pg-alts">' + g.alts.map((a) => '<li>' + esc(a) + '</li>').join("") + '</ul>';

    const extras = (B().getAppData && B().getAppData() && B().getAppData().extras) || [];
    const wins = extras.filter((x) => x.category === "Pausa").length;
    const wEl = document.getElementById("pause-wins-txt");
    if (wEl) {
      wEl.textContent = wins > 0
        ? "Llevas " + wins + (wins === 1 ? " pausa consciente registrada" : " pausas conscientes registradas")
        : "Para 90 segundos antes de actuar en automático";
    }
  }

  function stopPauseBreath() {
    pbRunning = false;
    clearInterval(pbTimer);
    pbTimer = null;
    pbRem = 90;
    const orb = document.getElementById("pb-orb");
    if (orb) orb.classList.remove("inhale", "exhale");
    const clk = document.getElementById("pb-clock");
    if (clk) clk.textContent = "01:30";
    const cue = document.getElementById("pb-cue");
    if (cue) cue.textContent = "Suspiro fisiológico · 90 s";
    const btn = document.getElementById("btn-pb-toggle");
    if (btn) btn.textContent = "▶ Respirar 90s";
  }

  function playSoftPauseChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 396;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 1.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.65);
    } catch {}
  }

  function togglePauseBreath() {
    if (pbRunning) {
      stopPauseBreath();
      return;
    }
    pbRunning = true;
    pbEndMs = Date.now() + 90 * 1000;
    const btn = document.getElementById("btn-pb-toggle");
    if (btn) btn.innerHTML = ico("stop", 14) + " Parar";

    const tick = () => {
      const rem = Math.max(0, (pbEndMs - Date.now()) / 1000);
      pbRem = rem;
      const m = String(Math.floor(rem / 60)).padStart(2, "0");
      const s = String(Math.floor(rem % 60)).padStart(2, "0");
      const clk = document.getElementById("pb-clock");
      if (clk) clk.textContent = m + ":" + s;

      const elapsed = 90 - rem;
      const pos = elapsed % 10; // 0-2.5 inhale 1, 2.5-4 inhale 2, 4-10 long exhale
      const orb = document.getElementById("pb-orb");
      const cue = document.getElementById("pb-cue");
      if (pos < 2.5) {
        if (orb) { orb.classList.add("inhale"); orb.classList.remove("exhale"); }
        if (cue) cue.textContent = "Inhala suave por la nariz...";
      } else if (pos < 4) {
        if (orb) { orb.classList.add("inhale"); orb.classList.remove("exhale"); }
        if (cue) cue.textContent = "+ Segunda inhalación corta arriba...";
      } else {
        if (orb) { orb.classList.remove("inhale"); orb.classList.add("exhale"); }
        if (cue) cue.textContent = "Exhala muy largo y suelta hombros...";
      }

      if (rem <= 0) {
        clearInterval(pbTimer);
        pbTimer = null;
        pbRunning = false;
        if (orb) orb.classList.remove("inhale", "exhale");
        if (clk) clk.textContent = "00:00";
        if (cue) cue.innerHTML = ico("spark", 15) + " ¡90 segundos completados! Ahora decide tú.";
        if (btn) btn.textContent = "▶ Repetir 90s";
        playSoftPauseChime();
        if (navigator.vibrate) { try { navigator.vibrate([120, 80, 120]); } catch {} }
      }
    };
    tick();
    pbTimer = setInterval(tick, 250);
  }

  function openPauseModal() {
    renderPauseGuide();
    stopPauseBreath();
    const m = document.getElementById("pause-modal");
    if (m) m.classList.remove("hidden");
    const fab = document.getElementById("fab-pause");
    if (fab) fab.classList.add("hidden");
  }

  function closePauseModal() {
    stopPauseBreath();
    const m = document.getElementById("pause-modal");
    if (m) m.classList.add("hidden");
    const fab = document.getElementById("fab-pause");
    const appV = document.getElementById("app-view");
    if (fab && appV && !appV.classList.contains("hidden")) fab.classList.remove("hidden");
  }

  async function savePauseEntry() {
    const g = PAUSE_GUIDES[pauseTrig] || PAUSE_GUIDES.antojo;
    const need = (document.getElementById("pause-need-in").value || "").trim();
    const now = new Date();
    const hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const val = g.title + " · " + pauseOutcome + (need ? " · " + need : "");
    const btn = document.getElementById("btn-save-pause");
    btn.disabled = true;
    B().setSync("saving", "Guardando pausa consciente...");
    try {
      const updated = await B().apiPost({
        action: "saveExtra",
        date: todayKey(),
        category: "Pausa",
        detail: hhmm,
        value: val
      });
      document.getElementById("pause-need-in").value = "";
      B().setSync("", "Sincronizado con Drive");
      B().showToast("¡Pausa consciente guardada en tu Drive!");
      B().setAppData(updated);
      closePauseModal();
    } catch (err) {
      B().setSync("error", err.message);
    } finally {
      btn.disabled = false;
    }
  }

  // =========================================================================
  // PUBLIC LIFECYCLE BRIDGE
  // =========================================================================
  window.LifeModules = {
    syncFromData(data) {
      syncSleepFromData(data);
      syncPlanFromData(data);
      syncWheelFromData(data);
      syncCasaFromData(data);
    },
    renderAll(data) {
      renderAstroAndMoon(data);
      renderSleepWidget();
      renderFeelingsWheel();
      renderEmotionPatternsAndHistory(data);
      renderPlan();
      renderWheel(data);
      renderWeeklyReflection(data);
      renderCasa();
      renderPauseGuide();
    }
  };

  wireEvents();
  // Initial render even before or immediately after Drive data arrives
  renderFeelingsWheel();
  renderPauseGuide();
  if (B().getAppData && B().getAppData()) {
    window.LifeModules.syncFromData(B().getAppData());
    window.LifeModules.renderAll(B().getAppData());
  } else {
    renderAstroAndMoon(null);
    renderSleepWidget();
    renderPlan();
    renderWheel(null);
    renderCasa();
  }
})();
