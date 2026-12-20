// =========================================================================
// MI CUADERNO DE BIENESTAR — PWA Client (Zero personal data stored in repo)
// =========================================================================

const STORAGE_URL = "bienestar_api_url";
const STORAGE_PIN = "bienestar_api_pin";
const STORAGE_THEME = "bienestar_theme";

const THEME_COLORS = {
  sage: "#2F5D50",
  coral: "#E05A7A",
  ocean: "#2B627A"
};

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
let deferredInstallPrompt = null;

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getConfig() {
  return {
    url: (localStorage.getItem(STORAGE_URL) || "").trim(),
    pin: (localStorage.getItem(STORAGE_PIN) || "").trim()
  };
}

function applyTheme(theme) {
  const t = THEME_COLORS[theme] ? theme : "sage";
  if (t === "sage") {
    document.body.removeAttribute("data-theme");
  } else {
    document.body.setAttribute("data-theme", t);
  }
  localStorage.setItem(STORAGE_THEME, t);
  const meta = document.getElementById("meta-theme-color");
  if (meta) meta.setAttribute("content", THEME_COLORS[t]);
  document.querySelectorAll(".theme-opt").forEach((el) => {
    el.classList.toggle("active", el.dataset.theme === t);
  });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

function setSync(state, msg) {
  const el = document.getElementById("sync-pill");
  el.className = "sync-pill " + (state || "");
  el.textContent = msg;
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
  document.querySelectorAll(".tab-btn, .bnav-btn").forEach((b) => {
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

async function loadData() {
  setSync("saving", "⏳ Sincronizando con Drive...");
  try {
    appData = await apiGet();
    setSync("", "✓ Sincronizado con tu Drive");
    renderAll();
  } catch (err) {
    setSync("error", "⚠️ " + err.message);
    if (String(err.message).toLowerCase().includes("pin")) {
      showSetup(err.message);
    }
  }
}

// =========================================================================
// Renderers
// =========================================================================
function renderAll() {
  if (!appData) return;
  const meta = appData.meta || {};
  if (meta.title) {
    document.getElementById("hdr-title").textContent = "🌿 " + meta.title;
    document.title = meta.title;
  }
  if (meta.kicker) document.getElementById("hdr-kicker").textContent = meta.kicker;
  if (meta.subtitle) document.getElementById("hdr-sub").textContent = meta.subtitle;

  if (meta.sheetUrl) {
    const btnS = document.getElementById("btn-open-sheet");
    const modS = document.getElementById("modal-sheet-link");
    btnS.href = meta.sheetUrl;
    btnS.classList.remove("hidden");
    modS.href = meta.sheetUrl;
    modS.classList.remove("hidden");
  }

  document.getElementById("hdr-sessions").textContent = (appData.completedSessions || 0) + " / 48";
  document.getElementById("hdr-const").textContent = (appData.constancia || 90) + " / 100";

  renderGym();
  renderBody();
  renderSteps();
  renderDiary();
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
  setSync("saving", "⏳ Guardando en Drive...");
  try {
    appData = await apiPost({
      action: "saveExercise",
      blockKey,
      rowNum,
      status: newStatus,
      weight: newWeight
    });
    setSync("", "✓ Guardado en tu Drive");
    renderAll();
  } catch (err) {
    setSync("error", "⚠️ " + err.message);
  }
}

function renderBody() {
  const logs = appData.bodyLogs || [];
  const goalW = (appData.meta && appData.meta.goalWeight) || 66;
  document.getElementById("b-goal-sub").textContent = "Meta: " + String(goalW).replace(".", ",") + " kg";

  if (logs.length) {
    const last = logs[logs.length - 1];
    document.getElementById("b-weight").textContent = String(last.weight).replace(".", ",") + " kg";
    document.getElementById("b-muscle").textContent = last.muscle ? String(last.muscle).replace(".", ",") + " kg" : "—";
    document.getElementById("b-imc").textContent = last.imc ? String(last.imc).replace(".", ",") : "—";
  }
  document.getElementById("b-waist").textContent = appData.latestWaist
    ? String(appData.latestWaist).replace(".", ",") + " cm"
    : "—";

  const tb = document.getElementById("body-tbody");
  tb.innerHTML = logs.map((l) =>
    "<tr><td><b>" + esc(l.date) + "</b></td><td><b>" + esc(String(l.weight).replace(".", ",")) + " kg</b></td>" +
    "<td>" + (l.muscle ? esc(String(l.muscle).replace(".", ",")) + " kg" : "—") + "</td>" +
    "<td>" + (l.fat ? esc(String(l.fat).replace(".", ",")) + " %" : "—") + "</td>" +
    "<td>" + (l.water ? esc(String(l.water).replace(".", ",")) + " %" : "—") + "</td>" +
    "<td style='color:var(--muted);'>" + esc(l.note) + "</td></tr>"
  ).join("");

  const W = 560, H = 165, pL = 38, pR = 24, pT = 18, pB = 26;
  const weights = logs.map((l) => l.weight).filter((w) => w > 0);
  const minY = Math.min(goalW - 1, ...(weights.length ? weights : [goalW])) ;
  const maxY = Math.max(goalW + 3, ...(weights.length ? weights : [goalW + 6])) + 1;
  const yFor = (v) => pT + ((maxY - v) / (maxY - minY)) * (H - pT - pB);
  const n = Math.max(logs.length, 2);
  const xFor = (i) => pL + (i / (n - 1)) * (W - pL - pR);
  const pts = logs.map((l, i) => xFor(i).toFixed(1) + "," + yFor(l.weight).toFixed(1)).join(" ");
  const lineCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#2F5D50";
  const dots = logs.map((l, i) =>
    '<circle cx="' + xFor(i).toFixed(1) + '" cy="' + yFor(l.weight).toFixed(1) + '" r="5" fill="' + lineCol + '"/>' +
    '<text x="' + xFor(i).toFixed(1) + '" y="' + (yFor(l.weight) - 9).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1F2B29">' + esc(String(l.weight).replace(".", ",")) + '</text>' +
    '<text x="' + xFor(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11.5" fill="#5C6B68">' + esc(l.date) + '</text>'
  ).join("");
  const gy = yFor(goalW);
  document.getElementById("weight-svg").innerHTML =
    '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;min-width:300px;height:auto;">' +
    '<line x1="' + pL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + gy.toFixed(1) + '" stroke="#1E7A4C" stroke-width="1.5" stroke-dasharray="5,4"/>' +
    '<text x="' + (W - pR) + '" y="' + (gy - 5).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="#1E7A4C">Meta ' + esc(String(goalW).replace(".", ",")) + ' kg</text>' +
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
  const primCol = getComputedStyle(document.body).getPropertyValue("--primary").trim() || "#2F5D50";
  const bars = filled.map((wk, i) => {
    const x = pL + gap + i * (barW + gap);
    const y = yFor(Math.min(wk.avg, maxY));
    const h = (H - pB) - y;
    const col = wk.avg >= stepGoal ? "#1E7A4C" : primCol;
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="7" fill="' + col + '"/>' +
      '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1F2B29">' + wk.avg.toLocaleString("es-ES") + '</text>' +
      '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11" fill="#5C6B68">' + esc(wk.label) + '</text>';
  }).join("");
  const gy = yFor(stepGoal);
  document.getElementById("steps-svg").innerHTML =
    '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;min-width:300px;height:auto;">' +
    '<line x1="' + pL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + gy.toFixed(1) + '" stroke="#1E7A4C" stroke-width="1.5" stroke-dasharray="5,4"/>' +
    '<text x="' + (W - pR) + '" y="' + (gy - 5).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="#1E7A4C">Meta ' + stepGoal.toLocaleString("es-ES") + '/día</text>' + bars + '</svg>';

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
// Event Listeners & Boot
// =========================================================================
document.querySelectorAll(".tab-btn, .bnav-btn").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.tab);
});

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
  setSync("saving", "⏳ Guardando medición...");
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
    setSync("", "✓ Medición guardada en Drive");
    showToast("✓ Medición guardada");
    renderAll();
  } catch (err) {
    setSync("error", "⚠️ " + err.message);
  }
};

document.getElementById("btn-save-steps").onclick = async () => {
  const wk = (appData.stepWeeks || [])[curStepIdx];
  if (!wk) return;
  const arr = [];
  for (let i = 0; i < 7; i++) arr.push(document.getElementById("st-d-" + i).value);
  setSync("saving", "⏳ Guardando pasos...");
  try {
    appData = await apiPost({ action: "saveSteps", rowNum: wk.row, days: arr });
    setSync("", "✓ Pasos guardados en Drive");
    showToast("✓ Pasos guardados");
    renderAll();
  } catch (err) {
    setSync("error", "⚠️ " + err.message);
  }
};

document.getElementById("btn-save-diary").onclick = async () => {
  const txt = document.getElementById("diary-text").value.trim();
  if (!txt) return;
  const wk = Number(document.getElementById("diary-week").value);
  setSync("saving", "⏳ Guardando reflexión...");
  try {
    appData = await apiPost({ action: "saveDiary", weekNum: wk, mood: curMood, text: txt });
    document.getElementById("diary-text").value = "";
    setSync("", "✓ Reflexión guardada en Drive");
    showToast("💛 Guardado en tu diario");
    renderAll();
  } catch (err) {
    setSync("error", "⚠️ " + err.message);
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
    showApp();
    setSync("", "✓ Sincronizado con tu Drive");
    renderAll();
  } catch (err) {
    errBox.textContent = "No se pudo conectar: " + err.message + ". Comprueba que actualizaste Code.gs con acceso «Cualquier usuario» y el PIN correcto.";
    errBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "🔗 Conectar con mi Google Drive";
  }
};

// Settings modal
document.getElementById("btn-settings").onclick = () => {
  document.getElementById("settings-modal").classList.remove("hidden");
};
document.getElementById("btn-close-settings").onclick = () => {
  document.getElementById("settings-modal").classList.add("hidden");
};
document.getElementById("settings-modal").onclick = (e) => {
  if (e.target.id === "settings-modal") {
    document.getElementById("settings-modal").classList.add("hidden");
  }
};
document.querySelectorAll(".theme-opt").forEach((b) => {
  b.onclick = () => {
    applyTheme(b.dataset.theme);
    renderAll();
    showToast("🎨 Colores actualizados");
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
    showToast("🎉 ¡App instalada en tu pantalla!");
    document.getElementById("btn-install").classList.add("hidden");
  }
  deferredInstallPrompt = null;
};

window.addEventListener("appinstalled", () => {
  document.getElementById("btn-install").classList.add("hidden");
});

// Service Worker registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Boot
(function boot() {
  applyTheme(localStorage.getItem(STORAGE_THEME) || "sage");
  initSelectors();

  // Optional ?api=... pre-fill for effortless phone/PC setup (never includes PIN)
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
