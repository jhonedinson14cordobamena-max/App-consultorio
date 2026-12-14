/**
 * Trivia Bíblica — motor del juego.
 *
 * 120 niveles de dificultad. Cada bloque de 10 niveles usa el banco de
 * preguntas de un "tier" temático (ver questions.js), pero la dificultad
 * real sube de forma continua nivel a nivel mediante: tiempo por pregunta,
 * cantidad de preguntas, aciertos mínimos para pasar y vidas disponibles.
 *
 * Modelo de acceso:
 *   - Niveles 1-20: gratis, sin cuenta, guardados en localStorage.
 *   - Niveles 21-100: requieren cuenta + suscripción "tier100" (pagada con
 *     Wompi), verificada y guardada en el backend (ver js/api.js).
 *   - Niveles 101-120: requieren además la suscripción "tier120".
 *   - Al completar el nivel 120 con "tier120", el backend marca la fecha
 *     de finalización y se puede descargar un certificado de obsequio.
 *
 * Idiomas: todo el contenido (preguntas, enseñanzas, personajes, Torá y
 * Talmud) y los textos de la interfaz se resuelven a través de js/i18n.js,
 * que decide qué idioma mostrar y cae de vuelta al español si falta una
 * traducción para el idioma activo.
 */

const TOTAL_LEVELS = 120;
const FREE_LEVELS = 20;
const STORAGE_KEY = "trivia-biblica-progreso";
const TIER_RANK = { free: 0, tier100: 1, tier120: 2 };

const state = {
  unlockedLevel: 1,
  totalScore: 0,
  currentLevel: null,
  config: null,
  questions: [],
  qIndex: 0,
  correctCount: 0,
  lives: 3,
  score: 0,
  timer: null,
  timeLeft: 0,
  teaching: null,
  account: null, // { id, email, name } | null
  serverProgress: null, // { unlocked_level, total_score, tier, completed_at } | null
  pendingLevel: null,
  pendingTier: null,
  prices: { tier100Cop: 38000, tier120Cop: 15000 },
  torah: null, // estado de la ronda del modo Torá y Talmud
  experience: null, // { id, index, moods } del modo Vive la Historia
  rpg: { xp: 0, completed: {} }, // progreso RPG ligero: { xp, completed: { [experienceId]: true } }
};

/* ---------- Persistencia local (solo niveles 1-20, gratis) ---------- */

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      state.unlockedLevel = data.unlockedLevel || 1;
      state.totalScore = data.totalScore || 0;
    }
  } catch (e) {
    state.unlockedLevel = 1;
  }
}

function saveProgress() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ unlockedLevel: state.unlockedLevel, totalScore: state.totalScore })
  );
}

const RPG_STORAGE_KEY = "trivia-biblica-rpg";

function loadRpgProgress() {
  try {
    const raw = localStorage.getItem(RPG_STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      state.rpg = { xp: data.xp || 0, completed: data.completed || {} };
    }
  } catch (e) {
    state.rpg = { xp: 0, completed: {} };
  }
}

function saveRpgProgress() {
  localStorage.setItem(RPG_STORAGE_KEY, JSON.stringify(state.rpg));
}

/* ---------- Cuenta y progreso de pago (backend) ---------- */

async function refreshAccount() {
  if (!api.isLoggedIn()) {
    state.account = null;
    state.serverProgress = null;
    return;
  }
  try {
    const { user, progress } = await api.me();
    state.account = user;
    state.serverProgress = progress;
  } catch {
    api.logout();
    state.account = null;
    state.serverProgress = null;
  }
}

function combinedTotalScore() {
  return state.totalScore + (state.serverProgress ? state.serverProgress.total_score : 0);
}

function getPaymentGateForLevel(level) {
  if (level <= FREE_LEVELS) return "free";
  if (level <= 100) return "tier100";
  return "tier120";
}

function isLevelUnlocked(level) {
  if (level <= FREE_LEVELS) return level <= state.unlockedLevel;
  if (!state.serverProgress) return false;
  const gate = getPaymentGateForLevel(level);
  if (TIER_RANK[state.serverProgress.tier] < TIER_RANK[gate]) return false;
  return level <= state.serverProgress.unlocked_level;
}

/* ---------- Configuración de dificultad por nivel ---------- */

function getLevelConfig(level) {
  const tier = Math.min(12, Math.max(1, Math.ceil(level / 10)));
  const questionsCount = 5 + Math.floor((level - 1) / 30); // 5 -> 8
  const timeLimit = Math.max(6, 22 - Math.floor((level - 1) / 6)); // 22s -> 6s
  const passCount = Math.min(questionsCount, 3 + Math.floor((level - 1) / 24)); // 3 -> ~7
  const lives = level > 100 ? 2 : level > 60 ? 3 : 4;
  const scoreMultiplier = 1 + level * 0.05;
  return { level, tier, questionsCount, timeLimit, passCount, lives, scoreMultiplier };
}

