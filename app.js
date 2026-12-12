/*
 * All You Can Beat List
 * Renders the levels page, the player leaderboard and the about page.
 * Level data lives in data.js.
 */

// ---------- Settings ----------

const MAIN_LIMIT = 12;      // ranks 1-12 make up the Main list
const EXTENDED_LIMIT = 20;  // ranks 13-20 are Extended, everything after is Legacy
const TABS = ["Main", "Extended", "Legacy"];
const THEME_KEY = "theme";

// ---------- State ----------

const state = {
  view: "levels",
  tab: "Main",
  query: "",
  openRank: null, // rank of the level card that is currently expanded
};

const app = document.getElementById("app");
const themeToggle = document.getElementById("theme-toggle");

// ---------- Scoring ----------

function getTier(rank) {
  if (rank <= MAIN_LIMIT) return "Main";
  if (rank <= EXTENDED_LIMIT) return "Extended";
  return "Legacy";
}

// Points drop off exponentially with rank. Legacy levels are worth nothing.
function getPoints(rank) {
  if (getTier(rank) === "Legacy") return 0;
  return Math.round(250 * Math.exp(-0.11 * (rank - 1)) * 10) / 10;
}

// Verifiers and anyone with a 100% completion earn the level's points.
function buildLeaderboard() {
  const players = {};

  function credit(name, level) {
    if (!players[name]) {
      players[name] = { name, points: 0, completions: 0, hardest: level };
    }
    const player = players[name];
    player.points += getPoints(level.rank);
    player.completions += 1;
    if (level.rank < player.hardest.rank) player.hardest = level;
  }

  for (const level of LEVELS) {
    credit(level.verifier, level);
    for (const record of level.records) {
      if (record.percent === 100 && record.player !== level.verifier) {
        credit(record.player, level);
      }
    }
  }

  return Object.values(players).sort((a, b) => b.points - a.points);
}

// ---------- Small helpers ----------

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  }[char]));
}

// There are no level thumbnails, so each level gets a blue/purple
// colour based on its name.
function getHue(name) {
  let hash = 7;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return 200 + (hash % 100);
}

function videoLink(url) {
  return url ? `<a href="${escapeHtml(url)}">Watch</a>` : "–";
}

// ---------- Levels page ----------

function levelCardHtml(level) {
  const hue = getHue(level.name);
  const tier = getTier(level.rank);
  const isOpen = state.openRank === level.rank;
  const pointsLabel = tier === "Legacy" ? "Legacy" : `${getPoints(level.rank)} pts`;

  const recordRows = level.records
    .map((r) => `<tr><td>${escapeHtml(r.player)}</td><td>${r.percent}%</td><td>${videoLink(r.video)}</td></tr>`)
    .join("");

  return `
    <div class="level${isOpen ? " open" : ""}">
      <div class="level-row" data-rank="${level.rank}">
        <div class="rank">#${level.rank}</div>
        <div class="thumb" style="background: linear-gradient(135deg, hsl(${hue}, 60%, 55%), hsl(${hue + 30}, 60%, 35%))"></div>
        <div class="level-info">
          <div class="level-name">${escapeHtml(level.name)}</div>
          <div class="level-meta">by ${escapeHtml(level.creator)} · verified by ${escapeHtml(level.verifier)}</div>
        </div>
        <div class="points">${pointsLabel}</div>
      </div>
      <div class="level-details">
        <p>
          <span class="chip">ID ${escapeHtml(level.id)}</span>
          <span class="chip">${tier}</span>
          <span class="chip">Min. ${level.minPercent}%</span>
        </p>
        <div class="table-wrap">
          <table>
            <tr><th>Player</th><th>Progress</th><th>Video</th></tr>
            <tr><td>${escapeHtml(level.verifier)} (verifier)</td><td>100%</td><td>${videoLink(level.video)}</td></tr>
            ${recordRows}
          </table>
        </div>
      </div>
    </div>`;
}

