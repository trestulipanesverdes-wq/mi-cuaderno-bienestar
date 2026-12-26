function ico(name, size) { return window.celIcon ? window.celIcon(name, size || 16) : ""; }
// =========================================================================
// MI CUADERNO DE BIENESTAR — Editorial Bento PWA Client (Zero personal data)
// =========================================================================

const STORAGE_URL = "bienestar_api_url";
const STORAGE_PIN = "bienestar_api_pin";
const STORAGE_THEME = "bienestar_theme_v2";

const THEME_META = {
  editorial: "#262040",
  coral: "#D94E73",
  sage: "#23473D"
};

const WATER_GOAL = 2.5; // Litros diarios
const DAILY_HABITS = [
  { id: "Creatina", icon: "pill", label: "Creatina" },
  { id: "Magnesio", icon: "leaf", label: "Magnesio" },
  { id: "Vitamina B12", icon: "bolt", label: "Vit. B12" },
  { id: "Omega-3", icon: "drop", label: "Omega-3" },
  { id: "Sueño reparador", icon: "noche", label: "Buen sueño" },
  { id: "Luz solar", icon: "sun", label: "Luz solar" }
];

const BLOCK_META = {
  infA: { name: "Inferior A", day: "Mié", focus: "Cuád. + Glúteo" },
  supA: { name: "Superior A", day: "Jue", focus: "Espalda + Pecho" },
  infB: { name: "Inferior B", day: "Sáb", focus: "Glúteo + Isquios" },
  supB: { name: "Superior B", day: "Dom", focus: "Espalda + Brazos" }
};

const TECH = {
  infA: [
    { m: "Prensa de piernas (+5 kg/3 sem)", s: "Rodillas a 90°, pies anchura cadera, lumbar pegada.", e: "Despegar el glúteo al bajar o meter rodillas.", o: "Tensión pareja en muslos y glúteo." },
    { m: "Hip Thrust (+5 kg/3 sem)", s: "Omóplatos en respaldo, espinillas verticales arriba.", e: "Arquear lumbar mirando al techo.", o: "Quemazón clara en glúteos arriba (pausa 1s)." },
    { m: "Extensión cuádriceps (+2,5 kg/3 sem)", s: "Rodilla en el eje lateral, rodillo justo sobre tobillos.", e: "Patadas rápidas o golpear placas.", o: "Trabajo limpio en parte frontal del muslo." },
    { m: "Curl femoral sentado (+2,5 kg/3 sem)", s: "Rodillo DETRÁS de talones; bloquea firme el soporte de muslos.", e: "Dejar flojo el soporte de muslos.", o: "Tensión profunda detrás del muslo." },
    { m: "Abductor cadera (+2,5 kg/3 sem)", s: "Almohadillas por fuera, inclina tronco 15° adelante.", e: "Rebotar con inercia.", o: "Quemazón en el lateral alto del glúteo." },
    { m: "Abdominal en máquina (+2,5 kg/3 sem)", s: "Eje en tu cintura, enrolla costillas hacia pelvis al exhalar.", e: "Tirar con cuello o brazos.", o: "Contracción nítida en el abdomen." }
  ],
  supA: [
    { m: "Jalón al pecho (+2,5 kg/3 sem)", s: "Muslos fijados bajo cojín, baja codos hacia caderas.", e: "Balancearte atrás o encoger hombros.", o: "Tensión bajo axilas y dorsal." },
    { m: "Press de pecho sentado (+2,5 kg/3 sem)", s: "Agarres a mitad de pecho, hombros atrás y abajo.", e: "Asiento demasiado bajo.", o: "Fuerza limpia en pecho y tríceps." },
    { m: "Remo sentado apoyo pecho (+2,5 kg/3 sem)", s: "Pecho SIEMPRE apoyado en el cojín, junta escápulas 1s.", e: "Despegar el pecho haciendo palanca lumbar.", o: "Activación entre omóplatos (postura)." },
    { m: "Press hombro máquina (+2 kg/3 sem)", s: "Agarres a altura de orejas, abdomen firme.", e: "Arquear la zona lumbar al subir.", o: "Trabajo limpio en deltoides sin cuello." },
    { m: "Face Pull polea + cuerda (+1,5 kg/3 sem)", s: "Tira hacia frente abriendo cabos, codos altos.", e: "Codos bajos o tirar con balanceo.", o: "Alivio de hombro posterior y postura." },
    { m: "Tríceps polea alta + cuerda (+1,5 kg/3 sem)", s: "Codos pegados a los costados, abre cuerda abajo.", e: "Mover codos adelante y atrás.", o: "Tensión directa detrás del brazo." }
  ],
  infB: [
    { m: "Peso muerto rumano (+2,5 kg/3 sem)", s: "Rodillas semi-flexionadas fijas, cadera atrás rozando piernas.", e: "Redondear espalda o doblar mucho rodillas.", o: "Estiramiento potente detrás de muslos." },
    { m: "Sentadilla Multipower (+5 kg/3 sem)", s: "Topes puestos, pies medio paso adelantados.", e: "Despegar talones o meter rodillas.", o: "Glúteo y cuádriceps muy estables." },
    { m: "Prensa a 1 pierna (+2,5 kg/3 sem)", s: "Pie algo alto; empieza por la pierna menos fuerte.", e: "Despegar un lado del glúteo.", o: "Corrige asimetrías y redondea glúteo." },
    { m: "Curl femoral tumbado (+2,5 kg/3 sem)", s: "Rodillas al borde del banco, cadera apretada al cojín.", e: "Levantar el glúteo del banco al subir.", o: "Isquiotibiales limpios sin lumbar." },
    { m: "Glúteo máquina o Aductor (+3 kg/3 sem)", s: "Abdomen firme bloqueando lumbar al extender.", e: "Arquear espalda baja.", o: "Contracción aislada en glúteo." },
    { m: "Silla Romana / Core (+2,5 kg/3 sem)", s: "Hombros abajo, enrosca pelvis al subir rodillas.", e: "Balancear piernas con inercia.", o: "Abdomen inferior profundo." }
  ],
  supB: [
    { m: "Remo bajo polea (+2,5 kg/3 sem)", s: "Espalda erguida, tira al ombligo abriendo pecho.", e: "Remar balanceando la lumbar.", o: "Espalda completa firme." },
    { m: "Press inclinado máquina (+2,5 kg/3 sem)", s: "Agarres parte media-alta pecho, codos a 45°.", e: "Despegar hombros del respaldo.", o: "Tensión en pectoral superior." },
    { m: "Dominada asistida (−2,5 kg ayuda/3 sem)", s: "A MENOS peso puesto = MÁS fuerza real levantas.", e: "Encoger cuello hacia orejas.", o: "Dorsales fuertes con menos ayuda cada ciclo." },
    { m: "Elevación lateral máquina (+1 kg/3 sem)", s: "Sube guiando con codos hasta altura del hombro.", e: "Subir trapecio hacia orejas.", o: "Quemazón en la bola lateral del hombro." },
    { m: "Curl bíceps máquina (+1,5 kg/3 sem)", s: "Tríceps apoyados en cojín, baja en 2–3 seg.", e: "Despegar codos del cojín.", o: "Bíceps firme y controlado." },
    { m: "Press tríceps / Fondos (+2 kg/3 sem)", s: "Codos pegados al cuerpo, hombros bajos.", e: "Subir hombros al volver arriba.", o: "Tríceps intenso sin molestar hombros." }
  ]
};

let appData = null;
let curWeek = 2;
let curBlock = "infA";
let curMood = "Autocuidado";
let curStepIdx = 2;
let nextPending = { week: 2, block: "infA" };
let deferredInstallPrompt = null;

// Optimistic local state for today's hydration & habits (synced with Drive extras)
let todayWater = 0;
let todayHabits = {};

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function todayKey() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

function formattedSpanishDate() {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(new Date()).toUpperCase();
  } catch {
    return "HOY";
  }
}

function getConfig() {
  return {
    url: (localStorage.getItem(STORAGE_URL) || "").trim(),
    pin: (localStorage.getItem(STORAGE_PIN) || "").trim()
  };
}

const STORAGE_MODE = "bienestar_night_mode";

function applyNightMode(mode) {
  const isNight = mode === "night";
  if (isNight) {
    document.body.setAttribute("data-mode", "night");
  } else {
    document.body.removeAttribute("data-mode");
  }
  localStorage.setItem(STORAGE_MODE, isNight ? "night" : "day");

  const meta = document.getElementById("meta-theme-color");
  const curTheme = localStorage.getItem(STORAGE_THEME) || "editorial";
  if (meta) meta.setAttribute("content", isNight ? "#15111E" : (THEME_META[curTheme] || "#262040"));

  ["btn-night-toggle", "sb-night"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = isNight ? ico("sun", id === "sb-night" ? 21 : 18) : ico("noche", id === "sb-night" ? 21 : 18);
      el.title = isNight ? "Cambiar a Modo Día" : "Cambiar a Modo Noche chill";
    }
  });
  document.querySelectorAll(".mode-opt").forEach((el) => {
    el.classList.toggle("active", el.dataset.mode === (isNight ? "night" : "day"));
  });
  if (window.LifeModules && typeof window.LifeModules.renderAll === "function" && appData) {
    try { window.LifeModules.renderAll(appData); } catch {}
  }
}

function toggleNightMode() {
  const isNight = document.body.getAttribute("data-mode") === "night";
  applyNightMode(isNight ? "day" : "night");
  showToast(isNight ? "Modo Día activado" : "Modo Noche chill activado");
}

function applyTheme(theme) {
  const t = THEME_META[theme] ? theme : "editorial";
  if (t === "editorial") {
    document.body.removeAttribute("data-theme");
  } else {
    document.body.setAttribute("data-theme", t);
  }
  localStorage.setItem(STORAGE_THEME, t);
  const meta = document.getElementById("meta-theme-color");
  const isNight = document.body.getAttribute("data-mode") === "night";
  if (meta) meta.setAttribute("content", isNight ? "#15111E" : THEME_META[t]);
  document.querySelectorAll(".theme-opt").forEach((el) => {
    el.classList.toggle("active", el.dataset.theme === t);
  });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2300);
}

function setSync(state, msg) {
  const el = document.getElementById("sync-pill");
  el.className = "sync-pill " + (state || "");
  document.getElementById("sync-txt").textContent = msg;
}

// =========================================================================
// API Client (Simple CORS — zero preflight with Google Apps Script)
// =========================================================================
async function apiGet(customUrl, customPin) {
  const cfg = getConfig();
  const url = (customUrl || cfg.url).trim();
  const pin = (customPin || cfg.pin).trim();
  const endpoint = url + (url.includes("?") ? "&" : "?") +
    "action=get&pin=" + encodeURIComponent(pin) + "&_t=" + Date.now();
  const res = await fetch(endpoint, { method: "GET", redirect: "follow" });
  if (!res.ok) throw new Error("Error HTTP " + res.status);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Error al leer los datos");
  return json.data;
}

async function apiPost(payload) {
  const cfg = getConfig();
  const body = Object.assign({}, payload, { pin: cfg.pin });
  const res = await fetch(cfg.url, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error("Error HTTP " + res.status);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Error al guardar los datos");
  return json.data;
}

// =========================================================================
// Navigation & Setup
// =========================================================================
function showSetup(errMsg) {
  document.getElementById("setup-view").classList.remove("hidden");
  document.getElementById("app-view").classList.add("hidden");
  document.getElementById("bottom-nav").classList.add("hidden");
  const fab = document.getElementById("fab-pause");
  if (fab) fab.classList.add("hidden");
  const cfg = getConfig();
  if (cfg.url && !document.getElementById("cfg-url").value) {
    document.getElementById("cfg-url").value = cfg.url;
  }
  const errBox = document.getElementById("setup-err");
  if (errMsg) {
    errBox.textContent = errMsg;
    errBox.classList.remove("hidden");
  } else {
    errBox.classList.add("hidden");
  }
}

function showApp() {
  document.getElementById("setup-view").classList.add("hidden");
  document.getElementById("app-view").classList.remove("hidden");
  document.getElementById("bottom-nav").classList.remove("hidden");
  const fab = document.getElementById("fab-pause");
  if (fab) fab.classList.remove("hidden");
}

function switchTab(tabName) {
  document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === "tab-" + tabName);
  });
  if (tabName === "recipes") renderRecipes();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initSelectors() {
  const ws = document.getElementById("week-select");
  const dw = document.getElementById("diary-week");
  ws.innerHTML = "";
  dw.innerHTML = "";
  for (let w = 1; w <= 12; w++) {
    const reps = [8, 10, 12][(w - 1) % 3];
    const bump = (w - 1) % 3 === 0 && w > 1;
    const opt = document.createElement("option");
    opt.value = w;
    opt.textContent = "Semana " + (w < 10 ? "0" + w : w) + " · 3×" + reps + (bump ? " ⬆ Sube peso" : "");
    if (w === curWeek) opt.selected = true;
    ws.appendChild(opt);

    const opt2 = document.createElement("option");
    opt2.value = w;
    opt2.textContent = "Semana " + (w < 10 ? "0" + w : w);
    if (w === curWeek) opt2.selected = true;
    dw.appendChild(opt2);
  }
  ws.onchange = () => { curWeek = Number(ws.value); renderGym(); };
}

function detectNextPending() {
  if (!appData || !appData.blocks) return;
  const order = ["infA", "supA", "infB", "supB"];
  for (let w = 1; w <= 12; w++) {
    for (const bk of order) {
      const exs = (appData.blocks[bk] && appData.blocks[bk][w]) || [];
      const done = exs.filter((e) => e.status === "✓ Hecho" || e.status === "⚡ Express").length;
      if (done < 4) {
        nextPending = { week: w, block: bk };
        return;
      }
    }
  }
}

function syncExtrasFromData() {
  const tk = todayKey();
  todayWater = 0;
  todayHabits = {};
  const list = (appData && appData.extras) || [];
  list.forEach((item) => {
    if (String(item.date || "").trim() !== tk) return;
    if (item.category === "Agua") {
      const v = parseFloat(String(item.value).replace(",", "."));
      if (!isNaN(v)) todayWater = v;
    } else if (item.category === "Hábito") {
      todayHabits[item.detail] = item.value === "✓";
    }
  });
  syncShopFromData();
  if (window.LifeModules && typeof window.LifeModules.syncFromData === "function") {
    try { window.LifeModules.syncFromData(appData); } catch (e) { console.error(e); }
  }
}