/* ---------- Utilidades ---------- */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQuestions(tier, count) {
  const pool = getQuestionBank()[tier] || [];
  const chosen = shuffle(pool).slice(0, Math.min(count, pool.length));
  return chosen.map((item) => {
    const options = item.options.map((text, idx) => ({ text, isCorrect: idx === item.correct }));
    const shuffled = shuffle(options);
    return {
      q: item.q,
      ref: item.ref,
      detail: item.detail,
      options: shuffled.map((o) => o.text),
      correctIndex: shuffled.findIndex((o) => o.isCorrect),
    };
  });
}

/* ---------- Navegación entre pantallas ---------- */

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function isScreenActive(id) {
  return document.getElementById(id).classList.contains("active");
}

function getActiveScreenId() {
  const el = document.querySelector(".screen.active");
  return el ? el.id : null;
}

/* ---------- Idioma ---------- */

function setupLanguageSwitcher() {
  const select = document.getElementById("lang-select");
  select.innerHTML = "";
  SUPPORTED_LANGUAGES.forEach((lang) => {
    const opt = document.createElement("option");
    opt.value = lang.code;
    opt.textContent = lang.label;
    select.appendChild(opt);
  });
  select.value = getLang();

  select.addEventListener("change", () => {
    setLang(select.value);
    onLanguageChanged();
  });
}

/** Vuelve a pintar los textos estáticos y cualquier contenido dinámico visible tras cambiar de idioma. */
function onLanguageChanged() {
  applyStaticTranslations();
  renderAccountBar();

  const activeScreen = getActiveScreenId();
  if (activeScreen === "screen-levels") renderLevelGrid();
  if (activeScreen === "screen-characters") renderCharacterGallery();
  if (activeScreen === "screen-certificate") renderCertificate();
  if (activeScreen === "screen-experience-list") renderExperienceList();
  if (activeScreen === "screen-experience-play" && state.experience) showExperienceStep();
  if (activeScreen === "screen-experience-end" && state.experience) endExperience();
  if (activeScreen === "screen-rpg") renderRpgScreen();
}

/* ---------- Barra de cuenta (menú) ---------- */

function renderAccountBar() {
  const bar = document.getElementById("account-bar");
  const logoutBtn = document.getElementById("btn-logout");
  const certBtn = document.getElementById("btn-certificate");

  if (state.account) {
    const tierKey = { free: "account.tierFree", tier100: "account.tier100", tier120: "account.tier120" }[
      state.serverProgress ? state.serverProgress.tier : "free"
    ];
    bar.textContent = t("account.loggedIn", { name: state.account.name, tier: t(tierKey) });
    logoutBtn.style.display = "inline-block";
    certBtn.style.display = state.serverProgress && state.serverProgress.completed_at ? "inline-block" : "none";
  } else {
    bar.textContent = t("account.loggedOut");
    logoutBtn.style.display = "none";
    certBtn.style.display = "none";
  }
}

/* ---------- Pantalla de niveles ---------- */

function renderLevelGrid() {
  const grid = document.getElementById("level-grid");
  grid.innerHTML = "";
  const tierInfo = getTierInfo();

  for (let lvl = 1; lvl <= TOTAL_LEVELS; lvl++) {
    const tier = Math.min(12, Math.ceil(lvl / 10));
    const btn = document.createElement("button");
    btn.style.setProperty("--tier-color", tierInfo[tier].color);
    btn.title = tierInfo[tier].name;

    if (lvl <= FREE_LEVELS) {
      const locked = lvl > state.unlockedLevel;
      btn.className = "level-btn" + (locked ? " locked" : "");
      btn.disabled = locked;
      btn.textContent = locked ? "🔒" : String(lvl);
    } else if (isLevelUnlocked(lvl)) {
      btn.className = "level-btn";
      btn.disabled = false;
      btn.textContent = String(lvl);
    } else {
      const gateTier = getPaymentGateForLevel(lvl);
      const haveTier = state.serverProgress ? state.serverProgress.tier : "free";
      const needsPayment = TIER_RANK[haveTier] < TIER_RANK[gateTier];
      if (needsPayment) {
        const price = gateTier === "tier100" ? state.prices.tier100Cop : state.prices.tier120Cop;
        btn.className = "level-btn locked-paid";
        btn.disabled = false;
        btn.innerHTML = `🔒💳<br>$${price.toLocaleString("es-CO")}`;
      } else {
        btn.className = "level-btn locked";
        btn.disabled = true;
        btn.textContent = "🔒";
      }
    }

    btn.addEventListener("click", () => handleLevelClick(lvl));
    grid.appendChild(btn);
  }

  document.getElementById("total-score").textContent = combinedTotalScore();
  document.getElementById("progress-text").textContent = `${Math.min(state.unlockedLevel, FREE_LEVELS)} / ${FREE_LEVELS}`;

  const paidEl = document.getElementById("paid-progress-text");
  if (state.serverProgress && state.serverProgress.tier !== "free") {
    paidEl.style.display = "inline";
    document.getElementById("paid-progress-value").textContent = `${Math.min(state.serverProgress.unlocked_level, TOTAL_LEVELS)} / ${TOTAL_LEVELS}`;
  } else {
    paidEl.style.display = "none";
  }
}

/* ---------- Galería de personajes ---------- */