// While searching, every tab is searched at once.
function getVisibleLevels() {
  return LEVELS.filter((level) => {
    if (!state.query && getTier(level.rank) !== state.tab) return false;
    const searchable = `${level.name} ${level.creator} ${level.verifier}`.toLowerCase();
    return searchable.includes(state.query);
  });
}

function renderLevelList() {
  const levels = getVisibleLevels();
  document.getElementById("level-list").innerHTML = levels.length
    ? levels.map(levelCardHtml).join("")
    : `<div class="empty">No levels match your search.</div>`;
}

function updateTabs() {
  document.querySelectorAll(".tabs button").forEach((button) => {
    button.classList.toggle("on", button.dataset.tab === state.tab && !state.query);
  });
}

function showLevelsPage() {
  const tabButtons = TABS
    .map((tab) => `<button data-tab="${tab}">${tab}</button>`)
    .join("");

  app.innerHTML = `
    <h1>Demon List</h1>
    <p class="subtitle">Hardest extreme demons, ranked. Click a level for records.</p>
    <div class="tools">
      <input id="search" placeholder="Search level, creator or verifier…" value="${escapeHtml(state.query)}">
      <div class="tabs">${tabButtons}</div>
    </div>
    <div id="level-list"></div>`;

  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    state.query = search.value.trim().toLowerCase();
    updateTabs();
    renderLevelList();
  });

  document.querySelector(".tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    state.tab = button.dataset.tab;
    state.query = "";
    state.openRank = null;
    showLevelsPage();
  });

  document.getElementById("level-list").addEventListener("click", (event) => {
    const row = event.target.closest(".level-row");
    if (!row) return;
    const card = row.parentElement;
    card.classList.toggle("open");
    state.openRank = card.classList.contains("open") ? Number(row.dataset.rank) : null;
  });

  updateTabs();
  renderLevelList();
}

// ---------- Players page ----------

function showPlayersPage() {
  const rows = buildLeaderboard()
    .map((player, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(player.name)}</td>
        <td>${Math.round(player.points * 10) / 10}</td>
        <td>${player.completions}</td>
        <td>${escapeHtml(player.hardest.name)} (#${player.hardest.rank})</td>
      </tr>`)
    .join("");

  app.innerHTML = `
    <h1>Player Leaderboard</h1>
    <p class="subtitle">Points come from verifications and 100% completions on the Main and Extended lists.</p>
    <div class="table-wrap">
      <table>
        <tr><th>#</th><th>Player</th><th>Points</th><th>Completions</th><th>Hardest</th></tr>
        ${rows}
      </table>
    </div>`;
}

// ---------- About page ----------

function showAboutPage() {
  app.innerHTML = `
    <h1>About</h1>
    <p class="subtitle">How this list works.</p>
    <p><b>Tiers.</b> Main holds the top ${MAIN_LIMIT} levels and earns the most points. Extended covers the next ${EXTENDED_LIMIT - MAIN_LIMIT}. Everything below becomes Legacy and no longer awards points.</p>
    <p><b>Points.</b> Level points fall off exponentially with rank. The formula is in <code>getPoints()</code> in <code>js/app.js</code> if you want to change it.</p>
    <p><b>Editing the list.</b> Add your own levels, records and video links in <code>js/data.js</code>.</p>`;
}

// ---------- Navigation ----------

const pages = {
  levels: showLevelsPage,
  players: showPlayersPage,
  about: showAboutPage,
};

function showView(view) {
  state.view = view;
  document.querySelectorAll("nav [data-view]").forEach((button) => {
    button.classList.toggle("on", button.dataset.view === view);
  });
  pages[view]();
}

document.querySelector("nav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (button) showView(button.dataset.view);
});

// ---------- Theme ----------

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    // Storage can be blocked (private browsing, etc). The toggle still works.
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  setTheme(isDark ? "light" : "dark");
});

// ---------- Start ----------

setTheme(document.documentElement.dataset.theme || "light");
showView("levels");