let initialGymSynced = false;

async function loadData() {
  setSync("saving", "Sincronizando Drive...");
  try {
    appData = await apiGet();
    detectNextPending();
    if (!initialGymSynced && nextPending) {
      curWeek = nextPending.week;
      curBlock = nextPending.block;
      const ws = document.getElementById("week-select");
      if (ws) ws.value = curWeek;
      const dw = document.getElementById("diary-week");
      if (dw) dw.value = curWeek;
      initialGymSynced = true;
    }
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
    if (String(err.message).toLowerCase().includes("pin")) {
      showSetup(err.message);
    }
  }
}

// =========================================================================
// SVG Ring Helper (Exact Reel Luminous Ring Aesthetic)
// =========================================================================
function buildRingSVG(pct, size, strokeW, trackCol, fillCol, tagText, valText) {
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = circ * (1 - clamped / 100);
  return (
    '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="transform:rotate(-90deg);">' +
      '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" fill="none" stroke="' + trackCol + '" stroke-width="' + strokeW + '"/>' +
      '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" fill="none" stroke="' + fillCol + '" stroke-width="' + strokeW + '" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '" style="transition:stroke-dashoffset 0.5s ease;"/>' +
    '</svg>' +
    (tagText !== null
      ? '<div class="ring-center"><span class="ring-tag">' + esc(tagText) + '</span><span class="ring-val">' + esc(valText) + '</span></div>'
      : '<div class="habits-ring-txt">' + esc(valText) + '</div>')
  );
}

// =========================================================================
// Renderers
// =========================================================================
function normalizeStepWeeks() {
  if (!appData || !Array.isArray(appData.stepWeeks)) return;
  appData.stepWeeks.forEach((wk) => {
    if (!Array.isArray(wk.days)) return;
    const nums = wk.days.filter((v) => typeof v === "number" && !isNaN(v) && v > 0);
    if (nums.length > 0) {
      const sum = nums.reduce((a, b) => a + b, 0);
      wk.total = Math.round(sum);
      wk.daysCount = nums.length;
      wk.avg = Math.round(sum / nums.length);
    }
  });
}

function renderAll() {
  if (!appData) return;
  normalizeStepWeeks();
  const meta = appData.meta || {};
  if (meta.title) document.title = meta.title;

  if (meta.sheetUrl) {
    ["btn-open-sheet", "sb-sheet-link", "modal-sheet-link"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.href = meta.sheetUrl; el.classList.remove("hidden"); }
    });
  }

  renderOverview();
  renderCycle();
  renderWeeklyBulletin();
  renderLibrary();
  renderShop();
  renderMeditate();
  renderGym();
  renderBody();
  renderSteps();
  renderDiary();
  if (window.LifeModules && typeof window.LifeModules.renderAll === "function") {
    try { window.LifeModules.renderAll(appData); } catch (e) { console.error(e); }
  }
}

function getRealBodyLogs() {
  return ((appData && appData.bodyLogs) || []).filter((l) => {
    const d = String(l.date || "").trim().toUpperCase();
    const n = String(l.note || "").trim().toUpperCase();
    return d !== "META" && !d.startsWith("★") && !n.startsWith("OBJETIVO");
  });
}

function getRealConstancia() {
  const logs = getRealBodyLogs();
  for (let i = logs.length - 1; i >= 0; i--) {
    if (logs[i].constancia && logs[i].constancia > 0) return logs[i].constancia;
  }
  return (appData && appData.constancia) || 90;
}

function renderOverview() {
  const meta = appData.meta || {};
  const constancia = getRealConstancia();
  const sessions = appData.completedSessions || 0;
  const logs = getRealBodyLogs();
  const lastBody = logs.length ? logs[logs.length - 1] : null;
  const waist = appData.latestWaist || null;
  const nextMeta = BLOCK_META[nextPending.block] || BLOCK_META.infA;
  const nextReps = [8, 10, 12][(nextPending.week - 1) % 3];

  // 1. Editorial Brief
  document.getElementById("brief-date").textContent = formattedSpanishDate();
  document.getElementById("brief-title").textContent = sessions >= 4
    ? "Tu constancia funciona."
    : "Tu plan está en marcha.";
  document.getElementById("brief-italic").textContent =
    "Constancia al " + constancia + "%" + (waist ? " · Cintura " + String(waist).replace(".", ",") + " cm." : ".");
  document.getElementById("brief-sub").textContent =
    "Llevas " + sessions + " de 48 sesiones completadas. Tu siguiente bloque es " +
    nextMeta.name + " (Semana " + nextPending.week + " · 3×" + nextReps + ").";
  document.getElementById("btn-next-workout").textContent = "Empezar " + nextMeta.name + " →";

  // 2. Deep Plum Hero Card
  document.getElementById("hero-const-num").textContent = constancia + "%";
  document.getElementById("hero-sessions").textContent = sessions + " / 48";
  document.getElementById("hero-week-note").textContent =
    "Semana " + nextPending.week + " activa · Objetivo 3×" + nextReps;
  document.getElementById("hero-badge").textContent = constancia >= 80 ? "ÓPTIMO" : "EN PROGRESO";

  const limeCol = getComputedStyle(document.body).getPropertyValue("--lime").trim() || "#D4F257";
  document.getElementById("hero-ring").innerHTML = buildRingSVG(
    constancia, 106, 9, "rgba(255,255,255,0.14)", limeCol, "ÓPTIMO", String(constancia)
  );

  document.getElementById("gp-weight").textContent = lastBody
    ? String(lastBody.weight).replace(".", ",") + " kg" : "—";
  document.getElementById("gp-muscle").textContent = lastBody && lastBody.muscle
    ? String(lastBody.muscle).replace(".", ",") + " kg" : "—";
  document.getElementById("gp-waist").textContent = waist
    ? String(waist).replace(".", ",") + " cm" : "—";

  // 3. Olive Activity Card (Steps NEAT)
  const fmtInt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const stepGoal = meta.stepGoal || 8000;
  const sws = (appData.stepWeeks || []).filter((s) => s.avg > 0);
  const latestSw = sws.length ? sws[sws.length - 1] : null;
  document.getElementById("olive-badge").textContent = "Meta " + fmtInt(stepGoal) + "/d";
  document.getElementById("olive-avg").textContent = latestSw
    ? fmtInt(latestSw.avg) : "—";
  document.getElementById("olive-sub").textContent = latestSw
    ? latestSw.label + " · " + fmtInt(latestSw.total) + " pasos acumulados →"
    : "Toca para registrar tus pasos diarios →";

  const barsEl = document.getElementById("olive-bars");
  const showWeeks = sws.slice(-5);
  const maxAvg = Math.max(stepGoal, ...showWeeks.map((w) => w.avg), 1);
  if (showWeeks.length) {
    barsEl.innerHTML = showWeeks.map((wk, idx) => {
      const h = Math.max(16, Math.round((wk.avg / maxAvg) * 100));
      const isLast = idx === showWeeks.length - 1;
      const shortLbl = wk.label.replace("Semana ", "S").slice(0, 8);
      return '<div class="olive-bar-col">' +
        '<div class="olive-bar-fill' + (isLast ? '' : ' dim') + '" style="height:' + h + '%"></div>' +
        '<span class="olive-bar-lbl">' + esc(shortLbl) + '</span>' +
      '</div>';
    }).join("");
  } else {
    barsEl.innerHTML = "";
  }

  // 4. Weekly Training Strip
  const activeWk = nextPending.week;
  const activeReps = [8, 10, 12][(activeWk - 1) % 3];
  document.getElementById("wk-strip-title").innerHTML = ico("gym", 16) + " Semana " + (activeWk < 10 ? "0" + activeWk : activeWk) + " · Fuerza";
  document.getElementById("wk-strip-badge").textContent = "Objetivo 3×" + activeReps;

  const stripEl = document.getElementById("wk-mini-grid");
  stripEl.innerHTML = "";
  ["infA", "supA", "infB", "supB"].forEach((key) => {
    const bm = BLOCK_META[key];
    const exs = (appData.blocks && appData.blocks[key] && appData.blocks[key][activeWk]) || [];
    const done = exs.filter((e) => e.status === "✓ Hecho" || e.status === "⚡ Express").length;
    const isDone = done >= 4;
    const isNext = !isDone && key === nextPending.block;
    const btn = document.createElement("button");
    btn.className = "wk-mini-item" + (isDone ? " done" : isNext ? " next" : "");
    btn.innerHTML =
      '<div class="wk-mini-top"><span>' + esc(bm.day) + '</span><span>' +
        (isDone ? '✓ HECHO' : isNext ? '● SIGUIENTE' : done + '/6') +
      '</span></div>' +
      '<div class="wk-mini-name">' + esc(bm.name) + '</div>' +
      '<div class="wk-mini-sub">' + esc(bm.focus) + '</div>';
    btn.onclick = () => {
      curWeek = activeWk;
      curBlock = key;
      document.getElementById("week-select").value = curWeek;
      renderGym();
      switchTab("gym");
    };
    stripEl.appendChild(btn);
  });

  // 5. Fueling: Habits + Rising Hydration Glass
  renderHabitsAndWater();

  // 6. Latest Diary Anchor Quote
  const diary = appData.diary || [];
  const quoteEl = document.getElementById("anchor-quote-txt");
  if (diary.length) {
    const snippet = diary[0].text.length > 155 ? diary[0].text.slice(0, 152) + "..." : diary[0].text;
    quoteEl.textContent = snippet;
  } else {
    quoteEl.textContent = "Anota hoy una pequeña sensación de autocuidado para recordarla en los días flojos.";
  }
}

function renderHabitsAndWater() {
  const doneCount = DAILY_HABITS.filter((h) => todayHabits[h.id]).length;
  const pct = Math.round((doneCount / DAILY_HABITS.length) * 100);
  const primCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#372B5A";
  document.getElementById("habits-ring").innerHTML = buildRingSVG(
    pct, 64, 7, "#E9E3D7", primCol, null, doneCount + "/" + DAILY_HABITS.length
  );

  const chips = document.getElementById("habit-chips");
  chips.innerHTML = "";
  DAILY_HABITS.forEach((h) => {
    const isOn = !!todayHabits[h.id];
    const btn = document.createElement("button");
    btn.className = "habit-chip" + (isOn ? " on" : "");
    btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:6px;">' + ico(h.icon, 14) + ' ' + esc(h.label) + '</span><span>' + (isOn ? '✓' : '○') + '</span>';
    btn.onclick = () => toggleHabit(h.id);
    chips.appendChild(btn);
  });

  // Water glass
  const wPct = Math.min(100, Math.round((todayWater / WATER_GOAL) * 100));
  document.getElementById("hydro-val").textContent =
    todayWater.toFixed(2).replace(".", ",").replace(/,00$/, ",0") + " L / " + String(WATER_GOAL).replace(".", ",") + " L";
  document.getElementById("hydro-fill").style.height = wPct + "%";
}

async function toggleHabit(habitId) {
  const nextVal = !todayHabits[habitId];
  todayHabits[habitId] = nextVal;
  renderHabitsAndWater();
  setSync("saving", "Guardando hábito...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: todayKey(),
      category: "Hábito",
      detail: habitId,
      value: nextVal ? "✓" : "—"
    });
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    renderHabitsAndWater();
  } catch (err) {
    setSync("error", err.message);
  }
}

async function adjustWater(delta) {
  todayWater = Math.max(0, Math.min(4.0, +(todayWater + delta).toFixed(2)));
  renderHabitsAndWater();
  setSync("saving", "Guardando hidratación...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: todayKey(),
      category: "Agua",
      detail: "Litros",
      value: String(todayWater)
    });
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    renderHabitsAndWater();
  } catch (err) {
    setSync("error", err.message);
  }
}

