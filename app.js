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
  { id: "Creatina", icon: "💊", label: "Creatina" },
  { id: "Magnesio", icon: "🌿", label: "Magnesio" },
  { id: "Vitamina B12", icon: "⚡", label: "Vit. B12" },
  { id: "Omega-3", icon: "🐟", label: "Omega-3" },
  { id: "Sueño reparador", icon: "🌙", label: "Buen sueño" },
  { id: "Luz solar", icon: "☀️", label: "Luz solar" }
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
let curMood = "💛 Autocuidado";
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

function applyTheme(theme) {
  const t = THEME_META[theme] ? theme : "editorial";
  if (t === "editorial") {
    document.body.removeAttribute("data-theme");
  } else {
    document.body.setAttribute("data-theme", t);
  }
  localStorage.setItem(STORAGE_THEME, t);
  const meta = document.getElementById("meta-theme-color");
  if (meta) meta.setAttribute("content", THEME_META[t]);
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
}

function switchTab(tabName) {
  document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === "tab-" + tabName);
  });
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
}

async function loadData() {
  setSync("saving", "Sincronizando Drive...");
  try {
    appData = await apiGet();
    detectNextPending();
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
function renderAll() {
  if (!appData) return;
  const meta = appData.meta || {};
  if (meta.title) document.title = meta.title;

  if (meta.sheetUrl) {
    ["btn-open-sheet", "sb-sheet-link", "modal-sheet-link"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.href = meta.sheetUrl; el.classList.remove("hidden"); }
    });
  }

  renderOverview();
  renderGym();
  renderBody();
  renderSteps();
  renderDiary();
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
  document.getElementById("wk-strip-title").textContent = "🏋️ Semana " + (activeWk < 10 ? "0" + activeWk : activeWk) + " · Fuerza";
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
    btn.innerHTML = '<span>' + h.icon + ' ' + esc(h.label) + '</span><span>' + (isOn ? '✓' : '○') + '</span>';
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
  document.getElementById("week-badge").textContent = "Objetivo: 3×" + repsTarget + (bump ? " · ⬆ ¡Sube peso!" : "");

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
    const btn = document.createElement("button");
    btn.className = "block-pill" + (key === curBlock ? " active" : "");
    btn.innerHTML =
      '<div class="bt"><span>' + esc(meta.name) + '</span><span>' + (done >= 4 ? "✓" : done + "/6") + '</span></div>' +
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
    const card = document.createElement("div");
    card.className = "ex-card" + (isDone ? " done" : isExp ? " express" : "");
    card.innerHTML =
      '<div class="ex-top">' +
        '<div class="ex-info">' +
          '<div class="ex-title-row"><span class="ex-num">' + (idx + 1) + '</span><span class="ex-name">' + esc(ex.name) + '</span></div>' +
          '<div class="ex-sub">' + esc(t.m) + (ex.date ? ' · ✓ ' + esc(ex.date) : '') + '</div>' +
        '</div>' +
        '<div class="ex-actions">' +
          '<div class="wt-box">' +
            '<button class="wt-btn w-dec" aria-label="Bajar peso">−</button>' +
            '<div class="wt-val"><div class="wt-kg">' + esc(String(ex.weight).replace(".", ",")) + ' kg</div><div class="wt-reps">3 × ' + esc(ex.reps[0]) + '</div></div>' +
            '<button class="wt-btn w-inc" aria-label="Subir peso">+</button>' +
          '</div>' +
          '<button class="st-btn' + (isDone ? ' done' : isExp ? ' express' : '') + '">' + (isDone ? '✓ Hecho' : isExp ? '⚡ Express' : '○ Pendiente') + '</button>' +
        '</div>' +
      '</div>' +
      '<details class="tech"><summary>📖 Ver ajuste y técnica rápida</summary>' +
        '<div class="tech-grid">' +
          '<div class="tech-box"><strong>Ajuste</strong>' + esc(t.s) + '</div>' +
          '<div class="tech-box"><strong style="color:var(--err);">❌ Evita</strong>' + esc(t.e) + '</div>' +
          '<div class="tech-box"><strong style="color:var(--ok);">✅ Señal de éxito</strong>' + esc(t.o) + '</div>' +
        '</div>' +
      '</details>';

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
// Event Listeners
// =========================================================================
document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.tab);
});

document.querySelectorAll(".hub-tile[data-jump]").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.jump);
});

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

document.getElementById("btn-refresh").onclick = () => loadData();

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
    showToast("💛 Guardado en tu diario");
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
  btn.textContent = "⏳ Conectando con tu Drive...";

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
    btn.textContent = "🔗 Conectar con mi Google Drive";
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
    showToast("🎨 Estilo actualizado");
  };
});
document.getElementById("btn-copy-device-link").onclick = async () => {
  const cfg = getConfig();
  const base = window.location.origin + window.location.pathname;
  const shareUrl = base + "?api=" + encodeURIComponent(cfg.url);
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("📋 Enlace copiado (solo te pedirá tu PIN)");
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
    showToast("🎉 ¡App instalada!");
    document.getElementById("btn-install").classList.add("hidden");
  }
  deferredInstallPrompt = null;
};
window.addEventListener("appinstalled", () => {
  document.getElementById("btn-install").classList.add("hidden");
});

// Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Boot
(function boot() {
  applyTheme(localStorage.getItem(STORAGE_THEME) || "editorial");
  initSelectors();

  const params = new URLSearchParams(window.location.search);
  const apiParam = params.get("api");
  if (apiParam && apiParam.startsWith("https://script.google.com/")) {
    document.getElementById("cfg-url").value = apiParam;
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  const cfg = getConfig();
  if (cfg.url && cfg.pin) {
    showApp();
    loadData();
  } else {
    showSetup("");
  }
})();