function renderCharacterGallery() {
  const list = document.getElementById("characters-list");
  list.innerHTML = "";
  getCharacterGallery().forEach((group) => {
    const section = document.createElement("div");
    section.className = "character-group";

    const heading = document.createElement("h3");
    heading.textContent = group.era;
    section.appendChild(heading);

    const refEl = document.createElement("p");
    refEl.className = "character-ref";
    refEl.textContent = group.ref;
    section.appendChild(refEl);

    group.people.forEach((person) => {
      const row = document.createElement("p");
      row.className = "character-row";
      const face = getCharacterFaceByName(person.name);
      const faceImg = face ? `<img src="${face}" alt="" class="face-thumb">` : "";
      row.innerHTML = `${faceImg}<strong>${person.name}</strong> — ${person.desc}`;
      section.appendChild(row);
    });

    list.appendChild(section);
  });
}

/* ---------- Acceso: gating de niveles de pago ---------- */

function handleLevelClick(level) {
  if (level <= FREE_LEVELS) {
    if (level > state.unlockedLevel) return;
    startLevel(level);
    return;
  }
  if (isLevelUnlocked(level)) {
    startLevel(level);
    return;
  }
  handleLockedPaidLevel(level);
}

function handleLockedPaidLevel(level) {
  const requiredTier = getPaymentGateForLevel(level);
  state.pendingLevel = level;

  if (!api.isLoggedIn()) {
    showAuthScreen();
    return;
  }

  const haveTier = state.serverProgress ? state.serverProgress.tier : "free";
  if (TIER_RANK[haveTier] < TIER_RANK[requiredTier]) {
    showPaywallScreen(requiredTier);
  } else {
    state.pendingLevel = null;
    alert(t("game.needPayment"));
  }
}

function goToLevel(level) {
  if (level > FREE_LEVELS && !isLevelUnlocked(level)) {
    handleLockedPaidLevel(level);
  } else {
    startLevel(level);
  }
}

/* ---------- Autenticación ---------- */

function showAuthScreen() {
  document.getElementById("auth-error").textContent = "";
  document.getElementById("form-login").reset();
  document.getElementById("form-register").reset();
  switchAuthTab("login");
  showScreen("screen-auth");
}

function switchAuthTab(tab) {
  document.getElementById("auth-tab-login").classList.toggle("active", tab === "login");
  document.getElementById("auth-tab-register").classList.toggle("active", tab === "register");
  document.getElementById("form-login").style.display = tab === "login" ? "flex" : "none";
  document.getElementById("form-register").style.display = tab === "register" ? "flex" : "none";
  document.getElementById("auth-error").textContent = "";
}

async function afterAuthSuccess() {
  await refreshAccount();
  renderAccountBar();
  renderLevelGrid();

  const pending = state.pendingLevel;
  state.pendingLevel = null;
  if (pending) {
    handleLevelClick(pending);
  } else {
    showScreen("screen-levels");
  }
}

/* ---------- Muro de pago ---------- */

function showPaywallScreen(tier) {
  state.pendingTier = tier;
  const price = tier === "tier100" ? state.prices.tier100Cop : state.prices.tier120Cop;

  document.getElementById("paywall-title").textContent = t(tier === "tier100" ? "paywall.title100" : "paywall.title120");
  document.getElementById("paywall-detail").textContent = t(tier === "tier100" ? "paywall.detail100" : "paywall.detail120");
  document.getElementById("paywall-price").innerHTML = `$${price.toLocaleString("es-CO")}`;
  document.getElementById("paywall-status").textContent = "";
  showScreen("screen-paywall");
}

/* ---------- Lógica de nivel ---------- */

function startLevel(level) {
  state.currentLevel = level;
  state.config = getLevelConfig(level);
  state.questions = pickQuestions(state.config.tier, state.config.questionsCount);
  state.qIndex = 0;
  state.correctCount = 0;
  state.lives = state.config.lives;
  state.score = 0;

  document.getElementById("game-level-label").textContent = t("game.level", { n: level });
  document.getElementById("game-tier-label").textContent = getTierInfo()[state.config.tier].name;
  showScreen("screen-game");
  showQuestion();
}

function updateHud() {
  document.getElementById("hud-lives").textContent = "❤️".repeat(Math.max(0, state.lives));
  document.getElementById("hud-score").textContent = state.score;
  document.getElementById("hud-progress").textContent = `${state.qIndex + 1} / ${state.questions.length}`;
  document.getElementById("hud-pass").textContent = t("game.hudPass", { n: state.config.passCount });
}

function showQuestion() {
  clearInterval(state.timer);
  if (state.qIndex >= state.questions.length || state.lives <= 0) {
    return endLevel();
  }
  updateHud();
  const item = state.questions[state.qIndex];
  document.getElementById("question-text").textContent = item.q;
  const factBox = document.getElementById("question-fact");
  factBox.style.display = "none";
  factBox.textContent = "";
  const optionsEl = document.getElementById("options");
  optionsEl.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const b = document.createElement("button");
    b.className = "option-btn";
    b.textContent = opt;
    b.addEventListener("click", () => answer(idx));
    optionsEl.appendChild(b);
  });

  state.timeLeft = state.config.timeLimit;
  const bar = document.getElementById("timer-bar");
  bar.style.transition = "none";
  bar.style.width = "100%";
  requestAnimationFrame(() => {
    bar.style.transition = `width ${state.config.timeLimit}s linear`;
    bar.style.width = "0%";
  });

  state.timer = setInterval(() => {
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      lockOptions();
      registerAnswer(-1, item);
    }
  }, 1000);
}