function renderGym() {
  if (!appData) return;
  const repsTarget = [8, 10, 12][(curWeek - 1) % 3];
  const bump = (curWeek - 1) % 3 === 0 && curWeek > 1;
  const ws = document.getElementById("week-select");
  if (ws && Number(ws.value) !== curWeek) ws.value = curWeek;
  document.getElementById("week-badge").textContent = "Objetivo: 3 series × " + repsTarget + " reps" + (bump ? " · ⬆ ¡Sube peso!" : "");

  const pdfs = (appData.meta && appData.meta.pdfs) || {};
  const mLink = document.getElementById("manual-link");
  if (pdfs[curBlock]) {
    mLink.href = pdfs[curBlock];
    mLink.classList.remove("hidden");
  } else {
    mLink.classList.add("hidden");
  }

  // Manuals quick box
  const pdfKeys = Object.keys(BLOCK_META).filter((k) => pdfs[k]);
  const mBox = document.getElementById("manuals-box");
  if (pdfKeys.length) {
    mBox.style.display = "block";
    document.getElementById("manuals-grid").innerHTML = pdfKeys.map((k) =>
      '<a class="manual-card" href="' + esc(pdfs[k]) + '" target="_blank" rel="noopener">' +
        '<strong>' + esc(BLOCK_META[k].name) + '</strong>' +
        '<span>Ver guía visual PDF ↗</span>' +
      '</a>'
    ).join("");
  }

  const bg = document.getElementById("block-grid");
  bg.innerHTML = "";
  Object.keys(BLOCK_META).forEach((key) => {
    const meta = BLOCK_META[key];
    const exs = (appData.blocks && appData.blocks[key] && appData.blocks[key][curWeek]) || [];
    const done = exs.filter((e) => e.status === "✓ Hecho" || e.status === "⚡ Express").length;
    const isNextNow = nextPending && curWeek === nextPending.week && key === nextPending.block && done < 4;
    const statusTxt = done >= 4 ? "✓ Hecho" : (isNextNow ? "★ Toca hoy" : done + "/6");
    const btn = document.createElement("button");
    btn.className = "block-pill" + (key === curBlock ? " active" : "");
    btn.innerHTML =
      '<div class="bt"><span>' + esc(meta.name) + '</span><span>' + statusTxt + '</span></div>' +
      '<div class="bs">' + esc(meta.day + " · " + meta.focus) + '</div>';
    btn.onclick = () => { curBlock = key; renderGym(); };
    bg.appendChild(btn);
  });

  const exs = (appData.blocks && appData.blocks[curBlock] && appData.blocks[curBlock][curWeek]) || [];
  const list = document.getElementById("ex-list");
  list.innerHTML = "";
  let doneCount = 0;
  let vol = 0;

  exs.forEach((ex, idx) => {
    const isDone = ex.status === "✓ Hecho";
    const isExp = ex.status === "⚡ Express";
    if (isDone || isExp) {
      doneCount++;
      vol += ex.weight * (ex.reps[0] + ex.reps[1] + ex.reps[2]);
    }
    const t = (TECH[curBlock] && TECH[curBlock][idx]) || { m: "", s: "", e: "", o: "" };
    const defaultRest = ((curBlock === "infA" || curBlock === "infB") && idx <= 1) ? 120 : (idx >= 4 ? 60 : 90);
    const repsDisp = (ex.reps && ex.reps[0]) ? ex.reps[0] : repsTarget;
    const card = document.createElement("div");
    card.className = "ex-card" + (isDone ? " done" : isExp ? " express" : "");
    card.innerHTML =
      '<div class="ex-top">' +
        '<div class="ex-info">' +
          '<div class="ex-title-row"><span class="ex-num">' + (idx + 1) + '</span><span class="ex-name">' + esc(ex.name) + '</span></div>' +
          '<div class="ex-sub">' + esc(t.m) + ' · <strong>3 series × ' + esc(repsDisp) + ' reps</strong> · descanso ' + defaultRest + 's' + (ex.date ? ' · ✓ ' + esc(ex.date) : '') + '</div>' +
        '</div>' +
        '<div class="ex-actions">' +
          '<div class="wt-box">' +
            '<button class="wt-btn w-dec" aria-label="Bajar peso">−</button>' +
            '<div class="wt-val"><div class="wt-kg">' + esc(String(ex.weight).replace(".", ",")) + ' kg</div><div class="wt-reps">3 × ' + esc(repsDisp) + '</div></div>' +
            '<button class="wt-btn w-inc" aria-label="Subir peso">+</button>' +
          '</div>' +
          '<button type="button" class="timer-mini-btn" title="Iniciar descanso">' + ico('clock', 15) + '</button>' +
          '<button class="st-btn' + (isDone ? ' done' : isExp ? ' express' : '') + '">' + (isDone ? '✓ Hecho' : isExp ? ico('bolt', 13) + ' Express' : '○ Pendiente') + '</button>' +
        '</div>' +
      '</div>' +
      '<details class="tech"><summary>' + ico('recipes', 14) + ' Ver ajuste y técnica rápida</summary>' +
        '<div class="tech-grid">' +
          '<div class="tech-box"><strong>Ajuste</strong>' + esc(t.s) + '</div>' +
          '<div class="tech-box"><strong style="color:var(--err);">' + ico('warning', 13) + ' Evita</strong>' + esc(t.e) + '</div>' +
          '<div class="tech-box"><strong style="color:var(--ok);">' + ico('check', 13) + ' Señal de éxito</strong>' + esc(t.o) + '</div>' +
        '</div>' +
      '</details>';

    card.querySelector(".timer-mini-btn").onclick = () => {
      startRestTimer(defaultRest, ex.name);
    };
    card.querySelector(".st-btn").onclick = () => {
      const next = ex.status === "Pendiente" ? "✓ Hecho" : (ex.status === "✓ Hecho" ? "⚡ Express" : "Pendiente");
      pushExercise(curBlock, ex.row, next, null);
    };
    card.querySelector(".w-inc").onclick = () => {
      pushExercise(curBlock, ex.row, null, +(ex.weight + 1).toFixed(1));
    };
    card.querySelector(".w-dec").onclick = () => {
      pushExercise(curBlock, ex.row, null, Math.max(0, +(ex.weight - 1).toFixed(1)));
    };
    list.appendChild(card);
  });

  document.getElementById("sess-status").textContent = doneCount >= 4
    ? "✓ SESIÓN COMPLETADA (" + doneCount + "/6)"
    : doneCount + "/6 ejercicios completados";
  document.getElementById("sess-vol").textContent = Math.round(vol).toLocaleString("es-ES") + " kg movidos";
  document.getElementById("sess-bar").style.width = Math.round((doneCount / 6) * 100) + "%";
}

