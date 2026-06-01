const storageKey = "leicht-app-state-v1";
const todayKey = () => new Date().toISOString().slice(0, 10);

const baseFoods = [
  { name: "Apfel", points: 0, aliases: ["apfel", "aepfel", "apfelstueck"] },
  { name: "Beeren", points: 0, aliases: ["beeren", "erdbeeren", "himbeeren", "blaubeeren", "heidelbeeren"] },
  { name: "Gemuese", points: 0, aliases: ["gemuese", "salat", "tomate", "tomaten", "gurke", "paprika", "brokkoli", "zucchini"] },
  { name: "Banane", points: 1, aliases: ["banane", "bananen"] },
  { name: "Skyr Natur", points: 2, aliases: ["skyr", "magerquark", "quark", "joghurt", "joghurt natur"] },
  { name: "Ei", points: 2, aliases: ["ei", "eier", "gekochtes ei", "spiegelei", "ruehrei"] },
  { name: "Haehnchenbrust", points: 3, aliases: ["haehnchen", "haehnchenbrust", "huhn", "putenbrust", "pute"] },
  { name: "Kartoffeln", points: 3, aliases: ["kartoffel", "kartoffeln", "pellkartoffeln", "salzkartoffeln"] },
  { name: "Vollkornbrot", points: 3, aliases: ["vollkornbrot", "brot", "scheibe brot", "toast", "vollkorntoast"] },
  { name: "Olivenoel", points: 4, aliases: ["olivenoel", "oel", "pflanzenoel", "butter"] },
  { name: "Reis gekocht", points: 5, aliases: ["reis", "basmati", "jasminreis"] },
  { name: "Nudeln", points: 5, aliases: ["nudeln", "pasta", "spaghetti", "penne"] },
  { name: "Bolognese", points: 4, aliases: ["bolognese", "hackfleischsosse", "hackfleischsauce", "tomaten hackfleisch"] },
  { name: "Tomatensosse", points: 2, aliases: ["tomatensosse", "tomatensauce", "marinara", "arrabbiata"] },
  { name: "Sahnesosse", points: 5, aliases: ["sahnesosse", "sahnesauce", "carbonara", "kaesesosse", "kaesesauce", "rahmsosse"] },
  { name: "Kaese", points: 4, aliases: ["kaese", "parmesan", "mozzarella", "feta", "gouda"] },
  { name: "Hackfleisch", points: 5, aliases: ["hackfleisch", "hack", "rinderhack"] },
  { name: "Bohnen", points: 3, aliases: ["bohnen", "kidneybohnen", "linsen", "kichererbsen"] },
  { name: "Tofu", points: 3, aliases: ["tofu", "tempeh"] },
  { name: "Sushi", points: 7, aliases: ["sushi", "maki", "nigiri"] },
  { name: "Doener", points: 11, aliases: ["doener", "dueruem", "kebab"] },
  { name: "Pommes", points: 8, aliases: ["pommes", "fritten"] },
  { name: "Avocado", points: 5, aliases: ["avocado"] },
  { name: "Lachs", points: 6, aliases: ["lachs", "fisch"] },
  { name: "Pizza", points: 10, aliases: ["pizza"] },
  { name: "Burger", points: 12, aliases: ["burger", "cheeseburger", "hamburger"] },
  { name: "Schokolade", points: 7, aliases: ["schokolade", "schoki", "riegel", "keks", "kekse", "kuchen"] },
  { name: "Chips", points: 8, aliases: ["chips", "nachos"] }
];

const servingTypes = {
  "small-plate": { label: "kleiner Teller", factor: 0.78 },
  plate: { label: "Teller", factor: 1 },
  "large-plate": { label: "grosser Teller", factor: 1.28 },
  "small-bowl": { label: "kleine Bowl", factor: 0.72 },
  bowl: { label: "Bowl", factor: 0.95 },
  "large-bowl": { label: "grosse Bowl", factor: 1.2 }
};

const defaultState = {
  activeTab: "today",
  mealsByDate: {},
  stepsByDate: {},
  customFoods: [],
  weights: [],
  profile: {
    weight: 86,
    goalWeight: 78,
    height: 176,
    age: 34,
    activity: "normal",
    pace: "steady",
    budgetMode: "auto",
    budget: 28,
    cycleEnabled: true,
    lastPeriodStart: "",
    cycleLength: 28,
    periodLength: 5
  }
};