function lockOptions() {
  document.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
}

function answer(idx) {
  clearInterval(state.timer);
  lockOptions();
  const item = state.questions[state.qIndex];
  registerAnswer(idx, item);
}

function registerAnswer(idx, item) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((b, i) => {
    if (i === item.correctIndex) b.classList.add("correct");
    else if (i === idx) b.classList.add("wrong");
  });

  const isCorrect = idx === item.correctIndex;
  if (isCorrect) {
    state.correctCount++;
    const speedBonus = Math.max(0, state.timeLeft) * 2;
    state.score += Math.round((100 + speedBonus) * state.config.scoreMultiplier);
  } else {
    state.lives--;
  }

  if (item.detail) {
    const factBox = document.getElementById("question-fact");
    factBox.textContent = `📜 ${item.detail} (${item.ref})`;
    factBox.style.display = "block";
  }

  setTimeout(() => {
    state.qIndex++;
    showQuestion();
  }, 1900);
}

function pickTeachingFor(tier) {
  const pool = getTeachings()[tier] || [];
  state.teaching = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function endLevel() {
  clearInterval(state.timer);
  const passed = state.correctCount >= state.config.passCount && state.lives > 0;
  state.teaching = null;

  if (state.currentLevel <= FREE_LEVELS) {
    finishFreeLevel(passed);
  } else {
    finishPaidLevel(passed);
  }
}

function finishFreeLevel(passed) {
  if (passed) {
    state.totalScore += state.score;
    if (state.currentLevel === state.unlockedLevel && state.unlockedLevel < FREE_LEVELS) {
      state.unlockedLevel++;
    } else if (state.currentLevel >= state.unlockedLevel) {
      state.unlockedLevel = Math.min(FREE_LEVELS, state.currentLevel + 1);
    }
    pickTeachingFor(state.config.tier);
    saveProgress();
  }
  renderResultScreen(passed, null);
}

async function finishPaidLevel(passed) {
  let syncError = null;
  try {
    const res = await api.advanceProgress(state.currentLevel, passed, passed ? state.score : 0);
    state.serverProgress = res.progress;
  } catch (e) {
    syncError = e.message;
  }
  if (passed) pickTeachingFor(state.config.tier);
  renderResultScreen(passed, syncError);
}

function renderResultScreen(passed, syncError) {
  document.getElementById("result-title").textContent = t(passed ? "result.pass" : "result.fail");
  document.getElementById("result-title").className = passed ? "pass" : "fail";

  let detail = t("result.detail", {
    correct: state.correctCount,
    total: state.questions.length,
    needed: state.config.passCount,
  });
  if (passed && state.currentLevel === TOTAL_LEVELS) {
    detail += t("result.allCompleted");
  }
  if (syncError) {
    detail += t("result.syncError", { error: syncError });
  }
  document.getElementById("result-detail").textContent = detail;
  document.getElementById("result-score").textContent = passed
    ? t("result.scorePass", { score: state.score })
    : t("result.scoreFail");

  const nextBtn = document.getElementById("btn-next-level");
  nextBtn.style.display = passed && state.currentLevel < TOTAL_LEVELS ? "inline-block" : "none";

  renderTeaching(passed);
  renderAccountBar();
  showScreen("screen-result");
}

/* ---------- Enseñanza y aplicación práctica ---------- */

function renderTeaching(passed) {
  const box = document.getElementById("teaching-box");
  if (!passed || !state.teaching) {
    box.style.display = "none";
    return;
  }
  box.style.display = "block";
  document.getElementById("teaching-lesson").textContent = state.teaching.lesson;
  document.getElementById("teaching-application").textContent = t("teaching.applyPrefix") + state.teaching.application;
  document.getElementById("teaching-challenge-q").textContent = state.teaching.challenge.q;
  document.getElementById("teaching-feedback").textContent = "";
  document.getElementById("teaching-feedback").className = "teaching-feedback";

  const optsEl = document.getElementById("teaching-options");
  optsEl.innerHTML = "";
  const shuffledOptions = shuffle(
    state.teaching.challenge.options.map((text, idx) => ({
      text,
      isCorrect: idx === state.teaching.challenge.correct,
    }))
  );
  shuffledOptions.forEach((opt) => {
    const b = document.createElement("button");
    b.className = "option-btn";
    b.textContent = opt.text;
    b.addEventListener("click", () => answerTeachingChallenge(b, opt.isCorrect, shuffledOptions, optsEl));
    optsEl.appendChild(b);
  });
}

async function answerTeachingChallenge(clickedBtn, isCorrect, shuffledOptions, optsEl) {
  const buttons = optsEl.querySelectorAll(".option-btn");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (shuffledOptions[i].isCorrect) b.classList.add("correct");
  });
  if (!isCorrect) clickedBtn.classList.add("wrong");

  const feedback = document.getElementById("teaching-feedback");
  if (!isCorrect) {
    feedback.textContent = t("teaching.wrongFeedback");
    feedback.className = "teaching-feedback fail";
    return;
  }

  const bonus = 50;
  if (state.currentLevel <= FREE_LEVELS) {
    state.totalScore += bonus;
    saveProgress();
  } else {
    try {
      const res = await api.advanceProgress(state.currentLevel, true, bonus);
      state.serverProgress = res.progress;
    } catch {
      // Si falla la sincronización, el bono no se pierde de vista: se avisa igual.
    }
  }
  document.getElementById("total-score").textContent = combinedTotalScore();
  feedback.textContent = t("teaching.correctFeedback", { bonus });
  feedback.className = "teaching-feedback pass";
}