async function pushExercise(blockKey, rowNum, newStatus, newWeight) {
  setSync("saving", "Guardando en Drive...");
  try {
    appData = await apiPost({
      action: "saveExercise",
      blockKey,
      rowNum,
      status: newStatus,
      weight: newWeight
    });
    detectNextPending();
    setSync("", "Sincronizado con Drive");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
}

function renderBody() {
  const logs = getRealBodyLogs();
  const goalW = (appData.meta && appData.meta.goalWeight) || 66;
  document.getElementById("b-goal-sub").textContent = "Meta: " + String(goalW).replace(".", ",") + " kg";

  if (logs.length) {
    const last = logs[logs.length - 1];
    document.getElementById("b-weight").textContent = String(last.weight).replace(".", ",") + " kg";
    document.getElementById("b-muscle").textContent = last.muscle ? String(last.muscle).replace(".", ",") + " kg" : "—";
    document.getElementById("b-imc").textContent = last.imc ? String(last.imc).replace(".", ",") : "—";
  }
  document.getElementById("b-waist").textContent = appData.latestWaist
    ? String(appData.latestWaist).replace(".", ",") + " cm" : "—";

  document.getElementById("body-tbody").innerHTML = logs.map((l) =>
    "<tr><td><b>" + esc(l.date) + "</b></td><td><b>" + esc(String(l.weight).replace(".", ",")) + " kg</b></td>" +
    "<td>" + (l.muscle ? esc(String(l.muscle).replace(".", ",")) + " kg" : "—") + "</td>" +
    "<td>" + (l.fat ? esc(String(l.fat).replace(".", ",")) + " %" : "—") + "</td>" +
    "<td>" + (l.water ? esc(String(l.water).replace(".", ",")) + " %" : "—") + "</td>" +
    "<td style='color:var(--muted);'>" + esc(l.note) + "</td></tr>"
  ).join("");

  const W = 560, H = 165, pL = 38, pR = 24, pT = 18, pB = 26;
  const weights = logs.map((l) => l.weight).filter((w) => w > 0);
  const minY = Math.min(goalW - 1, ...(weights.length ? weights : [goalW]));
  const maxY = Math.max(goalW + 3, ...(weights.length ? weights : [goalW + 6])) + 1;
  const yFor = (v) => pT + ((maxY - v) / (maxY - minY)) * (H - pT - pB);
  const n = Math.max(logs.length, 2);
  const xFor = (i) => pL + (i / (n - 1)) * (W - pL - pR);
  const pts = logs.map((l, i) => xFor(i).toFixed(1) + "," + yFor(l.weight).toFixed(1)).join(" ");
  const lineCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#372B5A";
  const dots = logs.map((l, i) =>
    '<circle cx="' + xFor(i).toFixed(1) + '" cy="' + yFor(l.weight).toFixed(1) + '" r="5" fill="' + lineCol + '"/>' +
    '<text x="' + xFor(i).toFixed(1) + '" y="' + (yFor(l.weight) - 9).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1D1B22">' + esc(String(l.weight).replace(".", ",")) + '</text>' +
    '<text x="' + xFor(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11.5" fill="#6E6774">' + esc(l.date) + '</text>'
  ).join("");
  const gy = yFor(goalW);
  document.getElementById("weight-svg").innerHTML =
    '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;min-width:300px;height:auto;">' +
    '<line x1="' + pL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + gy.toFixed(1) + '" stroke="#2D7A4E" stroke-width="1.5" stroke-dasharray="5,4"/>' +
    '<text x="' + (W - pR) + '" y="' + (gy - 5).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="#2D7A4E">Meta ' + esc(String(goalW).replace(".", ",")) + ' kg</text>' +
    '<polyline points="' + pts + '" fill="none" stroke="' + lineCol + '" stroke-width="3" stroke-linecap="round"/>' + dots + '</svg>';
}

function renderSteps() {
  const sws = appData.stepWeeks || [];
  const stepGoal = (appData.meta && appData.meta.stepGoal) || 8000;
  const filled = sws.filter((s) => s.avg > 0);
  const W = 540, H = 165, pL = 36, pR = 16, pT = 18, pB = 26;
  const maxY = Math.max(stepGoal + 1500, ...filled.map((f) => f.avg + 1000));
  const yFor = (v) => pT + ((maxY - v) / maxY) * (H - pT - pB);
  const barW = Math.min(72, Math.floor((W - pL - pR) / Math.max(filled.length, 1) - 16));
  const gap = ((W - pL - pR) - filled.length * barW) / (filled.length + 1);
  const primCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#5B693F";
  const bars = filled.map((wk, i) => {
    const x = pL + gap + i * (barW + gap);
    const y = yFor(Math.min(wk.avg, maxY));
    const h = (H - pB) - y;
    const col = wk.avg >= stepGoal ? "#2D7A4E" : primCol;
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="8" fill="' + col + '"/>' +
      '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D1B22">' + wk.avg.toLocaleString("es-ES") + '</text>' +
      '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11" fill="#6E6774">' + esc(wk.label) + '</text>';
  }).join("");
  const gy = yFor(stepGoal);
  document.getElementById("steps-svg").innerHTML =
    '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;min-width:300px;height:auto;">' +
    '<line x1="' + pL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + gy.toFixed(1) + '" stroke="#2D7A4E" stroke-width="1.5" stroke-dasharray="5,4"/>' +
    '<text x="' + (W - pR) + '" y="' + (gy - 5).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="#2D7A4E">Meta ' + stepGoal.toLocaleString("es-ES") + '/día</text>' + bars + '</svg>';

  const sel = document.getElementById("steps-week-select");
  sel.innerHTML = "";
  sws.forEach((wk, i) => {
    const o = document.createElement("option");
    o.value = i;
    o.textContent = wk.label + (wk.dates ? " (" + wk.dates + ")" : "");
    if (i === curStepIdx) o.selected = true;
    sel.appendChild(o);
  });
  sel.onchange = () => { curStepIdx = Number(sel.value); renderDayInputs(); };
  renderDayInputs();
}

function renderDayInputs() {
  const wk = (appData.stepWeeks || [])[curStepIdx];
  if (!wk) return;
  const names = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  document.getElementById("days-grid").innerHTML = names.map((n, i) =>
    '<div class="day-cell"><label>' + n + '</label><input type="number" step="100" id="st-d-' + i + '" value="' + (wk.days[i] !== "" ? esc(wk.days[i]) : "") + '" placeholder="—"/></div>'
  ).join("");
  document.getElementById("steps-summary").textContent = wk.total
    ? "Total: " + wk.total.toLocaleString("es-ES") + " pasos · Media: " + wk.avg.toLocaleString("es-ES") + "/día"
    : "Introduce los días que tengas y pulsa Guardar";
}

function renderDiary() {
  const list = document.getElementById("diary-list");
  const items = appData.diary || [];
  list.innerHTML = items.map((it) =>
    '<div class="diary-entry"><div class="d-head">' + esc(it.label) + '</div><div class="d-body">' + esc(it.text) + '</div></div>'
  ).join("");
}

// =========================================================================
// Menstrual Cycle Engine (Saved live in Google Sheet "✨ Hábitos y Extras")
// =========================================================================
const CYCLE_SYMPTOMS = [
  { val: "Energía alta", icon: "bolt" },
  { val: "Retención", icon: "drop" },
  { val: "Hinchazón", icon: "wave" },
  { val: "Antojos", icon: "bowl" },
  { val: "Cólicos", icon: "flame" },
  { val: "Más cansada", icon: "noche" },
  { val: "Buen ánimo", icon: "sun" },
  { val: "Sin molestias", icon: "spark" }
];

const PHASE_META = {
  menstrual: {
    key: "menstrual",
    badge: "Fase Menstrual", icon: "drop",
    name: "Menstrual",
    glance: "Renovación y calma · Escucha tu cuerpo, prioriza técnica y descanso; el peso suele bajar al soltar líquidos.",
    gym: "Mantén rutina suave o modo Express si notas fatiga; cero presión por subir cargas.",
    scale: "Sueltas la retención de la fase lútea: el peso suele normalizarse a partir del día 3–4.",
    care: "Prioriza hidratación, proteína, hierro + vitamina C y descanso profundo."
  },
  folicular: {
    key: "folicular",
    badge: "Fase Folicular", icon: "leaf",
    name: "Folicular",
    glance: "Energía y fuerza en subida · Gran recuperación muscular y menos retención de líquidos.",
    gym: "Momento ideal para entrenar con ganas, cuidar técnica y disfrutar de las progresiones.",
    scale: "Es la semana más estable y fiel para pesarte y medir cintura sin distorsión hídrica.",
    care: "Aprovecha el extra de claridad mental y buen humor; mantén tus pasos y proteína."
  },
  ovulacion: {
    key: "ovulacion",
    badge: "Ovulación", icon: "spark",
    name: "Ovulación",
    glance: "Pico de fuerza, vitalidad y confianza · Gran momento para empujar tus cargas.",
    gym: "Suele ser tu ventana de máximo rendimiento en máquinas de fuerza (calienta bien articulaciones).",
    scale: "Puede haber una micro-retención puntual de 1–2 días (0,3–0,5 kg) totalmente normal.",
    care: "Mantén buena hidratación, fibra y comidas completas para sostener ese nivel de energía."
  },
  lutea: {
    key: "lutea",
    badge: "Fase Lútea", icon: "noche",
    name: "Lútea",
    glance: "Paciencia con la báscula · La progesterona retiene agua (+0,5 a +1,5 kg temporales); NO es grasa.",
    gym: "Sigue cumpliendo tus bloques aunque percibas algo más de esfuerzo; cada sesión suma igual.",
    scale: "Es fisiológicamente normal subir algo de peso o notar hinchazón previa a la regla. No te desanimes.",
    care: "Sube un punto el autocuidado: magnesio, buen descanso, hidratación y comidas saciantes con proteína."
  }
};

let todaySymptoms = [];

function parseLocalDate(isoStr) {
  const m = String(isoStr || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function fmtShortDate(d) {
  try {
    return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

function getCyclePeriods() {
  const list = (appData && appData.extras) || [];
  const rows = [];
  list.forEach((it) => {
    if (it.category !== "Ciclo" || it.detail !== "Inicio periodo") return;
    if (String(it.value || "").trim().toLowerCase() === "anulado") return;
    const dt = parseLocalDate(it.date);
    if (!dt) return;
    const lenMatch = String(it.value || "").match(/Ciclo\s+(\d+)/i);
    const bleedMatch = String(it.value || "").match(/Regla\s+(\d+)/i);
    rows.push({
      iso: it.date,
      dateObj: dt,
      cycleLen: lenMatch ? Number(lenMatch[1]) : 28,
      bleedLen: bleedMatch ? Number(bleedMatch[1]) : 5,
      raw: String(it.value || "")
    });
  });
  rows.sort((a, b) => a.dateObj - b.dateObj);
  return rows;
}

function syncSymptomsFromData() {
  const tk = todayKey();
  const list = (appData && appData.extras) || [];
  const match = list.find((it) => it.date === tk && it.category === "Ciclo" && it.detail === "Síntomas");
  if (!match || !match.value || match.value === "—") {
    todaySymptoms = [];
  } else {
    todaySymptoms = String(match.value).split(",").map((s) => s.trim()).filter(Boolean);
  }
}

function buildPhaseTrackHTML(cycleLen, bleedLen, dayOfCycle) {
  const cLen = Math.max(20, cycleLen || 28);
  const bLen = Math.max(2, Math.min(bleedLen || 5, 10));
  const ovuStart = Math.max(bLen + 2, cLen - 15);
  const ovuEnd = Math.min(cLen - 10, ovuStart + 3);

  const wMens = (bLen / cLen) * 100;
  const wFol = ((ovuStart - 1 - bLen) / cLen) * 100;
  const wOvu = ((ovuEnd - ovuStart + 1) / cLen) * 100;
  const wLut = Math.max(10, 100 - wMens - wFol - wOvu);

  let activePhase = "";
  let dotPct = null;
  if (dayOfCycle && dayOfCycle >= 1) {
    const clampedDay = Math.min(dayOfCycle, cLen);
    dotPct = Math.max(3, Math.min(97, ((clampedDay - 0.5) / cLen) * 100));
    if (dayOfCycle <= bLen) activePhase = "menstrual";
    else if (dayOfCycle < ovuStart) activePhase = "folicular";
    else if (dayOfCycle <= ovuEnd) activePhase = "ovulacion";
    else activePhase = "lutea";
  }

  return (
    '<div class="phase-seg s-mens' + (activePhase === "menstrual" ? " active" : "") + '" style="width:' + wMens.toFixed(1) + '%"></div>' +
    '<div class="phase-seg s-fol' + (activePhase === "folicular" ? " active" : "") + '" style="width:' + Math.max(5, wFol).toFixed(1) + '%"></div>' +
    '<div class="phase-seg s-ovu' + (activePhase === "ovulacion" ? " active" : "") + '" style="width:' + Math.max(5, wOvu).toFixed(1) + '%"></div>' +
    '<div class="phase-seg s-lut' + (activePhase === "lutea" ? " active" : "") + '" style="width:' + wLut.toFixed(1) + '%"></div>' +
    (dotPct !== null ? '<div class="phase-dot" style="left:' + dotPct.toFixed(1) + '%"></div>' : '')
  );
}

function renderCycle() {
  syncSymptomsFromData();
  const periods = getCyclePeriods();
  const today = parseLocalDate(todayKey());

  // Default form date to today if empty
  const cyDateInput = document.getElementById("cy-date");
  if (cyDateInput && !cyDateInput.value) cyDateInput.value = todayKey();

  // Pick latest period on or before today
  const pastPeriods = periods.filter((p) => p.dateObj <= today);
  const latest = pastPeriods.length ? pastPeriods[pastPeriods.length - 1] : null;

  const cgPill = document.getElementById("cg-pill");
  const cgDayTxt = document.getElementById("cg-day-txt");
  const cgTitle = document.getElementById("cg-title");
  const cgTip = document.getElementById("cg-tip");
  const cgNext = document.getElementById("cg-next");
  const cgTrack = document.getElementById("cg-track");

  const heroPhase = document.getElementById("cy-hero-phase");
  const heroNext = document.getElementById("cy-hero-next");
  const heroDay = document.getElementById("cy-hero-day");
  const heroDesc = document.getElementById("cy-hero-desc");
  const heroRing = document.getElementById("cy-hero-ring");
  const heroTrack = document.getElementById("cy-hero-track");
  const tipsGrid = document.getElementById("cy-tips-grid");

  if (!latest) {
    cgPill.className = "cg-phase-pill empty";
    cgPill.innerHTML = ico("cycle", 14) + " Ciclo menstrual";
    cgDayTxt.textContent = "Sin fecha aún";
    cgTitle.innerHTML = "Registra tu último periodo";
    cgTip.textContent = "Verás tu fase actual de un vistazo y cómo influye en tu energía, entreno y báscula.";
    cgNext.textContent = "Guardado en tu Excel";
    cgTrack.innerHTML = buildPhaseTrackHTML(28, 5, null);

    heroPhase.innerHTML = ico("cycle", 14) + " Sin registrar aún";
    heroNext.textContent = "";
    heroDay.textContent = "Día —";
    heroDesc.textContent = "Anota abajo la fecha en la que empezó tu última regla para ver tu fase actual, tu próxima fecha estimada y consejos adaptados.";
    heroRing.innerHTML = buildRingSVG(0, 106, 9, "rgba(255,255,255,0.18)", "#FFE38F", "CICLO", "—");
    heroTrack.innerHTML = buildPhaseTrackHTML(28, 5, null);
    tipsGrid.innerHTML = "";
  } else {
    const cLen = latest.cycleLen || 28;
    const bLen = latest.bleedLen || 5;
    document.getElementById("cy-len").value = cLen;
    document.getElementById("cy-bleed").value = bLen;

    const diffDays = Math.round((today - latest.dateObj) / 86400000);
    const dayOfCycle = diffDays + 1;
    const ovuStart = Math.max(bLen + 2, cLen - 15);
    const ovuEnd = Math.min(cLen - 10, ovuStart + 3);

    let phase = PHASE_META.lutea;
    if (dayOfCycle <= bLen) phase = PHASE_META.menstrual;
    else if (dayOfCycle < ovuStart) phase = PHASE_META.folicular;
    else if (dayOfCycle <= ovuEnd) phase = PHASE_META.ovulacion;

    const nextDate = new Date(latest.dateObj.getTime());
    nextDate.setDate(nextDate.getDate() + cLen);
    const daysLeft = Math.round((nextDate - today) / 86400000);
    const nextStr = daysLeft > 0
      ? "Próximo periodo: en " + daysLeft + " día" + (daysLeft === 1 ? "" : "s") + " (" + fmtShortDate(nextDate) + ")"
      : daysLeft === 0
        ? "Periodo previsto hoy (" + fmtShortDate(nextDate) + ")"
        : "Ciclo día " + dayOfCycle + " (+" + Math.abs(daysLeft) + " d sobre " + cLen + " d)";

    // Overview Ribbon
    cgPill.className = "cg-phase-pill " + phase.key;
    cgPill.innerHTML = ico(phase.icon || "cycle", 14) + " " + esc(phase.badge);
    cgDayTxt.textContent = "Inicio: " + fmtShortDate(latest.dateObj);
    cgTitle.innerHTML = "Día " + dayOfCycle + " de " + cLen + " · <em>" + esc(phase.name) + "</em>";
    cgTip.textContent = phase.glance;
    cgNext.textContent = nextStr;
    cgTrack.innerHTML = buildPhaseTrackHTML(cLen, bLen, dayOfCycle);

    // Full Cycle Tab Hero
    heroPhase.innerHTML = ico(phase.icon || "cycle", 14) + " " + esc(phase.badge);
    heroNext.textContent = nextStr;
    heroDay.textContent = "Día " + dayOfCycle + " / " + cLen;
    heroDesc.textContent = phase.glance;
    const pct = Math.min(100, Math.round((dayOfCycle / cLen) * 100));
    heroRing.innerHTML = buildRingSVG(pct, 106, 9, "rgba(255,255,255,0.18)", "#FFE38F", phase.name.toUpperCase(), "D" + dayOfCycle);
    heroTrack.innerHTML = buildPhaseTrackHTML(cLen, bLen, dayOfCycle);
    tipsGrid.innerHTML =
      '<div class="cycle-tip-pill"><strong>' + ico('gym', 14) + ' Entreno</strong>' + esc(phase.gym) + '</div>' +
      '<div class="cycle-tip-pill"><strong>' + ico('scale', 14) + ' Báscula</strong>' + esc(phase.scale) + '</div>' +
      '<div class="cycle-tip-pill"><strong>' + ico('leaf', 14) + ' Autocuidado</strong>' + esc(phase.care) + '</div>';
  }

  // Symptoms chips
  const sg = document.getElementById("cy-symp-grid");
  sg.innerHTML = "";
  CYCLE_SYMPTOMS.forEach((sym) => {
    const isOn = todaySymptoms.includes(sym.val);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "symp-chip" + (isOn ? " on" : "");
    btn.innerHTML = ico(sym.icon, 14) + " " + esc(sym.val) + (isOn ? " ✓" : "");
    btn.onclick = () => toggleSymptom(sym.val);
    sg.appendChild(btn);
  });

  // History table
  const tb = document.getElementById("cy-history-tbody");
  if (!periods.length) {
    tb.innerHTML = '<tr><td colspan="4" style="color:var(--muted);text-align:center;padding:16px;">Todavía no hay periodos registrados. Anota el primero arriba y se guardará en tu Excel.</td></tr>';
  } else {
    const rev = periods.slice().reverse();
    tb.innerHTML = rev.map((p, idx) => {
      const origIdx = periods.length - 1 - idx;
      let spanTxt = p.cycleLen + " días (est.)";
      if (origIdx < periods.length - 1) {
        const realSpan = Math.round((periods[origIdx + 1].dateObj - p.dateObj) / 86400000);
        spanTxt = "<b>" + realSpan + " días</b> (real)";
      }
      return '<tr><td><b>' + esc(fmtShortDate(p.dateObj)) + ' (' + esc(p.iso) + ')</b></td>' +
        '<td>' + spanTxt + '</td>' +
        '<td style="color:var(--muted);">' + esc(p.raw) + '</td>' +
        '<td style="text-align:right;"><button class="btn-pill-soft cy-del" data-iso="' + esc(p.iso) + '" title="Eliminar registro">✕</button></td></tr>';
    }).join("");
    tb.querySelectorAll(".cy-del").forEach((b) => {
      b.onclick = () => removePeriod(b.dataset.iso);
    });
  }
}

async function savePeriodStart(isoDate, cycleLen, bleedLen) {
  if (!isoDate) return;
  const val = "Ciclo " + (cycleLen || 28) + "d · Regla " + (bleedLen || 5) + "d";
  setSync("saving", "Guardando ciclo en Excel...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: isoDate,
      category: "Ciclo",
      detail: "Inicio periodo",
      value: val
    });
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    showToast("Ciclo guardado en tu Excel");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
}

async function removePeriod(isoDate) {
  setSync("saving", "Actualizando historial...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: isoDate,
      category: "Ciclo",
      detail: "Inicio periodo",
      value: "Anulado"
    });
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    showToast("Registro eliminado");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
}

async function toggleSymptom(sym) {
  if (todaySymptoms.includes(sym)) {
    todaySymptoms = todaySymptoms.filter((s) => s !== sym);
  } else {
    todaySymptoms = todaySymptoms.concat([sym]);
  }
  renderCycle();
  setSync("saving", "Guardando síntomas...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: todayKey(),
      category: "Ciclo",
      detail: "Síntomas",
      value: todaySymptoms.length ? todaySymptoms.join(", ") : "—"
    });
    syncExtrasFromData();
    setSync("", "Sincronizado con Drive");
    renderCycle();
  } catch (err) {
    setSync("error", err.message);
  }
}

// =========================================================================
// Event Listeners
// =========================================================================
document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.tab);
});

document.querySelectorAll(".hub-tile[data-jump]").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.jump);
});

document.getElementById("cycle-glance").onclick = () => switchTab("cycle");
document.getElementById("btn-period-today").onclick = () => {
  const len = Number(document.getElementById("cy-len").value) || 28;
  const bleed = Number(document.getElementById("cy-bleed").value) || 5;
  savePeriodStart(todayKey(), len, bleed);
};
document.getElementById("cycle-form").onsubmit = (e) => {
  e.preventDefault();
  const dt = document.getElementById("cy-date").value;
  const len = Number(document.getElementById("cy-len").value) || 28;
  const bleed = Number(document.getElementById("cy-bleed").value) || 5;
  savePeriodStart(dt, len, bleed);
};

document.getElementById("olive-steps-card").onclick = () => switchTab("steps");
document.getElementById("btn-quick-diary").onclick = () => switchTab("diary");
document.getElementById("btn-next-workout").onclick = () => {
  curWeek = nextPending.week;
  curBlock = nextPending.block;
  document.getElementById("week-select").value = curWeek;
  renderGym();
  switchTab("gym");
};

document.getElementById("hydro-inc").onclick = () => adjustWater(0.25);
document.getElementById("hydro-dec").onclick = () => adjustWater(-0.25);

document.querySelectorAll(".mood-chip").forEach((b) => {
  b.onclick = () => {
    curMood = b.dataset.m;
    document.querySelectorAll(".mood-chip").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
  };
});

document.getElementById("btn-refresh").onclick = () => {
  if (swRegRef) { try { swRegRef.update(); } catch {} }
  loadData();
};