let state = loadState();

const els = {
  greetingTitle: document.querySelector("#greetingTitle"),
  ringFill: document.querySelector("#ringFill"),
  pointsLeft: document.querySelector("#pointsLeft"),
  dailyBudget: document.querySelector("#dailyBudget"),
  pointsUsed: document.querySelector("#pointsUsed"),
  currentWeight: document.querySelector("#currentWeight"),
  cycleNote: document.querySelector("#cycleNote"),
  mealList: document.querySelector("#mealList"),
  quickAddForm: document.querySelector("#quickAddForm"),
  mealAmountInput: document.querySelector("#mealAmountInput"),
  mealServingInput: document.querySelector("#mealServingInput"),
  mealNameInput: document.querySelector("#mealNameInput"),
  clearMealsButton: document.querySelector("#clearMealsButton"),
  stepsForm: document.querySelector("#stepsForm"),
  stepsInput: document.querySelector("#stepsInput"),
  stepsSummary: document.querySelector("#stepsSummary"),
  stepsBonusText: document.querySelector("#stepsBonusText"),
  weightModal: document.querySelector("#weightModal"),
  addWeightButton: document.querySelector("#addWeightButton"),
  weightForm: document.querySelector("#weightForm"),
  weightDateInput: document.querySelector("#weightDateInput"),
  weightEntryInput: document.querySelector("#weightEntryInput"),
  weightList: document.querySelector("#weightList"),
  weightChart: document.querySelector("#weightChart"),
  profileForm: document.querySelector("#profileForm"),
  saveProfileButton: document.querySelector("#saveProfileButton"),
  weightInput: document.querySelector("#weightInput"),
  goalWeightInput: document.querySelector("#goalWeightInput"),
  heightInput: document.querySelector("#heightInput"),
  ageInput: document.querySelector("#ageInput"),
  activityInput: document.querySelector("#activityInput"),
  paceInput: document.querySelector("#paceInput"),
  budgetModeInput: document.querySelector("#budgetModeInput"),
  budgetInput: document.querySelector("#budgetInput"),
  cycleEnabledInput: document.querySelector("#cycleEnabledInput"),
  lastPeriodInput: document.querySelector("#lastPeriodInput"),
  cycleLengthInput: document.querySelector("#cycleLengthInput"),
  periodLengthInput: document.querySelector("#periodLengthInput"),
  emptyTemplate: document.querySelector("#emptyStateTemplate")
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return saved ? mergeState(defaultState, saved) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function mergeState(base, saved) {
  const activeTab = saved.activeTab === "foods" ? "today" : saved.activeTab;

  return {
    ...base,
    ...saved,
    activeTab,
    profile: { ...base.profile, ...(saved.profile || {}) },
    mealsByDate: saved.mealsByDate || {},
    stepsByDate: saved.stepsByDate || {},
    customFoods: saved.customFoods || [],
    weights: saved.weights || []
  };
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function getTodayMeals() {
  const key = todayKey();
  state.mealsByDate[key] ||= [];
  return state.mealsByDate[key];
}

function getUsedPoints() {
  return getTodayMeals().reduce((sum, meal) => sum + Number(meal.points || 0), 0);
}

function getTodaySteps() {
  return Number(state.stepsByDate[todayKey()] || 0);
}

function getStepBonus(steps = getTodaySteps()) {
  if (steps < 4000) return 0;
  return clamp(Math.floor((steps - 4000) / 2500) + 1, 0, 5);
}

function getBudgetPlan(dateString = todayKey()) {
  const baseBudget = getBaseBudget();
  const cycle = getCycleInfo(dateString);
  const cycleBonus = state.profile.cycleEnabled && cycle ? cycle.bonus : 0;
  const stepBonus = dateString === todayKey() ? getStepBonus() : 0;
  const effectiveBudget = clamp(baseBudget + cycleBonus + stepBonus, 12, 85);

  return {
    baseBudget,
    cycle,
    cycleBonus,
    stepBonus,
    effectiveBudget
  };
}

function getBaseBudget() {
  if (state.profile.budgetMode === "manual") {
    return clamp(Number(state.profile.budget) || 28, 12, 80);
  }

  const weight = clamp(Number(state.profile.weight) || 86, 30, 250);
  const goalWeight = clamp(Number(state.profile.goalWeight) || weight, 30, 250);
  const height = clamp(Number(state.profile.height) || 170, 120, 230);
  const age = clamp(Number(state.profile.age) || 34, 14, 99);
  const activityFactors = { quiet: 1.25, normal: 1.45, active: 1.65 };
  const paceDeficits = { gentle: 0.12, steady: 0.16, focused: 0.2 };
  const activityFactor = activityFactors[state.profile.activity] || activityFactors.normal;
  const paceFactor = paceDeficits[state.profile.pace] || paceDeficits.steady;
  const bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  const maintenance = bmr * activityFactor;
  const stillLosing = weight > goalWeight + 0.5;
  const deficit = stillLosing ? maintenance * paceFactor : maintenance * 0.06;
  const targetCalories = Math.max(bmr * 1.08, maintenance - deficit);

  return clamp(Math.round(targetCalories / 55), 12, 80);
}

function getCycleInfo(dateString) {
  if (!state.profile.cycleEnabled || !state.profile.lastPeriodStart) return null;

  const cycleLength = clamp(Number(state.profile.cycleLength) || 28, 21, 40);
  const periodLength = clamp(Number(state.profile.periodLength) || 5, 2, 9);
  const start = parseDateOnly(state.profile.lastPeriodStart);
  const date = parseDateOnly(dateString);
  const daysSinceStart = Math.floor((date - start) / 86400000);
  if (!Number.isFinite(daysSinceStart)) return null;

  const cycleDay = positiveModulo(daysSinceStart, cycleLength) + 1;
  const lateLutealStart = Math.max(periodLength + 1, cycleLength - 5);
  const ovulationDay = Math.max(periodLength + 1, Math.round(cycleLength / 2));

  if (cycleDay <= periodLength) {
    return {
      cycleDay,
      phase: "Periode",
      bonus: 4,
      text: "Dein Budget ist heute lockerer. Fokus: regelmaessig essen, genug trinken, freundlich bleiben."
    };
  }

  if (cycleDay >= lateLutealStart) {
    return {
      cycleDay,
      phase: "Spaete Lutealphase",
      bonus: 3,
      text: "Mehr Hunger ist hier normal. Die App gibt dir heute bewusst mehr Spielraum."
    };
  }

  if (Math.abs(cycleDay - ovulationDay) <= 1) {
    return {
      cycleDay,
      phase: "Eisprungnaehe",
      bonus: 1,
      text: "Kleiner Puffer fuer Energie und Appetit, ohne den Abnehmplan zu kippen."
    };
  }

  return {
    cycleDay,
    phase: "Follikelphase",
    bonus: 0,
    text: "Heute gilt dein normales Abnehmbudget."
  };
}

function parseDateOnly(dateString) {
  const [year, month, day] = String(dateString).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function positiveModulo(value, modulo) {
  return ((value % modulo) + modulo) % modulo;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function render() {
  renderGreeting();
  renderSummary();
  renderSteps();
  renderMeals();
  renderWeights();
  renderProfile();
  setActiveTab(state.activeTab, false);
}

function renderGreeting() {
  const hour = new Date().getHours();
  let greeting = "Guten Tag";
  if (hour < 11) greeting = "Guten Morgen";
  if (hour >= 18) greeting = "Guten Abend";
  els.greetingTitle.textContent = greeting;
}

function renderSummary() {
  const plan = getBudgetPlan();
  const budget = plan.effectiveBudget;
  const used = getUsedPoints();
  const left = Math.max(0, budget - used);
  const ratio = budget > 0 ? Math.min(1, used / budget) : 0;
  const circumference = 364;

  els.pointsLeft.textContent = left;
  els.dailyBudget.textContent = budget;
  els.pointsUsed.textContent = used;
  els.currentWeight.textContent = `${Number(state.profile.weight).toFixed(1)} kg`;
  els.ringFill.style.strokeDashoffset = String(circumference - circumference * ratio);
  els.ringFill.style.stroke = used > budget ? "var(--red)" : "var(--accent)";
  renderCycleNote(plan);
}

function renderCycleNote(plan) {
  if (!els.cycleNote) return;

  if (!state.profile.cycleEnabled) {
    els.cycleNote.innerHTML = "<strong>Automatisches Budget</strong><span>Zyklus ist ausgeschaltet. Dein Budget basiert auf Profil, Alltag und Abnehmtempo.</span>";
    return;
  }

  if (!plan.cycle) {
    els.cycleNote.innerHTML = "<strong>Zyklus bereit</strong><span>Trage im Profil deinen letzten Periodenstart ein, dann passt die App das Budget an deine Phase an.</span>";
    return;
  }

  const bonusText = plan.cycleBonus > 0 ? `+${plan.cycleBonus} Punkte heute` : "kein Extra heute";
  const stepText = plan.stepBonus > 0 ? ` - Schritte +${plan.stepBonus}` : "";
  els.cycleNote.innerHTML = `
    <strong>${plan.cycle.phase} - Tag ${plan.cycle.cycleDay} - ${bonusText}${stepText}</strong>
    <span>${plan.cycle.text}</span>
  `;
}

function renderSteps() {
  const steps = getTodaySteps();
  const bonus = getStepBonus(steps);
  els.stepsSummary.textContent = steps.toLocaleString("de-DE");
  els.stepsInput.value = steps || "";
  els.stepsBonusText.textContent = bonus === 1 ? "1 Aktivitaets-Punkt" : `${bonus} Aktivitaets-Punkte`;
}

function renderMeals() {
  const meals = getTodayMeals();
  els.mealList.innerHTML = "";

  if (!meals.length) {
    els.mealList.append(els.emptyTemplate.content.cloneNode(true));
    return;
  }

  meals.forEach((meal) => {
    const row = document.createElement("article");
    row.className = "meal-row";
    row.innerHTML = `
      <div>
        <strong></strong>
        <span></span>
      </div>
      <button class="remove-button" type="button" aria-label="Eintrag entfernen">x</button>
    `;
    row.querySelector("strong").textContent = meal.name;
    row.querySelector("span").textContent = meal.details || `${meal.points} Punkte`;
    row.querySelector("button").addEventListener("click", () => removeMeal(meal.id));
    els.mealList.append(row);
  });
}

function renderWeights() {
  const sorted = [...state.weights].sort((a, b) => b.date.localeCompare(a.date));
  els.weightList.innerHTML = "";

  if (!sorted.length) {
    els.weightList.append(els.emptyTemplate.content.cloneNode(true));
  }

  sorted.slice(0, 8).forEach((entry) => {
    const row = document.createElement("article");
    row.className = "weight-row";
    row.innerHTML = `
      <div>
        <strong></strong>
        <span></span>
      </div>
      <button class="remove-button" type="button" aria-label="Gewichtseintrag entfernen">x</button>
    `;
    row.querySelector("strong").textContent = `${Number(entry.weight).toFixed(1)} kg`;
    row.querySelector("span").textContent = formatDate(entry.date);
    row.querySelector("button").addEventListener("click", () => removeWeight(entry.id));
    els.weightList.append(row);
  });

  drawWeightChart();
}

function renderProfile() {
  els.weightInput.value = state.profile.weight;
  els.goalWeightInput.value = state.profile.goalWeight;
  els.heightInput.value = state.profile.height;
  els.ageInput.value = state.profile.age;
  els.activityInput.value = state.profile.activity;
  els.paceInput.value = state.profile.pace;
  els.budgetModeInput.value = state.profile.budgetMode;
  els.budgetInput.value = state.profile.budgetMode === "auto" ? getBaseBudget() : state.profile.budget;
  els.budgetInput.disabled = state.profile.budgetMode !== "manual";
  els.cycleEnabledInput.value = state.profile.cycleEnabled ? "yes" : "no";
  els.lastPeriodInput.value = state.profile.lastPeriodStart || "";
  els.cycleLengthInput.value = state.profile.cycleLength;
  els.periodLengthInput.value = state.profile.periodLength;
}

function addMealFromText(text) {
  const amount = Number(els.mealAmountInput.value || 1);
  const servingKey = els.mealServingInput.value || "plate";
  const serving = servingTypes[servingKey] || servingTypes.plate;
  const estimate = estimateMealPoints(text, amount, servingKey);
  const entryName = `${formatAmount(amount)} ${serving.label} ${text}`;
  addMeal(entryName, estimate.points, estimate.details);
}

function addMeal(name, points, details) {
  getTodayMeals().push({
    id: crypto.randomUUID(),
    name,
    points: Number(points),
    details,
    time: new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
  });
  saveState();
  renderSummary();
  renderMeals();
}

function estimateMealPoints(text, entryAmount = 1, servingKey = "plate") {
  const normalizedText = normalizeText(text);
  const serving = servingTypes[servingKey] || servingTypes.plate;
  const portionFactor = clamp(Number(entryAmount) || 1, 0.5, 5) * serving.factor * getTextSizeFactor(normalizedText);
  const found = [];
  let total = 0;

  baseFoods.forEach((food) => {
    const match = findFoodMatch(normalizedText, food);
    if (!match) return;

    const amount = getAmountBefore(normalizedText, match.index);
    const points = Math.max(0, Math.round(food.points * amount * portionFactor));
    total += points;
    found.push(`${formatAmount(amount)} ${food.name}: ${points}`);
  });

  if (!found.length) {
    const fallback = Math.max(1, Math.round(getFallbackPoints(normalizedText) * portionFactor));
    return {
      points: fallback,
      details: `${fallback} Punkte - ${serving.label}, automatisch geschaetzt`
    };
  }

  total = clamp(total, 0, 60);
  return {
    points: total,
    details: `${total} Punkte - ${serving.label}, ${found.join(", ")}`
  };
}

function findFoodMatch(text, food) {
  const aliases = [food.name, ...food.aliases].map(normalizeText).sort((a, b) => b.length - a.length);
  for (const alias of aliases) {
    const pattern = new RegExp(`(^|\\s)${escapeRegExp(alias)}(\\s|$)`);
    const match = text.match(pattern);
    if (match) {
      return { index: match.index + match[1].length };
    }
  }
  return null;
}

function getAmountBefore(text, index) {
  const before = text.slice(Math.max(0, index - 18), index).trim();
  const numeric = before.match(/(\d+(?:[,.]\d+)?)\s*$/);
  if (numeric) return clamp(Number(numeric[1].replace(",", ".")), 0.5, 5);

  const wordAmounts = [
    ["eine halbe", 0.5],
    ["ein halbes", 0.5],
    ["halb", 0.5],
    ["ein", 1],
    ["eine", 1],
    ["zwei", 2],
    ["drei", 3],
    ["vier", 4],
    ["fuenf", 5],
    ["funf", 5]
  ];
  const found = wordAmounts.find(([word]) => before.endsWith(word));
  return found ? found[1] : 1;
}

function getTextSizeFactor(text) {
  if (/\b(klein|kleine|wenig|halbe|leichte)\b/.test(text)) return 0.9;
  if (/\b(gross|grosse|viel|riesig|extra|doppelt)\b/.test(text)) return 1.15;
  return 1;
}

function getFallbackPoints(text) {
  if (/\b(salat|obst|gemuese|suppe)\b/.test(text)) return 2;
  if (/\b(snack|suess|suessigkeit|dessert)\b/.test(text)) return 7;
  if (/\b(pizza|burger|pommes|doener|fast food)\b/.test(text)) return 12;
  return 5;
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .replaceAll("\u00e4", "ae")
    .replaceAll("\u00f6", "oe")
    .replaceAll("\u00fc", "ue")
    .replaceAll("\u00df", "ss")
    .replace(/[^\w\s,.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formatAmount(amount) {
  return amount === 1 ? "1x" : `${amount}x`;
}

function removeMeal(id) {
  state.mealsByDate[todayKey()] = getTodayMeals().filter((meal) => meal.id !== id);
  saveState();
  renderSummary();
  renderMeals();
}

function removeWeight(id) {
  state.weights = state.weights.filter((entry) => entry.id !== id);
  saveState();
  renderWeights();
}

function saveSteps(value) {
  const steps = clamp(Math.round(Number(value) || 0), 0, 80000);
  state.stepsByDate[todayKey()] = steps;
  saveState();
  renderSteps();
  renderSummary();
}

function saveProfileFromForm() {
  state.profile = {
    weight: Number(els.weightInput.value || state.profile.weight),
    goalWeight: Number(els.goalWeightInput.value || state.profile.goalWeight),
    height: Number(els.heightInput.value || state.profile.height),
    age: Number(els.ageInput.value || state.profile.age),
    activity: els.activityInput.value,
    pace: els.paceInput.value,
    budgetMode: els.budgetModeInput.value,
    budget: Number(els.budgetInput.value || state.profile.budget),
    cycleEnabled: els.cycleEnabledInput.value === "yes",
    lastPeriodStart: els.lastPeriodInput.value || state.profile.lastPeriodStart,
    cycleLength: Number(els.cycleLengthInput.value || state.profile.cycleLength),
    periodLength: Number(els.periodLengthInput.value || state.profile.periodLength)
  };
  if (state.profile.budgetMode === "auto") {
    state.profile.budget = getBaseBudget();
  }
  saveState();
  renderSummary();
  renderProfile();
}

function setActiveTab(tabName, persist = true) {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `${tabName}Panel`);
  });
  state.activeTab = tabName;
  if (persist) saveState();
}

function addWeight(date, weight) {
  state.weights = state.weights.filter((entry) => entry.date !== date);
  state.weights.push({ id: crypto.randomUUID(), date, weight: Number(weight) });
  state.profile.weight = Number(weight);
  saveState();
  render();
}

function drawWeightChart() {
  const canvas = els.weightChart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const points = [...state.weights].sort((a, b) => a.date.localeCompare(b.date));

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0)";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(23,23,26,0.08)";
  ctx.lineWidth = 2;

  for (let i = 1; i <= 4; i += 1) {
    const y = (height / 5) * i;
    ctx.beginPath();
    ctx.moveTo(32, y);
    ctx.lineTo(width - 24, y);
    ctx.stroke();
  }

  if (points.length < 2) {
    ctx.fillStyle = "#70737c";
    ctx.font = "600 24px -apple-system, BlinkMacSystemFont, Segoe UI";
    ctx.textAlign = "center";
    ctx.fillText("Trage zwei Werte ein", width / 2, height / 2);
    return;
  }

  const weights = points.map((point) => Number(point.weight));
  const min = Math.min(...weights, state.profile.goalWeight) - 1;
  const max = Math.max(...weights, state.profile.goalWeight) + 1;
  const xFor = (index) => 42 + (index * (width - 84)) / (points.length - 1);
  const yFor = (value) => height - 34 - ((value - min) * (height - 68)) / (max - min || 1);

  ctx.strokeStyle = "#34c759";
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(38, yFor(state.profile.goalWeight));
  ctx.lineTo(width - 32, yFor(state.profile.goalWeight));
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = "#007aff";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  points.forEach((point, index) => {
    const x = xFor(index);
    const y = yFor(Number(point.weight));
    index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  points.forEach((point, index) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#007aff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(xFor(index), yFor(Number(point.weight)), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(dateString));
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
});

els.quickAddForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addMealFromText(els.mealNameInput.value.trim());
  els.quickAddForm.reset();
  els.mealNameInput.focus();
});

els.clearMealsButton.addEventListener("click", () => {
  state.mealsByDate[todayKey()] = [];
  saveState();
  renderSummary();
  renderMeals();
});

els.stepsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveSteps(els.stepsInput.value);
});

els.stepsInput.addEventListener("change", () => {
  saveSteps(els.stepsInput.value);
});

els.addWeightButton.addEventListener("click", () => {
  els.weightDateInput.value = todayKey();
  els.weightEntryInput.value = state.profile.weight;
  els.weightModal.showModal();
});

els.weightForm.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  addWeight(els.weightDateInput.value, els.weightEntryInput.value);
  els.weightModal.close();
});

els.saveProfileButton.addEventListener("click", saveProfileFromForm);
els.profileForm.addEventListener("change", saveProfileFromForm);

render();