/* ---------- Torá y Leyendas del Talmud (modo bonus, gratis) ---------- */

function buildTorahRoundQuestions() {
  const torahPool = getTorahQuestions().map((item) => ({ ...item, kind: "torah" }));
  const legendPool = getTalmudLegends().map((item) => ({
    kind: "legend",
    q: item.q,
    options: item.options,
    correct: item.correct,
    ref: item.source,
    title: item.title,
  }));
  const combined = shuffle([...shuffle(torahPool).slice(0, 6), ...shuffle(legendPool).slice(0, 4)]);
  return combined.map((item) => {
    const options = item.options.map((text, idx) => ({ text, isCorrect: idx === item.correct }));
    const shuffled = shuffle(options);
    return {
      kind: item.kind,
      q: item.q,
      ref: item.ref,
      options: shuffled.map((o) => o.text),
      correctIndex: shuffled.findIndex((o) => o.isCorrect),
    };
  });
}

function startTorahRound() {
  state.torah = {
    questions: buildTorahRoundQuestions(),
    index: 0,
    correct: 0,
  };
  showScreen("screen-torah-game");
  showTorahQuestion();
}

function showTorahQuestion() {
  const round = state.torah;
  if (round.index >= round.questions.length) {
    return endTorahRound();
  }
  const item = round.questions[round.index];
  document.getElementById("torah-progress").textContent = `${round.index + 1} / ${round.questions.length}`;
  document.getElementById("torah-badge").textContent = t(item.kind === "torah" ? "torah.badgeTorah" : "torah.badgeLegend");
  document.getElementById("torah-question-text").textContent = item.q;
  document.getElementById("torah-source").style.display = "none";

  const optionsEl = document.getElementById("torah-options");
  optionsEl.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const b = document.createElement("button");
    b.className = "option-btn";
    b.textContent = opt;
    b.addEventListener("click", () => answerTorahQuestion(idx));
    optionsEl.appendChild(b);
  });
}

function answerTorahQuestion(idx) {
  const round = state.torah;
  const item = round.questions[round.index];
  const buttons = document.querySelectorAll("#torah-options .option-btn");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === item.correctIndex) b.classList.add("correct");
    else if (i === idx) b.classList.add("wrong");
  });

  if (idx === item.correctIndex) round.correct++;

  const sourceEl = document.getElementById("torah-source");
  sourceEl.textContent = t("torah.source", { source: item.ref });
  sourceEl.style.display = "block";

  setTimeout(() => {
    round.index++;
    showTorahQuestion();
  }, 1900);
}

function endTorahRound() {
  const round = state.torah;
  document.getElementById("torah-result-detail").textContent = t("torah.resultDetail", {
    correct: round.correct,
    total: round.questions.length,
  });
  showScreen("screen-torah-result");
}

/* ---------- Vive la Historia (modo bonus, gratis) ---------- */

function getExperienceById(id) {
  return getExperiences().find((e) => e.id === id);
}

function renderExperienceList() {
  const list = document.getElementById("experience-list");
  list.innerHTML = "";

  const byEra = new Map();
  getExperiences().forEach((exp) => {
    if (!byEra.has(exp.era)) byEra.set(exp.era, []);
    byEra.get(exp.era).push(exp);
  });

  const eraOrder = getCharacterGallery().map((group) => group.era);

  eraOrder.forEach((era) => {
    const items = byEra.get(era);
    if (!items || !items.length) return;

    const section = document.createElement("div");
    section.className = "character-group";

    const heading = document.createElement("h3");
    heading.textContent = era;
    section.appendChild(heading);

    items.forEach((exp) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "experience-row";
      row.style.setProperty("--tier-color", exp.tierColor);
      const face = getCharacterFace(exp.id);
      const faceImg = face ? `<img src="${face}" alt="" class="face-thumb">` : "";
      row.innerHTML = `${faceImg}<span class="experience-row-name">${exp.character} — ${exp.title}</span><span class="experience-row-ref">${exp.ref}</span>`;
      row.addEventListener("click", () => startExperience(exp.id));
      section.appendChild(row);
    });

    list.appendChild(section);
  });
}

function startExperience(id) {
  const def = getExperienceById(id);
  state.experience = { id, index: -1, moods: getMoodSequenceForExperience(id, def.era), pathCounts: { confidence: 0, struggle: 0 } };
  AudioEngine.setMood(state.experience.moods[0]);
  Scene3D.setMood(state.experience.moods[0]);
  Scene3D.setFigureForExperience(def);
  Scene3D.setLandmarkForEra(getEraKeyForExperienceId(id));
  Scene3D.start();
  showScreen("screen-experience-play");
  Scene3D.resize();
  showExperienceStep();
}