document.getElementById("body-form").onsubmit = async (e) => {
  e.preventDefault();
  setSync("saving", "Guardando medición...");
  try {
    appData = await apiPost({
      action: "addBodyLog",
      date: document.getElementById("bf-date").value,
      weight: document.getElementById("bf-weight").value,
      muscle: document.getElementById("bf-muscle").value,
      fat: document.getElementById("bf-fat").value,
      waist: document.getElementById("bf-waist").value,
      note: document.getElementById("bf-note").value
    });
    e.target.reset();
    setSync("", "Sincronizado con Drive");
    showToast("✓ Medición guardada en Drive");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
};

document.getElementById("btn-save-steps").onclick = async () => {
  const wk = (appData.stepWeeks || [])[curStepIdx];
  if (!wk) return;
  const arr = [];
  for (let i = 0; i < 7; i++) arr.push(document.getElementById("st-d-" + i).value);
  setSync("saving", "Guardando pasos...");
  try {
    appData = await apiPost({ action: "saveSteps", rowNum: wk.row, days: arr });
    setSync("", "Sincronizado con Drive");
    showToast("✓ Pasos guardados en Drive");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
};

document.getElementById("btn-save-diary").onclick = async () => {
  const txt = document.getElementById("diary-text").value.trim();
  if (!txt) return;
  const wk = Number(document.getElementById("diary-week").value);
  setSync("saving", "Guardando reflexión...");
  try {
    appData = await apiPost({ action: "saveDiary", weekNum: wk, mood: curMood, text: txt });
    document.getElementById("diary-text").value = "";
    setSync("", "Sincronizado con Drive");
    showToast("Guardado en tu diario");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
};

// Setup form
document.getElementById("setup-form").onsubmit = async (e) => {
  e.preventDefault();
  const url = document.getElementById("cfg-url").value.trim();
  const pin = document.getElementById("cfg-pin").value.trim();
  const btn = document.getElementById("cfg-submit");
  const errBox = document.getElementById("setup-err");
  errBox.classList.add("hidden");
  btn.disabled = true;
  btn.innerHTML = ico("clock", 15) + " Conectando con tu Drive...";

  try {
    const data = await apiGet(url, pin);
    localStorage.setItem(STORAGE_URL, url);
    localStorage.setItem(STORAGE_PIN, pin);
    appData = data;
    detectNextPending();
    syncExtrasFromData();
    showApp();
    setSync("", "Sincronizado con Drive");
    renderAll();
  } catch (err) {
    errBox.textContent = "No se pudo conectar: " + err.message + ". Comprueba el enlace y tu PIN.";
    errBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.innerHTML = ico("link", 15) + " Conectar con mi Google Drive";
  }
};

// Settings modal
function openSettings() { document.getElementById("settings-modal").classList.remove("hidden"); }
document.getElementById("btn-settings").onclick = openSettings;
document.getElementById("sb-settings").onclick = openSettings;
document.getElementById("btn-close-settings").onclick = () => {
  document.getElementById("settings-modal").classList.add("hidden");
};
document.getElementById("settings-modal").onclick = (e) => {
  if (e.target.id === "settings-modal") document.getElementById("settings-modal").classList.add("hidden");
};
document.querySelectorAll(".theme-opt").forEach((b) => {
  b.onclick = () => {
    applyTheme(b.dataset.theme);
    renderAll();
    showToast("Estilo actualizado");
  };
});
document.getElementById("btn-copy-device-link").onclick = async () => {
  const cfg = getConfig();
  const base = window.location.origin + window.location.pathname;
  const shareUrl = base + "?api=" + encodeURIComponent(cfg.url);
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("Enlace copiado (solo te pedirá tu PIN)");
  } catch {
    prompt("Copia este enlace para abrirlo en tu otro dispositivo:", shareUrl);
  }
};
document.getElementById("btn-disconnect").onclick = () => {
  localStorage.removeItem(STORAGE_PIN);
  document.getElementById("settings-modal").classList.add("hidden");
  showSetup("");
};

// PWA Install prompt
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById("btn-install").classList.remove("hidden");
});
document.getElementById("btn-install").onclick = async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if (choice && choice.outcome === "accepted") {
    showToast("¡App instalada!");
    document.getElementById("btn-install").classList.add("hidden");
  }
  deferredInstallPrompt = null;
};
window.addEventListener("appinstalled", () => {
  document.getElementById("btn-install").classList.add("hidden");
});

// =========================================================================
// Feature #2: Gym Rest Timer (60s / 90s / 120s + Soft Chime + Vibration)
// =========================================================================
let restEndMs = 0;
let restTotalSec = 90;
let restInterval = null;

function fmtClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
}

function playSoftChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.18;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.48);
    });
  } catch {}
}

function updateRestUI() {
  const rem = (restEndMs - Date.now()) / 1000;
  const bar = document.getElementById("rest-bar");
  const clock = document.getElementById("rest-clock");
  const fill = document.getElementById("rest-prog-fill");
  if (rem <= 0) {
    stopRestTimer(true);
    return;
  }
  clock.textContent = fmtClock(rem);
  const pct = Math.max(0, Math.min(100, ((restTotalSec - rem) / restTotalSec) * 100));
  fill.style.width = pct.toFixed(1) + "%";
  bar.classList.add("running");
}

function startRestTimer(seconds, label) {
  restTotalSec = Math.max(15, Number(seconds) || 90);
  restEndMs = Date.now() + restTotalSec * 1000;
  document.getElementById("rest-title").innerHTML = ico("clock", 15) + (label ? " Descanso · " + esc(label) : " Descanso en marcha");
  document.getElementById("rest-sub").textContent = "Respira hondo · Te aviso al terminar";
  document.getElementById("rest-add").classList.remove("hidden");
  document.getElementById("rest-stop").classList.remove("hidden");
  document.querySelectorAll(".rest-pill[data-sec]").forEach((p) => {
    p.classList.toggle("active", Number(p.dataset.sec) === restTotalSec);
  });
  clearInterval(restInterval);
  updateRestUI();
  restInterval = setInterval(updateRestUI, 250);
}

function stopRestTimer(finished) {
  clearInterval(restInterval);
  restInterval = null;
  restEndMs = 0;
  const bar = document.getElementById("rest-bar");
  bar.classList.remove("running");
  document.getElementById("rest-add").classList.add("hidden");
  document.getElementById("rest-stop").classList.add("hidden");
  document.querySelectorAll(".rest-pill[data-sec]").forEach((p) => p.classList.remove("active"));
  document.getElementById("rest-prog-fill").style.width = finished ? "100%" : "0%";
  document.getElementById("rest-clock").textContent = finished ? "00:00" : "01:30";
  if (finished) {
    document.getElementById("rest-title").innerHTML = ico("check", 15) + " ¡Descanso terminado!";
    document.getElementById("rest-sub").textContent = "A por tu siguiente serie";
    playSoftChime();
    if (navigator.vibrate) { try { navigator.vibrate([180, 90, 180]); } catch {} }
    showToast("¡Descanso listo! A por la siguiente serie");
  } else {
    document.getElementById("rest-title").innerHTML = ico("clock", 15) + " Cronómetro de descanso";
    document.getElementById("rest-sub").textContent = "Toca un tiempo o el reloj en cada ejercicio";
  }
}

document.querySelectorAll(".rest-pill[data-sec]").forEach((b) => {
  b.onclick = () => startRestTimer(Number(b.dataset.sec), "");
});
document.getElementById("rest-add").onclick = () => {
  if (!restEndMs) return;
  restEndMs += 15000;
  restTotalSec += 15;
  updateRestUI();
  showToast("+15 segundos");
};
document.getElementById("rest-stop").onclick = () => stopRestTimer(false);

// =========================================================================
// Feature #5: Weekly Bulletin Summary Card ("Tu boletín del domingo")
// =========================================================================
function renderWeeklyBulletin() {
  if (!appData) return;
  const fmtInt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const wk = nextPending.week || 1;
  const isSunday = new Date().getDay() === 0;
  document.getElementById("bul-week-badge").textContent =
    (isSunday ? "Domingo · " : "") + "Semana " + (wk < 10 ? "0" + wk : wk);

  // 1. Gym this week
  let doneBlocks = 0;
  let totalTon = 0;
  ["infA", "supA", "infB", "supB"].forEach((k) => {
    const exs = (appData.blocks && appData.blocks[k] && appData.blocks[k][wk]) || [];
    let c = 0;
    exs.forEach((e) => {
      if (e.status === "✓ Hecho" || e.status === "⚡ Express") {
        c++;
        totalTon += e.weight * (e.reps[0] + e.reps[1] + e.reps[2]);
      }
    });
    if (c >= 4) doneBlocks++;
  });
  document.getElementById("bul-gym").textContent = doneBlocks + " / 4";
  document.getElementById("bul-gym-sub").textContent = totalTon > 0
    ? fmtInt(totalTon) + " kg movidos" : "Semana recién abierta";

  // 2. Steps
  const stepGoal = (appData.meta && appData.meta.stepGoal) || 8000;
  const sws = (appData.stepWeeks || []).filter((s) => s.avg > 0);
  const lastSw = sws.length ? sws[sws.length - 1] : null;
  const stepPct = lastSw ? Math.round((lastSw.avg / stepGoal) * 100) : 0;
  document.getElementById("bul-steps").textContent = lastSw ? fmtInt(lastSw.avg) + "/d" : "—";
  document.getElementById("bul-steps-sub").textContent = lastSw
    ? stepPct + "% de tu meta (" + lastSw.label + ")" : "Registra tus pasos";

  // 3. Habits & Water last 7 days
  const today = parseLocalDate(todayKey());
  const extras = appData.extras || [];
  let habitChecks = 0;
  const waterDays = [];
  extras.forEach((it) => {
    const dt = parseLocalDate(it.date);
    if (!dt) return;
    const diff = Math.round((today - dt) / 86400000);
    if (diff < 0 || diff > 6) return;
    if (it.category === "Hábito" && it.value === "✓") habitChecks++;
    if (it.category === "Agua") {
      const v = parseFloat(String(it.value).replace(",", "."));
      if (!isNaN(v) && v > 0) waterDays.push(v);
    }
  });
  const avgWater = waterDays.length
    ? (waterDays.reduce((a, b) => a + b, 0) / waterDays.length) : 0;
  document.getElementById("bul-habits").textContent = habitChecks + " checks";
  document.getElementById("bul-water-sub").textContent = avgWater > 0
    ? "Agua media: " + avgWater.toFixed(2).replace(".", ",") + " L/d"
    : "Toca el vaso para registrar agua";

  // 4. Body + Cycle context
  const logs = getRealBodyLogs();
  let bodyVal = "—";
  if (logs.length >= 2) {
    const delta = +(logs[logs.length - 1].weight - logs[0].weight).toFixed(2);
    bodyVal = (delta > 0 ? "+" : "") + String(delta).replace(".", ",") + " kg";
  } else if (logs.length === 1) {
    bodyVal = String(logs[0].weight).replace(".", ",") + " kg";
  }
  const periods = getCyclePeriods().filter((p) => p.dateObj <= today);
  let cySub = appData.latestWaist ? "Cintura: " + String(appData.latestWaist).replace(".", ",") + " cm" : "Sin ciclo aún";
  if (periods.length) {
    const lp = periods[periods.length - 1];
    const dCycle = Math.round((today - lp.dateObj) / 86400000) + 1;
    const cLen = lp.cycleLen || 28;
    const bLen = lp.bleedLen || 5;
    const ovuStart = Math.max(bLen + 2, cLen - 15);
    const ovuEnd = Math.min(cLen - 10, ovuStart + 3);
    const pName = dCycle <= bLen ? "Menstrual" : dCycle < ovuStart ? "Folicular" : dCycle <= ovuEnd ? "Ovulación" : "Lútea";
    cySub = "Ciclo D" + dCycle + " (" + pName + ")" + (appData.latestWaist ? " · " + String(appData.latestWaist).replace(".", ",") + " cm" : "");
  }
  document.getElementById("bul-body").textContent = bodyVal;
  document.getElementById("bul-cycle-sub").textContent = cySub;

  // Dynamic editorial verdict
  const totalSessions = appData.completedSessions || 0;
  const constancia = getRealConstancia();
  let verdict = "Llevas " + totalSessions + " sesiones acumuladas con una constancia del " + constancia + "%. ";
  if (doneBlocks >= 4) {
    verdict += "¡Semana completa al 100%! Tu cuerpo y tu mente están respondiendo a la constancia.";
  } else if (doneBlocks >= 2) {
    verdict += "Vas con un ritmo estupendo esta semana (" + doneBlocks + "/4 bloques): cada sesión protege tu masa muscular y tu ánimo.";
  } else {
    verdict += "Semana lista para sumar bloques a tu ritmo — recuerda que hasta el modo Express mantiene viva tu racha.";
  }
  document.getElementById("bul-verdict").textContent = verdict;
}

// =========================================================================
// Feature #6: Private Recipes & Guides Library (Stored in Google Drive Sheet)
// =========================================================================
function getLibraryItems() {
  const extras = (appData && appData.extras) || [];
  const items = [];
  extras.forEach((it) => {
    if (it.category !== "Biblioteca") return;
    const url = String(it.value || "").trim();
    if (!url.startsWith("https://")) return;
    items.push({ title: String(it.detail || "Documento"), url });
  });
  return items;
}

function renderLibrary() {
  const box = document.getElementById("lib-list");
  if (!box) return;
  const items = getLibraryItems();
  const pdfs = (appData && appData.meta && appData.meta.pdfs) || {};
  const gymKeys = Object.keys(BLOCK_META).filter((k) => pdfs[k]);

  let html = "";
  if (items.length) {
    html += '<div class="lib-section-lbl">' + ico('recipes', 15) + ' Recetarios Visuales y Guías Holísticas</div>';
    html += items.map((it) =>
      '<a class="lib-item" href="' + esc(it.url) + '" target="_blank" rel="noopener">' +
        '<div class="lib-item-main"><div><div class="lib-item-title">' + esc(it.title) + '</div>' +
        '<div class="lib-item-sub">Abrir en Google Drive</div></div></div>' +
        '<span style="font-weight:800;color:var(--primary);">↗</span>' +
      '</a>'
    ).join("");
  } else {
    html += '<div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:12px;font-size:12.5px;color:var(--muted);margin-bottom:8px;">' +
      'Todavía no has vinculado tus Recetarios PDF en tu Drive. Abre el enlace rápido de activación que te he pasado en el chat (o añade un enlace abajo) y quedarán guardados en todos tus dispositivos.' +
    '</div>';
  }

  if (gymKeys.length) {
    html += '<div class="lib-section-lbl">' + ico('gym', 15) + ' Manuales Visuales de Técnica (Gym)</div>';
    html += gymKeys.map((k) =>
      '<a class="lib-item" href="' + esc(pdfs[k]) + '" target="_blank" rel="noopener">' +
        '<div class="lib-item-main"><div><div class="lib-item-title">' + ico('recipes', 15) + ' ' + esc(BLOCK_META[k].name) + ' · ' + esc(BLOCK_META[k].focus) + '</div>' +
        '<div class="lib-item-sub">Guía visual de máquinas paso a paso</div></div></div>' +
        '<span style="font-weight:800;color:var(--primary);">↗</span>' +
      '</a>'
    ).join("");
  }
  box.innerHTML = html;
}

function openLibraryModal() {
  renderLibrary();
  document.getElementById("library-modal").classList.remove("hidden");
}

document.getElementById("sb-library").onclick = openLibraryModal;
document.getElementById("btn-open-drive-pdfs").onclick = openLibraryModal;
document.getElementById("btn-top-recipes").onclick = () => switchTab("recipes");
document.getElementById("hub-library-btn").onclick = () => switchTab("recipes");
document.getElementById("btn-close-library").onclick = () => {
  document.getElementById("library-modal").classList.add("hidden");
};
document.getElementById("library-modal").onclick = (e) => {
  if (e.target.id === "library-modal") document.getElementById("library-modal").classList.add("hidden");
};

// =========================================================================
// Native Visual Recipe Book (Desayunos / Comidas / Cenas + Drive Favorites)
// =========================================================================
let recipesDB = null;
let curRecCat = "desayunos";
let curRecFilter = "all";
let favRecipeSet = new Set();
let favDirty = false;
let currentModalRecipe = null;

function syncFavRecipesFromData() {
  if (favDirty) return;
  favRecipeSet = new Set();
  const extras = (appData && appData.extras) || [];
  const row = extras.find((it) => it.category === "Recetas" && it.detail === "Favoritas");
  if (row && row.value && row.value !== "—") {
    String(row.value).split(",").forEach((id) => {
      const clean = id.trim();
      if (clean) favRecipeSet.add(clean);
    });
  }
}

async function saveFavRecipes() {
  favDirty = true;
  setSync("saving", "Guardando favoritas...");
  try {
    const val = favRecipeSet.size ? Array.from(favRecipeSet).join(", ") : "—";
    appData = await apiPost({
      action: "saveExtra",
      date: "Recetario",
      category: "Recetas",
      detail: "Favoritas",
      value: val
    });
    favDirty = false;
    setSync("", "Sincronizado con Drive");
  } catch (err) {
    favDirty = false;
    setSync("error", err.message);
  }
}

async function ensureRecipesLoaded() {
  if (recipesDB) return recipesDB;
  try {
    const res = await fetch("./recipes/recipes.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    recipesDB = await res.json();
    ["desayunos", "almuerzos", "comidas", "cenas"].forEach((k) => {
      const el = document.getElementById("rc-cnt-" + k);
      if (el && recipesDB[k]) el.textContent = recipesDB[k].length + (k === "almuerzos" ? " ideas" : " recetas");
    });
  } catch (err) {
    document.getElementById("rec-grid").innerHTML =
      '<div class="card" style="color:var(--err);">No se pudo cargar el recetario: ' + esc(err.message) + '</div>';
  }
  return recipesDB;
}

function parseMinutes(timeStr) {
  const m = String(timeStr || "").match(/(\d+)/);
  return m ? Number(m[1]) : 99;
}

async function renderRecipes() {
  syncFavRecipesFromData();
  const db = await ensureRecipesLoaded();
  if (!db) return;

  const q = (document.getElementById("rec-search")?.value || "").trim().toLowerCase();
  let list = [];
  if (curRecFilter === "fav") {
    list = (db.desayunos || []).concat(db.almuerzos || [], db.comidas || [], db.cenas || []).filter((r) => favRecipeSet.has(r.id));
  } else {
    list = (db[curRecCat] || []).slice();
  }

  list = list.filter((r) => {
    const fullTxt = (r.title + " " + r.badge + " " + r.tag + " " + r.prep + " " +
      (r.ingredients || []).map((p) => p.join(" ")).join(" ")).toLowerCase();
    if (q && !fullTxt.includes(q)) return false;
    if (curRecFilter === "boniato" && !fullTxt.includes("boniato")) return false;
    if (curRecFilter === "rapida" && parseMinutes(r.time) > 15) return false;
    if (curRecFilter === "tupper" && !(fullTxt.includes("tupper") || fullTxt.includes("batch") || fullTxt.includes("lunes") || fullTxt.includes("martes") || fullTxt.includes("viernes") || fullTxt.includes("horno") || fullTxt.includes("tarro") || fullTxt.includes("trabajo"))) return false;
    return true;
  });

  const grid = document.getElementById("rec-grid");
  if (!list.length) {
    grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:13px;">' +
      (curRecFilter === "fav"
        ? "Todavía no has marcado recetas favoritas. Toca el corazón en las que más te gusten."
        : "No hay recetas que coincidan con ese filtro.") +
    '</div>';
    return;
  }

  grid.innerHTML = "";
  list.forEach((r) => {
    const isFav = favRecipeSet.has(r.id);
    const card = document.createElement("article");
    card.className = "rec-card";
    card.innerHTML =
      '<div class="rec-photo-wrap">' +
        '<img src="' + esc(r.img) + '" alt="' + esc(r.title) + '" loading="lazy" />' +
        (r.badge ? '<span class="rec-badge">' + esc(r.badge) + '</span>' : '') +
        '<button type="button" class="rec-fav-btn' + (isFav ? ' is-fav' : '') + '" aria-label="Favorita">' + ico('diary', 16) + '</button>' +
        '<div class="rec-macros-bar">' +
          '<span>' + esc(r.kcal) + '</span>' +
          '<span class="prot">' + esc(r.protein) + '</span>' +
          '<span>' + ico('clock', 13) + ' ' + esc(r.time) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="rec-card-body">' +
        '<div>' +
          '<div class="rec-tag">' + esc(r.tag) + '</div>' +
          '<h3 class="rec-title">' + esc(r.title) + '</h3>' +
        '</div>' +
        '<div class="rec-foot">Ver ingredientes y paso a paso →</div>' +
      '</div>';

    card.querySelector(".rec-fav-btn").onclick = (ev) => {
      ev.stopPropagation();
      toggleFavRecipe(r.id);
    };
    card.onclick = () => openRecipeModal(r);
    grid.appendChild(card);
  });
}

function toggleFavRecipe(id) {
  favDirty = true;
  if (favRecipeSet.has(id)) favRecipeSet.delete(id);
  else favRecipeSet.add(id);
  renderRecipes();
  if (currentModalRecipe && currentModalRecipe.id === id) {
    document.getElementById("rm-fav-btn").innerHTML = ico("diary", 15) + (favRecipeSet.has(id) ? " En favoritas" : " Guardar favorita");
  }
  saveFavRecipes();
}

function openRecipeModal(r) {
  currentModalRecipe = r;
  document.getElementById("rm-img").src = r.img;
  document.getElementById("rm-img").alt = r.title;
  document.getElementById("rm-tag").textContent = r.tag || r.badge || "";
  document.getElementById("rm-title").textContent = r.title;
  document.getElementById("rm-kcal").textContent = r.kcal;
  document.getElementById("rm-prot").textContent = r.protein;
  document.getElementById("rm-time").innerHTML = ico("clock", 14) + " " + esc(r.time);
  document.getElementById("rm-fav-btn").innerHTML = ico("diary", 15) + (favRecipeSet.has(r.id) ? " En favoritas" : " Guardar favorita");
  document.getElementById("rm-ings").innerHTML = (r.ingredients || []).map((pair) =>
    '<li><strong>' + esc(pair[0]) + '</strong> ' + esc(pair[1]) + '</li>'
  ).join("");
  document.getElementById("rm-prep").textContent = r.prep || "";
  const cBox = document.getElementById("rm-couple-box");
  if (r.couple) {
    cBox.innerHTML = '<strong>' + (r.cat === "almuerzos" ? ico('bulb', 14) + " Tip práctico:" : ico('users', 14) + " Versión para dos:") + '</strong> ' + esc(r.couple);
    cBox.classList.remove("hidden");
  } else {
    cBox.classList.add("hidden");
  }
  document.getElementById("recipe-modal").classList.remove("hidden");
}

function closeRecipeModal() {
  document.getElementById("recipe-modal").classList.add("hidden");
}

document.querySelectorAll(".rec-cat-btn").forEach((b) => {
  b.onclick = () => {
    curRecCat = b.dataset.rcat;
    if (curRecFilter === "fav") {
      curRecFilter = "all";
      document.querySelectorAll(".rec-pill").forEach((p) => p.classList.toggle("active", p.dataset.rfilt === "all"));
    }
    document.querySelectorAll(".rec-cat-btn").forEach((x) => x.classList.toggle("active", x === b));
    renderRecipes();
  };
});

document.querySelectorAll(".rec-pill").forEach((b) => {
  b.onclick = () => {
    curRecFilter = b.dataset.rfilt;
    document.querySelectorAll(".rec-pill").forEach((x) => x.classList.toggle("active", x === b));
    renderRecipes();
  };
});

document.getElementById("rec-search").oninput = () => renderRecipes();
document.getElementById("rm-close").onclick = closeRecipeModal;
document.getElementById("rm-close-bottom").onclick = closeRecipeModal;
document.getElementById("recipe-modal").onclick = (e) => {
  if (e.target.id === "recipe-modal") closeRecipeModal();
};
document.getElementById("rm-fav-btn").onclick = () => {
  if (currentModalRecipe) toggleFavRecipe(currentModalRecipe.id);
};
document.getElementById("rm-go-shop").onclick = () => {
  closeRecipeModal();
  switchTab("shop");
};

document.getElementById("lib-add-form").onsubmit = async (e) => {
  e.preventDefault();
  const title = document.getElementById("lib-title").value.trim();
  const url = document.getElementById("lib-url").value.trim();
  if (!title || !url.startsWith("https://")) return;
  setSync("saving", "Guardando enlace en Drive...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: "Biblioteca",
      category: "Biblioteca",
      detail: title,
      value: url
    });
    e.target.reset();
    setSync("", "Sincronizado con Drive");
    showToast("Enlace guardado en tu Drive");
    renderLibrary();
  } catch (err) {
    setSync("error", err.message);
  }
};

async function importPendingLibraryLinks() {
  const raw = sessionStorage.getItem("bienestar_pending_lib");
  if (!raw) return;
  sessionStorage.removeItem("bienestar_pending_lib");
  let list = [];
  try { list = JSON.parse(raw); } catch { return; }
  if (!Array.isArray(list) || !list.length) return;
  setSync("saving", "Vinculando tus Recetarios en Drive...");
  try {
    for (const item of list) {
      if (!item || !item.t || !item.u || !String(item.u).startsWith("https://")) continue;
      appData = await apiPost({
        action: "saveExtra",
        date: "Biblioteca",
        category: "Biblioteca",
        detail: String(item.t),
        value: String(item.u)
      });
    }
    setSync("", "Sincronizado con Drive");
    renderAll();
    openLibraryModal();
    showToast("¡Recetarios y guías guardados en tu Drive!");
  } catch (err) {
    setSync("error", err.message);
  }
}

// =========================================================================
// Shopping List / Smart Pantry (Saved live in Google Sheet "✨ Hábitos y Extras")
// =========================================================================
const SHOP_STORES = [
  {
    key: "fruteria",
    title: "Frutería",
    items: [
      "Boniato", "Patatas", "Patatas baby", "Aguacates", "Tomates / cherry",
      "Brotes / espinacas", "Brócoli", "Calabacín", "Pimientos", "Champiñones / setas",
      "Judías verdes", "Cebollas", "Puerros", "Zanahorias", "Pepino",
      "Calabaza", "Espárragos", "Alcachofas", "Berenjena", "Limones",
      "Ajos", "Eneldo / hierbas", "Mandarinas / naranjas", "Manzanas / peras",
      "Plátanos", "Kiwis", "Frutos rojos"
    ]
  },
  {
    key: "pescaderia",
    title: "Pescadería",
    items: [
      "Salmón", "Merluza", "Lubina / dorada", "Gambas peladas", "Mejillones / pulpo"
    ]
  },
  {
    key: "carniceria",
    title: "Carnicería",
    items: [
      "Pechuga / contramuslo pollo", "Pechuga / solomillo pavo",
      "Carne picada / hamburguesas", "Filete de ternera",
      "Jamón serrano", "Pechuga de pavo ≥90%"
    ]
  },
  {
    key: "mercadona",
    title: "Mercadona (Despensa y Lácteos)",
    items: [
      "Huevos L", "Yogur griego natural", "Skyr / yogur proteico",
      "Queso fresco / cottage", "Queso feta / rallado", "Leche / bebida almendra",
      "Atún / caballa natural", "Lentejas cocidas", "Garbanzos cocidos", "Alubias cocidas",
      "Arroz integral / quinoa", "Ñoquis", "Pan 100% integral", "Tortillas integrales",
      "Copos de avena", "Pimientos asados", "Pisto natural / tomate triturado",
      "Hummus", "Encurtidos / aceitunas / gildas", "Maíz para palomitas",
      "Frutos secos naturales", "Aceite de oliva (AOVE)", "Vinagre / especias / pimentón",
      "Café / infusiones"
    ]
  }
];

let shopNeedSet = new Set(); // key: "storeKey::itemName"
let shopCustomItems = [];    // [{ store: "mercadona", name: "..." }]
let shopOnlyMarked = false;
let shopSaveTimer = null;
let shopDirty = false;
let shopResetArmed = false;
let shopResetTimer = null;

function shopId(storeKey, name) {
  return storeKey + "::" + name;
}

function syncShopFromData() {
  if (shopDirty) return;
  shopNeedSet = new Set();
  shopCustomItems = [];
  const extras = (appData && appData.extras) || [];

  const extraRow = extras.find((it) => it.category === "Compra" && it.detail === "Productos extra");
  if (extraRow && extraRow.value && extraRow.value !== "—") {
    String(extraRow.value).split("|").forEach((part) => {
      const idx = part.indexOf(":");
      if (idx <= 0) return;
      const st = part.slice(0, idx).trim();
      const nm = part.slice(idx + 1).trim();
      if (st && nm) shopCustomItems.push({ store: st, name: nm });
    });
  }

  const needRow = extras.find((it) => it.category === "Compra" && it.detail === "Falta por comprar");
  if (needRow && needRow.value && needRow.value !== "—" && needRow.value !== "Todo comprado") {
    const titleToKey = {};
    SHOP_STORES.forEach((s) => {
      titleToKey[s.key] = s.key;
      titleToKey[s.title.replace(/^[^\wÁÉÍÓÚÑ]+/i, "").split("(")[0].trim().toLowerCase()] = s.key;
    });
    String(needRow.value).split("|").forEach((seg) => {
      const idx = seg.indexOf(":");
      if (idx <= 0) return;
      const rawStore = seg.slice(0, idx).trim().toLowerCase();
      const storeKey = titleToKey[rawStore] || "mercadona";
      seg.slice(idx + 1).split(",").forEach((nm) => {
        const clean = nm.trim();
        if (clean) shopNeedSet.add(shopId(storeKey, clean));
      });
    });
  }
}