function showExperienceStep() {
  const def = getExperienceById(state.experience.id);
  const index = state.experience.index;

  document.getElementById("experience-character-label").textContent = `${def.character} — ${def.title}`;
  document.getElementById("experience-feedback").style.display = "none";
  document.getElementById("btn-experience-continue").style.display = "none";

  const portrait = document.getElementById("experience-portrait");
  const face = getCharacterFace(def.id);
  if (face) {
    portrait.src = face;
    portrait.style.display = "block";
  } else {
    portrait.style.display = "none";
  }

  if (index >= 0) {
    const moods = state.experience.moods;
    AudioEngine.setMood(moods[Math.min(index, moods.length - 1)]);
    Scene3D.setMood(moods[Math.min(index, moods.length - 1)]);
  }

  if (index === -1) {
    document.getElementById("experience-progress-label").textContent = def.ref;
    document.getElementById("experience-scene-text").textContent = def.intro;
    document.getElementById("experience-choices").innerHTML = "";
    const btn = document.getElementById("btn-experience-continue");
    btn.style.display = "inline-block";
    btn.onclick = () => {
      state.experience.index = 0;
      showExperienceStep();
    };
    return;
  }

  if (index >= def.scenes.length) {
    return endExperience();
  }

  const scene = def.scenes[index];
  document.getElementById("experience-progress-label").textContent = t("experience.sceneProgress", {
    n: index + 1,
    total: def.scenes.length,
  });
  document.getElementById("experience-scene-text").textContent = scene.text;

  const choicesEl = document.getElementById("experience-choices");
  choicesEl.innerHTML = "";
  scene.choices.forEach((choice) => {
    const b = document.createElement("button");
    b.className = "option-btn";
    b.textContent = choice.label;
    b.addEventListener("click", () => chooseExperienceOption(choice));
    choicesEl.appendChild(b);
  });
}

function chooseExperienceOption(choice) {
  document.querySelectorAll("#experience-choices .option-btn").forEach((b) => (b.disabled = true));
  const feedback = document.getElementById("experience-feedback");
  feedback.textContent = choice.feedback;
  feedback.style.display = "block";

  if (choice.path && state.experience.pathCounts[choice.path] !== undefined) {
    state.experience.pathCounts[choice.path]++;
  }

  const btn = document.getElementById("btn-experience-continue");
  btn.style.display = "inline-block";
  btn.onclick = () => {
    state.experience.index++;
    showExperienceStep();
  };
}

function resolveExperienceEnding(def) {
  if (!def.endings) return { ending: def.ending, reflection: def.reflection };
  const counts = state.experience.pathCounts || {};
  const dominant = (counts.struggle || 0) > (counts.confidence || 0) ? "struggle" : "confidence";
  return def.endings[dominant] || { ending: def.ending, reflection: def.reflection };
}

function endExperience() {
  const def = getExperienceById(state.experience.id);
  const resolved = resolveExperienceEnding(def);
  document.getElementById("experience-end-title").textContent = `${def.character} — ${def.title}`;
  document.getElementById("experience-end-text").textContent = resolved.ending;
  document.getElementById("experience-reflection-text").textContent = resolved.reflection;

  const portrait = document.getElementById("experience-end-portrait");
  const face = getCharacterFace(def.id);
  if (face) {
    portrait.src = face;
    portrait.style.display = "block";
  } else {
    portrait.style.display = "none";
  }

  renderExperienceReward(def);
  showScreen("screen-experience-end");
}

/* ---------- Sistema RPG ligero: XP, rasgos y objetos ---------- */

function renderExperienceReward(def) {
  const box = document.getElementById("experience-reward-box");
  const xpEl = document.getElementById("experience-reward-xp");
  const itemEl = document.getElementById("experience-reward-item");
  const traitEl = document.getElementById("experience-reward-trait");
  xpEl.textContent = "";
  itemEl.textContent = "";
  traitEl.textContent = "";

  const alreadyCompleted = !!state.rpg.completed[def.id];
  if (alreadyCompleted) {
    box.style.display = "none";
    return;
  }

  const xpGained = xpForExperience(def);
  state.rpg.xp += xpGained;
  state.rpg.completed[def.id] = true;

  xpEl.textContent = t("experience.rewardXp", { xp: xpGained });

  const item = getItemForExperience(def.id);
  if (item) itemEl.textContent = t("experience.rewardItem", { icon: item.icon, name: item.name });

  const eraKey = getEraKeyForExperienceId(def.id);
  let unlockedTrait = null;
  if (eraKey && ERA_GROUPS[eraKey].every((id) => state.rpg.completed[id])) {
    const traits = getTraits();
    unlockedTrait = traits.find((tr) => tr.key === eraKey) || null;
  }
  if (unlockedTrait) traitEl.textContent = t("experience.rewardTrait", { icon: unlockedTrait.icon, name: unlockedTrait.name });

  saveRpgProgress();
  box.style.display = "block";
}