function serializeShopNeed() {
  const parts = [];
  SHOP_STORES.forEach((st) => {
    const allNames = st.items.concat(shopCustomItems.filter((c) => c.store === st.key).map((c) => c.name));
    const marked = allNames.filter((nm) => shopNeedSet.has(shopId(st.key, nm)));
    if (marked.length) {
      const shortName = st.title.replace(/^[^\wÁÉÍÓÚÑ]+/i, "").split("(")[0].trim();
      parts.push(shortName + ": " + marked.join(", "));
    }
  });
  return parts.length ? parts.join(" | ") : "Todo comprado";
}

function serializeShopCustom() {
  return shopCustomItems.length
    ? shopCustomItems.map((c) => c.store + ":" + c.name).join(" | ")
    : "—";
}

function scheduleSaveShop() {
  shopDirty = true;
  clearTimeout(shopSaveTimer);
  setSync("saving", "Guardando compra en Drive...");
  shopSaveTimer = setTimeout(async () => {
    try {
      appData = await apiPost({
        action: "saveExtra",
        date: "Despensa",
        category: "Compra",
        detail: "Falta por comprar",
        value: serializeShopNeed()
      });
      shopDirty = false;
      setSync("", "Sincronizado con Drive");
    } catch (err) {
      shopDirty = false;
      setSync("error", err.message);
    }
  }, 600);
}

async function saveShopCustomAndNeed() {
  shopDirty = true;
  clearTimeout(shopSaveTimer);
  setSync("saving", "Guardando producto en Drive...");
  try {
    await apiPost({
      action: "saveExtra",
      date: "Despensa",
      category: "Compra",
      detail: "Productos extra",
      value: serializeShopCustom()
    });
    appData = await apiPost({
      action: "saveExtra",
      date: "Despensa",
      category: "Compra",
      detail: "Falta por comprar",
      value: serializeShopNeed()
    });
    shopDirty = false;
    setSync("", "Sincronizado con Drive");
    renderShop();
  } catch (err) {
    shopDirty = false;
    setSync("error", err.message);
  }
}

function renderShop() {
  const totalMarked = shopNeedSet.size;

  // Update top badge & counter
  const topBadge = document.getElementById("top-shop-count");
  if (topBadge) {
    topBadge.textContent = String(totalMarked);
    topBadge.classList.toggle("hidden", totalMarked === 0);
  }
  const pill = document.getElementById("shop-count-pill");
  if (pill) {
    pill.textContent = totalMarked === 1 ? "1 producto marcado" : totalMarked + " productos marcados";
  }

  const filterTxt = (document.getElementById("shop-filter")?.value || "").trim().toLowerCase();
  const onlyBtn = document.getElementById("btn-shop-only-marked");
  if (onlyBtn) {
    onlyBtn.textContent = shopOnlyMarked ? "✓ Solo marcados (ver todos)" : "Ver solo marcados";
    onlyBtn.style.background = shopOnlyMarked ? "var(--primary-pale)" : "";
  }

  const container = document.getElementById("shop-stores-list");
  if (!container) return;
  container.innerHTML = "";

  SHOP_STORES.forEach((st) => {
    const customs = shopCustomItems.filter((c) => c.store === st.key).map((c) => c.name);
    const combined = st.items.map((n) => ({ name: n, custom: false }))
      .concat(customs.map((n) => ({ name: n, custom: true })));

    const visible = combined.filter((it) => {
      if (filterTxt && !it.name.toLowerCase().includes(filterTxt)) return false;
      if (shopOnlyMarked && !shopNeedSet.has(shopId(st.key, it.name))) return false;
      return true;
    });

    if (!visible.length && (filterTxt || shopOnlyMarked)) return;

    const markedInStore = combined.filter((it) => shopNeedSet.has(shopId(st.key, it.name))).length;
    const card = document.createElement("div");
    card.className = "shop-store-card";
    card.innerHTML =
      '<div class="shop-store-head">' +
        '<span class="shop-store-title">' + esc(st.title) + '</span>' +
        '<span class="badge ' + (markedInStore ? 'badge-soft' : '') + '" style="' + (markedInStore ? '' : 'color:var(--muted);') + '">' +
          (markedInStore ? markedInStore + ' falta' + (markedInStore === 1 ? '' : 'n') : 'Completo') +
        '</span>' +
      '</div>' +
      '<div class="shop-chips"></div>';

    const chipsWrap = card.querySelector(".shop-chips");
    visible.forEach((it) => {
      const id = shopId(st.key, it.name);
      const isNeed = shopNeedSet.has(id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-chip" + (isNeed ? " need" : "");
      btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:5px;">' + (isNeed ? ico('shop', 13) + ' ' : '') + esc(it.name) + '</span>' +
        (it.custom ? '<span class="rm-custom" title="Quitar producto personalizado">✕</span>' : '');
      btn.onclick = (ev) => {
        if (it.custom && ev.target.classList.contains("rm-custom")) {
          ev.stopPropagation();
          shopCustomItems = shopCustomItems.filter((c) => !(c.store === st.key && c.name === it.name));
          shopNeedSet.delete(id);
          renderShop();
          saveShopCustomAndNeed();
          return;
        }
        if (shopNeedSet.has(id)) shopNeedSet.delete(id);
        else shopNeedSet.add(id);
        renderShop();
        scheduleSaveShop();
      };
      chipsWrap.appendChild(btn);
    });
    container.appendChild(card);
  });

  if (!container.children.length) {
    container.innerHTML = '<div class="card" style="text-align:center;color:var(--muted);font-size:13px;">No hay productos que coincidan con ese filtro.</div>';
  }
}

function buildWhatsAppShoppingText() {
  const lines = ["*Lista de la compra*"];
  let count = 0;
  SHOP_STORES.forEach((st) => {
    const customs = shopCustomItems.filter((c) => c.store === st.key).map((c) => c.name);
    const allNames = st.items.concat(customs);
    const marked = allNames.filter((nm) => shopNeedSet.has(shopId(st.key, nm)));
    if (marked.length) {
      lines.push("");
      lines.push("*" + st.title + "*");
      marked.forEach((nm) => { lines.push("• " + nm); count++; });
    }
  });
  return { text: lines.join("\n"), count };
}

document.getElementById("btn-top-shop").onclick = () => switchTab("shop");
document.getElementById("shop-filter").oninput = () => renderShop();
document.getElementById("btn-shop-only-marked").onclick = () => {
  shopOnlyMarked = !shopOnlyMarked;
  renderShop();
};

async function copyShopList() {
  const { text, count } = buildWhatsAppShoppingText();
  if (!count) {
    showToast("Marca primero algún producto que falte");
    return;
  }
  document.getElementById("shop-wa-pre").textContent = text;
  document.getElementById("shop-wa-box").classList.remove("hidden");
  try {
    await navigator.clipboard.writeText(text);
    showToast("¡Lista copiada! Lista para pegar en WhatsApp");
  } catch {
    showToast("Lista generada abajo · Pulsa Copiar");
  }
}

document.getElementById("btn-shop-generate").onclick = copyShopList;
document.getElementById("btn-shop-copy-again").onclick = copyShopList;
document.getElementById("btn-shop-close-wa").onclick = () => {
  document.getElementById("shop-wa-box").classList.add("hidden");
};

document.getElementById("btn-shop-reset").onclick = () => {
  const btn = document.getElementById("btn-shop-reset");
  if (!shopNeedSet.size) {
    showToast("La lista ya está limpia ✓");
    return;
  }
  if (!shopResetArmed) {
    shopResetArmed = true;
    btn.innerHTML = ico("warning", 14) + " ¿Desmarcar todo?";
    clearTimeout(shopResetTimer);
    shopResetTimer = setTimeout(() => {
      shopResetArmed = false;
      btn.textContent = "↺ Reiniciar lista";
    }, 4000);
    return;
  }
  shopResetArmed = false;
  clearTimeout(shopResetTimer);
  btn.textContent = "↺ Reiniciar lista";
  shopNeedSet.clear();
  shopOnlyMarked = false;
  document.getElementById("shop-wa-box").classList.add("hidden");
  renderShop();
  scheduleSaveShop();
  showToast("Lista reiniciada (todo comprado)");
};

document.getElementById("shop-add-form").onsubmit = (e) => {
  e.preventDefault();
  const nm = document.getElementById("shop-new-name").value.trim().replace(/[|:]/g, " ");
  const st = document.getElementById("shop-new-store").value;
  if (!nm) return;
  const storeObj = SHOP_STORES.find((s) => s.key === st);
  const existsDefault = storeObj && storeObj.items.some((x) => x.toLowerCase() === nm.toLowerCase());
  const existsCustom = shopCustomItems.some((c) => c.store === st && c.name.toLowerCase() === nm.toLowerCase());
  if (!existsDefault && !existsCustom) {
    shopCustomItems.push({ store: st, name: nm });
  }
  shopNeedSet.add(shopId(st, nm));
  document.getElementById("shop-new-name").value = "";
  renderShop();
  saveShopCustomAndNeed();
  showToast("Añadido y marcado: " + nm);
};

// =========================================================================
// Progressive Meditation Studio ("🧘 Meditar · 3 → 5 → 7 → 10 → 15 → 20 min")
// =========================================================================
const MED_LEVELS = [
  { level: 1, min: 3,  unlockAt: 0,  nextAt: 5,  tag: "Hábito" },
  { level: 2, min: 5,  unlockAt: 5,  nextAt: 10, tag: "Ritmo" },
  { level: 3, min: 7,  unlockAt: 10, nextAt: 15, tag: "Quietud" },
  { level: 4, min: 10, unlockAt: 15, nextAt: 22, tag: "Foco" },
  { level: 5, min: 15, unlockAt: 22, nextAt: 30, tag: "Profundo" },
  { level: 6, min: 20, unlockAt: 30, nextAt: 45, tag: "Océano" }
];

const MED_STYLES = {
  rinchen: {
    name: "Calma Mental (Lama Rinchen)",
    short: "Calma Mental",
    guide: [
      { t: "1. Postura cómoda", b: "Espalda erguida sin rigidez, pies apoyados en el suelo, hombros sueltos y mandíbula floja." },
      { t: "2. Tu ancla suave", b: "Siente el aire fresco entrando y saliendo por la nariz o el abdomen subiendo y bajando." },
      { t: "3. Si te distraes", b: "¡Enhorabuena por darte cuenta! Sonríe por dentro, suelta el pensamiento y vuelve suave a la respiración." }
    ],
    cues: [
      { at: 0.00, title: "Paso 1 · Aterrizar", text: "Apoya los pies, suelta los hombros y haz dos exhalaciones largas. No tienes que resolver nada durante estos minutos." },
      { at: 0.18, title: "Paso 2 · Ancla en la respiración", text: "Lleva una atención suave al aire entrando y saliendo. Sin forzar el ritmo: solo acompaña cada respiración." },
      { at: 0.55, title: "Paso 3 · El músculo de volver", text: "Si la mente salta a tareas o pensamientos, obsérvalo con cariño como una nube que pasa y vuelve a sentir el aire." },
      { at: 0.85, title: "Paso 4 · Cierre con gratitud", text: "Suelta incluso el intento de meditar. Quédate sintiendo el cuerpo sereno y agradece haberte regalado esta pausa." }
    ]
  },
  lynch: {
    name: "Sin Esfuerzo · Mantra (David Lynch)",
    short: "Sin Esfuerzo",
    guide: [
      { t: "1. Soltar el esfuerzo", b: "Cierra los ojos suavemente 20 segundos antes de empezar. No intentes «concentrarte» ni controlar la mente." },
      { t: "2. Tu palabra-vehículo", b: "Deja sonar mentalmente con total ligereza una palabra neutra: «calma», «paz» o «so-hum»." },
      { t: "3. Bucear hacia dentro", b: "Si vienen pensamientos es normal. Cuando notes que dejaste el sonido, vuelve a dejarlo flotar sin esfuerzo." }
    ],
    cues: [
      { at: 0.00, title: "Paso 1 · Cerrar y soltar", text: "Cierra los ojos suavemente, relaja la frente y los hombros. Deja que la superficie ruidosa del día se quede arriba." },
      { at: 0.16, title: "Paso 2 · Deja flotar tu mantra", text: "Empieza a repetir mentalmente y sin esfuerzo tu palabra suave («calma» o «so-hum»), como un susurro ligero." },
      { at: 0.55, title: "Paso 3 · Océano tranquilo", text: "No empujes los pensamientos ni luches contra ellos. Si te fuiste, simplemente deja volver tu mantra con total suavidad." },
      { at: 0.85, title: "Paso 4 · Volver despacio", text: "Deja ir la palabra mental. Quédate respirando suave con los ojos cerrados unos segundos antes de abrirlos." }
    ]
  },
  nsdr: {
    name: "Escaneo Corporal / NSDR",
    short: "Escaneo NSDR",
    guide: [
      { t: "1. Postura de descarga", b: "Sentada con la espalda apoyada o tumbada cómoda. Ideal para tardes cansadas antes de entrenar." },
      { t: "2. Recorrido corporal", b: "Lleva la atención desde los pies hacia la cabeza, aflojando cada zona en cada exhalación." },
      { t: "3. Sin exigencia", b: "Solo descansa el sistema nervioso. Aunque te quedes en duermevela suave, tu cerebro se recarga igual." }
    ],
    cues: [
      { at: 0.00, title: "Paso 1 · Soltar el peso", text: "Siente el peso de tu cuerpo apoyado. Haz dos exhalaciones largas y deja caer los hombros y la mandíbula." },
      { at: 0.22, title: "Paso 2 · Piernas y cadera", text: "Lleva la atención a los pies, pantorrillas y muslos. Al exhalar, siente cómo se aflojan por completo." },
      { at: 0.55, title: "Paso 3 · Abdomen, pecho y cuello", text: "Suelta la barriga, el pecho, los brazos, el cuello y el entrecejo. Deja que la cara descanse." },
      { at: 0.85, title: "Paso 4 · Despertar fresco", text: "Haz una inhalación profunda, mueve suavemente dedos de manos y pies, y vuelve con la mente más despejada." }
    ]
  }
};

let medSelectedMin = 3;
let medUserPickedMin = false;
let medStyleKey = "rinchen";
let medVoiceOn = false;
let medRunning = false;
let medPaused = false;
let medTotalSec = 180;
let medRemSec = 180;
let medEndMs = 0;
let medInterval = null;
let medLastCueIdx = -1;
let medBreathPhase = "";

function playTibetanBowl(doubleHit) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const hits = doubleHit ? [0, 0.85] : [0];
    hits.forEach((delay) => {
      [220, 440, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const amp = i === 0 ? 0.16 : (i === 1 ? 0.07 : 0.03);
        const t0 = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0.0005, t0);
        gain.gain.exponentialRampToValueAtTime(amp, t0 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0004, t0 + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 2.45);
      });
    });
  } catch {}
}

function speakGentleCue(text) {
  if (!medVoiceOn || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    u.rate = 0.88;
    u.pitch = 0.98;
    u.volume = 0.85;
    window.speechSynthesis.speak(u);
  } catch {}
}

function getMeditationSessions() {
  const extras = (appData && appData.extras) || [];
  return extras
    .filter((it) => it.category === "Meditación" && it.value && it.value !== "—")
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function computeMedLevel(count) {
  let cur = MED_LEVELS[0];
  for (const lv of MED_LEVELS) {
    if (count >= lv.unlockAt) cur = lv;
  }
  return cur;
}

function renderMeditate() {
  const sessions = getMeditationSessions();
  const count = sessions.length;
  const totalMin = sessions.reduce((acc, s) => {
    const m = String(s.value || "").match(/(\d+)/);
    return acc + (m ? Number(m[1]) : 3);
  }, 0);
  const doneToday = sessions.some((s) => s.date === todayKey());
  const curLv = computeMedLevel(count);

  // Update top shortcut button
  const topBtn = document.getElementById("btn-top-meditate");
  if (topBtn) {
    topBtn.innerHTML = ico("meditate", 16) + (doneToday ? " Meditar ✓" : " Meditar");
    topBtn.style.background = doneToday ? "var(--ok-pale)" : "";
    topBtn.style.color = doneToday ? "var(--ok)" : "";
  }

  if (!medUserPickedMin && !medRunning && !medPaused) {
    medSelectedMin = curLv.min;
    medTotalSec = medSelectedMin * 60;
    medRemSec = medTotalSec;
  }

  document.getElementById("med-stats-txt").textContent =
    count + " " + (count === 1 ? "sesión" : "sesiones") + " · " + totalMin + " min de calma";
  document.getElementById("med-stage-badge").textContent =
    "Nivel " + curLv.level + " · " + medSelectedMin + " min" + (doneToday ? " · ✓ Hoy" : "");

  if (!medRunning && !medPaused) {
    document.getElementById("med-clock").textContent = fmtClock(medSelectedMin * 60);
  }

  // Ladder
  const nextLv = MED_LEVELS.find((l) => l.level === curLv.level + 1);
  const pctToNext = nextLv
    ? Math.min(100, Math.round(((count - curLv.unlockAt) / Math.max(1, curLv.nextAt - curLv.unlockAt)) * 100))
    : 100;
  document.getElementById("med-next-goal").textContent = "Nivel " + curLv.level + " · " + curLv.min + " min";
  document.getElementById("med-ladder-sub").textContent = nextLv
    ? "Llevas " + count + " de " + curLv.nextAt + " sesiones para pasar cómodamente a " + nextLv.min + " min (puedes elegir cualquier duración hoy)."
    : "¡Has alcanzado el nivel máximo (20 min)! Disfruta tu práctica diaria a tu ritmo.";
  document.getElementById("med-prog-fill").style.width = pctToNext + "%";

  const ladEl = document.getElementById("med-ladder");
  ladEl.innerHTML = "";
  MED_LEVELS.forEach((lv) => {
    const isDone = count >= lv.nextAt;
    const isSelected = medSelectedMin === lv.min;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "med-step" + (isSelected ? " active" : isDone ? " done" : "");
    btn.innerHTML =
      '<div class="ms-n">Nivel ' + lv.level + '</div>' +
      '<div class="ms-m">' + lv.min + ' min</div>' +
      '<div class="ms-s">' + (isDone ? "✓ Logrado" : lv.level === curLv.level ? "● Tu nivel" : lv.tag) + '</div>';
    btn.onclick = () => {
      if (medRunning) return;
      medUserPickedMin = true;
      medSelectedMin = lv.min;
      medTotalSec = lv.min * 60;
      medRemSec = medTotalSec;
      medPaused = false;
      renderMeditate();
    };
    ladEl.appendChild(btn);
  });

  // Style guide cards
  const stObj = MED_STYLES[medStyleKey] || MED_STYLES.rinchen;
  document.getElementById("med-guide-grid").innerHTML = stObj.guide.map((g) =>
    '<div class="med-guide-box"><strong>' + esc(g.t) + '</strong>' + esc(g.b) + '</div>'
  ).join("");

  if (!medRunning && !medPaused) {
    document.getElementById("med-cue-title").innerHTML = ico("cycle", 15) + " " + esc(stObj.name);
    document.getElementById("med-cue-body").textContent = stObj.cues[0].text;
  }

  // History table
  const tb = document.getElementById("med-history-tbody");
  if (!sessions.length) {
    tb.innerHTML = '<tr><td colspan="2" style="color:var(--muted);text-align:center;padding:14px;">Tu primera sesión de 3 minutos aparecerá aquí y en tu Excel de Google Drive.</td></tr>';
  } else {
    tb.innerHTML = sessions.slice(0, 14).map((s) =>
      '<tr><td><b>' + esc(s.date) + '</b></td><td>' + esc(s.value) + '</td></tr>'
    ).join("");
  }
}

function tickMeditation() {
  const rem = (medEndMs - Date.now()) / 1000;
  if (rem <= 0) {
    finishMeditation();
    return;
  }
  medRemSec = rem;
  document.getElementById("med-clock").textContent = fmtClock(rem);

  // Breathing orb pacing (4s inhale + 6s exhale = 10s calm parasympathetic cycle)
  const elapsed = medTotalSec - rem;
  const cyclePos = elapsed % 10;
  const orb = document.getElementById("med-orb");
  const nextPhase = cyclePos < 4 ? "inhale" : "exhale";
  if (nextPhase !== medBreathPhase) {
    medBreathPhase = nextPhase;
    orb.classList.toggle("inhale", nextPhase === "inhale");
    orb.classList.toggle("exhale", nextPhase === "exhale");
    document.getElementById("med-breath-cue").textContent = nextPhase === "inhale" ? "INHALA SUAVE" : "EXHALA LENTO";
  }

  // Evolving guided prompts based on % progress
  const frac = Math.max(0, Math.min(1, elapsed / medTotalSec));
  const stObj = MED_STYLES[medStyleKey] || MED_STYLES.rinchen;
  let cueIdx = 0;
  for (let i = 0; i < stObj.cues.length; i++) {
    if (frac >= stObj.cues[i].at) cueIdx = i;
  }
  if (cueIdx !== medLastCueIdx) {
    medLastCueIdx = cueIdx;
    const cue = stObj.cues[cueIdx];
    document.getElementById("med-cue-title").textContent = cue.title;
    document.getElementById("med-cue-body").textContent = cue.text;
    speakGentleCue(cue.text);
  }
}

function startMeditation() {
  if (!medPaused) {
    medTotalSec = medSelectedMin * 60;
    medRemSec = medTotalSec;
    medLastCueIdx = -1;
    playTibetanBowl(false);
  }
  medRunning = true;
  medPaused = false;
  medBreathPhase = "";
  medEndMs = Date.now() + medRemSec * 1000;

  document.getElementById("med-btn-start").classList.add("hidden");
  document.getElementById("med-btn-pause").classList.remove("hidden");
  document.getElementById("med-btn-reset").classList.remove("hidden");
  clearInterval(medInterval);
  tickMeditation();
  medInterval = setInterval(tickMeditation, 250);
}

function pauseMeditation() {
  if (!medRunning) return;
  medRunning = false;
  medPaused = true;
  clearInterval(medInterval);
  medInterval = null;
  document.getElementById("med-orb").classList.remove("inhale", "exhale");
  document.getElementById("med-breath-cue").textContent = "EN PAUSA";
  document.getElementById("med-btn-start").textContent = "▶ Continuar";
  document.getElementById("med-btn-start").classList.remove("hidden");
  document.getElementById("med-btn-pause").classList.add("hidden");
}

function resetMeditation() {
  medRunning = false;
  medPaused = false;
  clearInterval(medInterval);
  medInterval = null;
  medLastCueIdx = -1;
  medBreathPhase = "";
  medTotalSec = medSelectedMin * 60;
  medRemSec = medTotalSec;
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch {} }
  document.getElementById("med-orb").classList.remove("inhale", "exhale");
  document.getElementById("med-breath-cue").textContent = "LISTA";
  document.getElementById("med-clock").textContent = fmtClock(medTotalSec);
  document.getElementById("med-btn-start").textContent = "▶ Empezar sesión";
  document.getElementById("med-btn-start").classList.remove("hidden");
  document.getElementById("med-btn-pause").classList.add("hidden");
  document.getElementById("med-btn-reset").classList.add("hidden");
  renderMeditate();
}

async function logMeditationSession(minutes, styleKey) {
  const stObj = MED_STYLES[styleKey] || MED_STYLES.rinchen;
  const val = minutes + " min · " + stObj.short;
  setSync("saving", "Guardando meditación en Drive...");
  try {
    appData = await apiPost({
      action: "saveExtra",
      date: todayKey(),
      category: "Meditación",
      detail: "Sesión",
      value: val
    });
    medUserPickedMin = false;
    setSync("", "Sincronizado con Drive");
    showToast("¡Sesión de " + minutes + " min guardada en tu Drive!");
    renderAll();
  } catch (err) {
    setSync("error", err.message);
  }
}

function finishMeditation() {
  medRunning = false;
  medPaused = false;
  clearInterval(medInterval);
  medInterval = null;
  document.getElementById("med-orb").classList.remove("inhale", "exhale");
  document.getElementById("med-clock").textContent = "00:00";
  document.getElementById("med-breath-cue").textContent = "COMPLETADA";
  document.getElementById("med-cue-title").innerHTML = ico("spark", 15) + " ¡Sesión completada!";
  document.getElementById("med-cue-body").textContent = "Tómate 20–30 segundos respirando suave antes de levantarte. Ya lo he guardado en tu Excel de Google Drive.";
  document.getElementById("med-btn-start").textContent = "▶ Repetir sesión";
  document.getElementById("med-btn-start").classList.remove("hidden");
  document.getElementById("med-btn-pause").classList.add("hidden");
  document.getElementById("med-btn-reset").classList.remove("hidden");
  playTibetanBowl(true);
  if (navigator.vibrate) { try { navigator.vibrate([150, 120, 150]); } catch {} }
  speakGentleCue("Sesión completada. Tómate unos segundos respirando suave antes de abrir los ojos.");
  logMeditationSession(medSelectedMin, medStyleKey);
}

document.getElementById("btn-top-meditate").onclick = () => switchTab("meditate");
const btnTopVida = document.getElementById("btn-top-vida");
if (btnTopVida) btnTopVida.onclick = () => switchTab("vida");

window.BienestarApp = {
  getAppData: () => appData,
  setAppData: (d) => {
    appData = d;
    syncExtrasFromData();
    renderAll();
  },
  getNextWeek: () => (nextPending && nextPending.week) || curWeek || 1,
  apiPost,
  setSync,
  showToast,
  switchTab,
  todayKey,
  esc,
  buildRingSVG,
  parseLocalDate,
  formattedSpanishDate,
  openQuickCalm: () => {
    medUserPickedMin = true;
    medSelectedMin = 3;
    medTotalSec = 180;
    medRemSec = 180;
    medPaused = false;
    medStyleKey = "rinchen";
    switchTab("meditate");
    renderMeditate();
    showToast("3 minutos de calma listos para ti");
  }
};
document.getElementById("med-btn-start").onclick = startMeditation;
document.getElementById("med-btn-pause").onclick = pauseMeditation;
document.getElementById("med-btn-reset").onclick = resetMeditation;
document.getElementById("med-btn-voice").onclick = () => {
  medVoiceOn = !medVoiceOn;
  const b = document.getElementById("med-btn-voice");
  b.innerHTML = medVoiceOn ? ico("volume", 15) + " Voz guía activa" : ico("mute", 15) + " Solo campana";
  b.classList.toggle("active", medVoiceOn);
  showToast(medVoiceOn ? "Indicaciones habladas activadas" : "Solo campana tibetana");
};
document.getElementById("med-btn-log-manual").onclick = () => {
  logMeditationSession(medSelectedMin, medStyleKey);
};
document.querySelectorAll(".med-style-btn").forEach((b) => {
  b.onclick = () => {
    medStyleKey = b.dataset.mstyle;
    document.querySelectorAll(".med-style-btn").forEach((x) => x.classList.toggle("active", x === b));
    medLastCueIdx = -1;
    renderMeditate();
  };
});

// Night / Day Chill Mode buttons
["btn-night-toggle", "sb-night"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.onclick = toggleNightMode;
});
document.querySelectorAll(".mode-opt").forEach((el) => {
  el.onclick = () => {
    const m = el.dataset.mode === "night" ? "night" : "day";
    applyNightMode(m);
    showToast(m === "night" ? "Modo Noche chill activado" : "Modo Día activado");
  };
});

// Service Worker with automatic fresh-version reload
let swRegRef = null;
if ("serviceWorker" in navigator) {
  let reloadedForSw = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadedForSw) return;
    reloadedForSw = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        swRegRef = reg;
        try { reg.update(); } catch {}
      })
      .catch(() => {});
  });
}

// Boot
(function boot() {
  if (window.celHydrate) window.celHydrate(document);
  applyTheme(localStorage.getItem(STORAGE_THEME) || "editorial");
  applyNightMode(localStorage.getItem(STORAGE_MODE) || "day");
  initSelectors();

  const params = new URLSearchParams(window.location.search);
  const apiParam = params.get("api");
  const libParam = params.get("lib");
  let shouldCleanUrl = false;

  if (apiParam && apiParam.startsWith("https://script.google.com/")) {
    document.getElementById("cfg-url").value = apiParam;
    shouldCleanUrl = true;
  }
  if (libParam) {
    try {
      let b64 = libParam.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const jsonStr = new TextDecoder("utf-8").decode(bytes);
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed) && parsed.length) {
        sessionStorage.setItem("bienestar_pending_lib", JSON.stringify(parsed));
      }
    } catch {}
    shouldCleanUrl = true;
  }
  if (shouldCleanUrl && window.history && window.history.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const cfg = getConfig();
  if (cfg.url && cfg.pin) {
    showApp();
    loadData().then(() => importPendingLibraryLinks());
  } else {
    showSetup("");
  }
})();