function renderRpgScreen() {
  const rank = getRankForXp(state.rpg.xp);
  document.getElementById("rpg-rank-name").textContent = t("rpg.rankLabel", { name: rank.name });

  const fill = document.getElementById("rpg-xp-fill");
  const xpLabel = document.getElementById("rpg-xp-label");
  if (rank.isMax) {
    fill.style.width = "100%";
    xpLabel.textContent = t("rpg.xpLabelMax", { xp: state.rpg.xp });
  } else {
    const span = rank.nextMinXp - rank.currentMinXp;
    const into = state.rpg.xp - rank.currentMinXp;
    fill.style.width = `${Math.max(4, Math.min(100, (into / span) * 100))}%`;
    const traits = getTraits();
    const nextRankAllRanks = getRanks();
    xpLabel.textContent = t("rpg.xpLabelProgress", {
      xp: state.rpg.xp,
      remaining: rank.nextMinXp - state.rpg.xp,
      nextName: nextRankAllRanks[rank.index + 1].name,
    });
  }

  const traitsList = document.getElementById("rpg-traits-list");
  traitsList.innerHTML = "";
  getTraits().forEach((trait) => {
    const unlocked = ERA_GROUPS[trait.key].every((id) => state.rpg.completed[id]);
    const card = document.createElement("div");
    card.className = "rpg-trait-card" + (unlocked ? "" : " locked");
    card.innerHTML = `<span class="rpg-trait-icon">${trait.icon}</span><strong>${trait.name}</strong>${unlocked ? trait.desc : t("rpg.lockedTrait")}`;
    traitsList.appendChild(card);
  });

  const itemsList = document.getElementById("rpg-items-list");
  itemsList.innerHTML = "";
  const exps = getExperiences();
  let currentEraLabel = null;
  const eraOrderIds = Object.values(ERA_GROUPS).flat();
  eraOrderIds.forEach((id) => {
    const def = exps.find((e) => e.id === id);
    if (!def) return;
    if (def.era !== currentEraLabel) {
      currentEraLabel = def.era;
      const heading = document.createElement("div");
      heading.className = "character-group";
      const h3 = document.createElement("h3");
      h3.textContent = currentEraLabel;
      heading.appendChild(h3);
      itemsList.appendChild(heading);
    }
    const unlocked = !!state.rpg.completed[id];
    const item = getItemForExperience(id);
    const row = document.createElement("p");
    row.className = "rpg-item-row" + (unlocked ? "" : " locked");
    if (unlocked && item) {
      row.innerHTML = `<span class="rpg-item-icon">${item.icon}</span><span><strong>${item.name}</strong> — ${item.desc}</span>`;
    } else {
      row.innerHTML = `<span class="rpg-item-icon">❔</span><span>${t("rpg.lockedItem")}</span>`;
    }
    itemsList.lastElementChild.appendChild(row);
  });
}

/* ---------- Certificado ---------- */

function renderCertificate() {
  const canvas = document.getElementById("certificate-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#f6ecd9";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#f2b134";
  ctx.lineWidth = 12;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.strokeStyle = "#2b2016";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.fillStyle = "#2b2016";
  ctx.textAlign = "center";
  ctx.font = "bold 42px Georgia";
  ctx.fillText(t("certificate.canvasTitle"), w / 2, 140);

  ctx.font = "24px Georgia";
  ctx.fillText(t("certificate.canvasSubtitle"), w / 2, 185);

  ctx.font = "italic 22px Georgia";
  ctx.fillText(t("certificate.canvasAwardedTo"), w / 2, 280);

  ctx.font = "bold 48px Georgia";
  ctx.fillStyle = "#6c5b7b";
  const name = (state.account && state.account.name) || t("certificate.defaultName");
  ctx.fillText(name, w / 2, 350);

  ctx.fillStyle = "#2b2016";
  ctx.font = "20px Georgia";
  ctx.fillText(t("certificate.canvasLine1"), w / 2, 420);
  ctx.fillText(t("certificate.canvasLine2"), w / 2, 450);

  const dateLocale = getLang() === "en" ? "en-US" : "es-CO";
  const dateStr =
    state.serverProgress && state.serverProgress.completed_at
      ? new Date(state.serverProgress.completed_at).toLocaleDateString(dateLocale, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : new Date().toLocaleDateString(dateLocale);
  ctx.font = "18px Georgia";
  ctx.fillText(t("certificate.canvasDate", { date: dateStr }), w / 2, 520);

  ctx.font = "16px Georgia";
  ctx.fillStyle = "#8a7a5c";
  ctx.fillText(t("certificate.canvasFooter"), w / 2, 620);
}

/* ---------- Eventos globales ---------- */

document.addEventListener("DOMContentLoaded", () => {
  setLang(detectInitialLanguage());
  setupLanguageSwitcher();
  applyStaticTranslations();

  loadProgress();
  loadRpgProgress();
  renderAccountBar();
  Scene3D.init(document.getElementById("scene3d-canvas"));

  api
    .prices()
    .then((p) => {
      state.prices = { tier100Cop: p.tier100Cop, tier120Cop: p.tier120Cop };
      if (isScreenActive("screen-levels")) renderLevelGrid();
    })
    .catch(() => {
      /* Sin backend disponible: se mantienen los precios por defecto. */
    });

  refreshAccount().then(() => {
    renderAccountBar();
    if (isScreenActive("screen-levels")) renderLevelGrid();
  });

  document.getElementById("btn-play").addEventListener("click", () => {
    renderLevelGrid();
    showScreen("screen-levels");
  });

  document.getElementById("btn-how-to-play").addEventListener("click", () => {
    showScreen("screen-howto");
  });

  document.getElementById("btn-characters").addEventListener("click", () => {
    renderCharacterGallery();
    showScreen("screen-characters");
  });

  document.getElementById("btn-torah").addEventListener("click", () => {
    showScreen("screen-torah-intro");
  });

  document.getElementById("btn-torah-start").addEventListener("click", startTorahRound);
  document.getElementById("btn-torah-again").addEventListener("click", startTorahRound);
  document.getElementById("btn-torah-exit").addEventListener("click", () => showScreen("screen-torah-intro"));

  document.getElementById("btn-experience").addEventListener("click", () => {
    renderExperienceList();
    showScreen("screen-experience-list");
  });

  document.getElementById("btn-rpg").addEventListener("click", () => {
    renderRpgScreen();
    showScreen("screen-rpg");
  });

  document.getElementById("btn-experience-exit").addEventListener("click", () => {
    if (confirm(t("experience.exitConfirm"))) {
      state.experience = null;
      AudioEngine.stop();
      Scene3D.stop();
      renderExperienceList();
      showScreen("screen-experience-list");
    }
  });

  document.getElementById("btn-experience-replay").addEventListener("click", () => {
    AudioEngine.stop();
    Scene3D.stop();
    renderExperienceList();
    showScreen("screen-experience-list");
  });

  const musicToggleBtn = document.getElementById("btn-music-toggle");
  const updateMusicToggleIcon = () => {
    musicToggleBtn.textContent = AudioEngine.isMuted() ? "🔇" : "🔊";
  };
  updateMusicToggleIcon();
  musicToggleBtn.addEventListener("click", () => {
    AudioEngine.toggleMuted();
    updateMusicToggleIcon();
  });

  const visualsToggleBtn = document.getElementById("btn-visuals-toggle");
  const updateVisualsToggleIcon = () => {
    visualsToggleBtn.textContent = Scene3D.isEnabled() ? "🌄" : "🌑";
  };
  updateVisualsToggleIcon();
  visualsToggleBtn.addEventListener("click", () => {
    Scene3D.toggleEnabled();
    updateVisualsToggleIcon();
  });

  document.getElementById("btn-certificate").addEventListener("click", () => {
    renderCertificate();
    showScreen("screen-certificate");
  });

  document.getElementById("btn-logout").addEventListener("click", () => {
    api.logout();
    state.account = null;
    state.serverProgress = null;
    renderAccountBar();
  });

  document.querySelectorAll(".btn-back-menu").forEach((btn) =>
    btn.addEventListener("click", () => {
      AudioEngine.stop();
      Scene3D.stop();
      showScreen("screen-menu");
    })
  );

  document.querySelectorAll(".btn-back-levels-from-auth").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.pendingLevel = null;
      renderLevelGrid();
      showScreen("screen-levels");
    })
  );

  document.getElementById("btn-back-levels").addEventListener("click", () => {
    renderLevelGrid();
    showScreen("screen-levels");
  });

  document.getElementById("btn-retry-level").addEventListener("click", () => startLevel(state.currentLevel));

  document.getElementById("btn-next-level").addEventListener("click", () => {
    goToLevel(Math.min(TOTAL_LEVELS, state.currentLevel + 1));
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm(t("levels.resetConfirm"))) {
      state.unlockedLevel = 1;
      state.totalScore = 0;
      saveProgress();
      renderLevelGrid();
    }
  });

  // Autenticación
  document.getElementById("auth-tab-login").addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("auth-tab-register").addEventListener("click", () => switchAuthTab("register"));

  document.getElementById("form-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const errEl = document.getElementById("auth-error");
    errEl.textContent = "";
    try {
      const { token } = await api.login(email, password);
      api.setToken(token);
      await afterAuthSuccess();
    } catch (err) {
      errEl.textContent = err.message;
    }
  });

  document.getElementById("form-register").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const errEl = document.getElementById("auth-error");
    errEl.textContent = "";
    try {
      const { token } = await api.register(email, password, name);
      api.setToken(token);
      await afterAuthSuccess();
    } catch (err) {
      errEl.textContent = err.message;
    }
  });

  // Muro de pago
  document.getElementById("btn-pay-wompi").addEventListener("click", async () => {
    const statusEl = document.getElementById("paywall-status");
    statusEl.textContent = "";
    try {
      const { checkoutUrl } = await api.createCheckout(state.pendingTier);
      statusEl.textContent = t("paywall.redirecting");
      window.location.href = checkoutUrl;
    } catch (err) {
      statusEl.textContent = err.message;
    }
  });

  // Certificado
  document.getElementById("btn-download-certificate").addEventListener("click", () => {
    const canvas = document.getElementById("certificate-canvas");
    const link = document.createElement("a");
    link.download = "certificado-trivia-biblica.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});
