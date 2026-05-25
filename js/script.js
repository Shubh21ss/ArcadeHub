
const games = [
  { id: "pixel-bounce", title: "Pixel Bounce", file: "games/pixel-bounce/index.html", category: "arcade", rating: 4.6, icon: "🟨", thumbBg: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)", description: "Fast reflex arcade challenge. Keep the momentum going, react quickly, and survive as long as possible.", controls: "Arrow Keys / WASD to move", featured: false },
  { id: "pixel-bros", title: "Pixel Bros", file: "games/pixel-bros/index.html", category: "platformer", rating: 4.8, icon: "🕹️", thumbBg: "linear-gradient(135deg, #2d1b69, #11998e)", description: "Classic platformer style gameplay with jumps, movement timing, and old-school pixel energy.", controls: "Arrow Keys / WASD to move • Space to jump / action", featured: false },
  { id: "pixel-defense-v2", title: "Pixel Defense V2", file: "games/pixel-defense-v2/index.html", category: "action", rating: 4.7, icon: "🛡️", thumbBg: "linear-gradient(135deg, #3a0f0f, #7a1f1f, #ff6b6b)", description: "Tower defense style gameplay. Place, manage, and defend against enemy waves with upgrade decisions.", controls: "Mouse to place/select • UI buttons for upgrades", featured: true },
  { id: "pixel-survivors", title: "Pixel Survivors", file: "games/pixel-survivors/index.html", category: "survival", rating: 4.9, icon: "⚔️", thumbBg: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", description: "Survival-focused action. Stay alive, dodge threats, and build momentum through escalating pressure.", controls: "Arrow Keys / WASD to move", featured: false }
];

const gamesGrid = document.getElementById("gamesGrid");
const recentRow = document.getElementById("recentRow");
const searchInput = document.getElementById("searchInput");
const categoryBar = document.getElementById("categoryBar");
const totalGamesStat = document.getElementById("totalGamesStat");
const favoritesStat = document.getElementById("favoritesStat");
const recentStat = document.getElementById("recentStat");
const featuredThumb = document.getElementById("featuredThumb");
const featuredTitle = document.getElementById("featuredTitle");
const featuredDesc = document.getElementById("featuredDesc");
const featuredPlayBtn = document.getElementById("featuredPlayBtn");
const playFeaturedBtn = document.getElementById("playFeaturedBtn");
const quickLaunchList = document.getElementById("quickLaunchList");
const detailsOverlay = document.getElementById("detailsOverlay");
const detailsCloseBtn = document.getElementById("detailsCloseBtn");
const detailsTitle = document.getElementById("detailsTitle");
const detailsThumb = document.getElementById("detailsThumb");
const detailsCategory = document.getElementById("detailsCategory");
const detailsRating = document.getElementById("detailsRating");
const detailsFile = document.getElementById("detailsFile");
const detailsDescription = document.getElementById("detailsDescription");
const detailsControls = document.getElementById("detailsControls");
const detailsPlayBtn = document.getElementById("detailsPlayBtn");
const detailsFavBtn = document.getElementById("detailsFavBtn");
const gameOverlay = document.getElementById("gameOverlay");
const gameHeadIcon = document.getElementById("gameHeadIcon");
const gameHeadTitle = document.getElementById("gameHeadTitle");
const gameControlsHint = document.getElementById("gameControlsHint");
const gameFrame = document.getElementById("gameFrame");
const loadingScreen = document.getElementById("loadingScreen");
const closeGameBtn = document.getElementById("closeGameBtn");
const newTabBtn = document.getElementById("newTabBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

let currentCategory = "all";
let currentSearch = "";
let currentGame = null;
let detailsGame = null;

const STORAGE_KEYS = { favorites: "arcadehub_favorites_v3", recent: "arcadehub_recent_v3" };

function getFavorites() { try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || []; } catch { return []; } }
function setFavorites(favs) { localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favs)); }
function getRecent() { try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.recent)) || []; } catch { return []; } }
function setRecent(items) { localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(items)); }
function isFavorite(gameId) { return getFavorites().includes(gameId); }
function toggleFavorite(gameId) { const favs = getFavorites(); const index = favs.indexOf(gameId); if (index >= 0) favs.splice(index, 1); else favs.push(gameId); setFavorites(favs); renderAll(); }
function addRecent(gameId) { const recent = getRecent().filter(id => id !== gameId); recent.unshift(gameId); setRecent(recent.slice(0, 6)); renderStats(); renderRecent(); }
function getGameById(id) { return games.find(g => g.id === id); }
function getFeaturedGame() { return games.find(g => g.featured) || games[0]; }
function formatCategory(category) { return category.charAt(0).toUpperCase() + category.slice(1); }
function categoryPill(category) { return `<span class="pill ${category}">${category.toUpperCase()}</span>`; }
function escapeHtml(text) { const div = document.createElement("div"); div.textContent = text; return div.innerHTML; }

function renderStats() { totalGamesStat.textContent = games.length; favoritesStat.textContent = getFavorites().length; recentStat.textContent = getRecent().length; }
function renderFeatured() {
  const game = getFeaturedGame();
  featuredThumb.style.background = game.thumbBg; featuredThumb.textContent = game.icon; featuredTitle.textContent = game.title; featuredDesc.textContent = game.description;
  featuredPlayBtn.onclick = () => openGame(game); playFeaturedBtn.onclick = () => openGame(game);
  const quickGames = games.slice(0, 3);
  quickLaunchList.innerHTML = quickGames.map(g => `<div class="mini-item" data-id="${g.id}"><div class="mini-left"><div class="mini-icon">${g.icon}</div><div><div class="mini-name">${escapeHtml(g.title)}</div><div class="mini-tag">${escapeHtml(formatCategory(g.category))}</div></div></div><div class="mini-tag">★ ${g.rating}</div></div>`).join("");
  quickLaunchList.querySelectorAll(".mini-item").forEach(item => item.addEventListener("click", () => { const game = getGameById(item.dataset.id); if (game) openGame(game); }));
}
function renderRecent() {
  const recentGames = getRecent().map(getGameById).filter(Boolean);
  if (!recentGames.length) {
    recentRow.innerHTML = `<div class="recent-card" style="grid-column:1/-1; cursor:default;"><div class="recent-icon" style="background:rgba(255,255,255,0.03);">🕘</div><div class="recent-info"><div class="recent-name">No recent games yet</div><div class="recent-meta">Launch a game and it will appear here</div></div></div>`;
    return;
  }
  recentRow.innerHTML = recentGames.map(game => `<div class="recent-card" data-id="${game.id}"><div class="recent-icon" style="background:${game.thumbBg};">${game.icon}</div><div class="recent-info"><div class="recent-name">${escapeHtml(game.title)}</div><div class="recent-meta">${escapeHtml(formatCategory(game.category))} • ★ ${game.rating}</div></div></div>`).join("");
  recentRow.querySelectorAll(".recent-card").forEach(card => card.addEventListener("click", () => { const game = getGameById(card.dataset.id); if (game) openGame(game); }));
}
function getFilteredGames() {
  const search = currentSearch.trim().toLowerCase(); const favorites = getFavorites();
  return games.filter(game => {
    const matchesCategory = currentCategory === "all" ? true : currentCategory === "favorites" ? favorites.includes(game.id) : game.category === currentCategory;
    const matchesSearch = game.title.toLowerCase().includes(search) || game.category.toLowerCase().includes(search) || game.description.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });
}
function renderGames() {
  const filtered = getFilteredGames();
  if (!filtered.length) { gamesGrid.innerHTML = `<div class="empty-state"><h3>No games found</h3><p>Either your filter is too strict or your search is bad. Try again.</p></div>`; return; }
  gamesGrid.innerHTML = filtered.map(game => {
    const favActive = isFavorite(game.id) ? "active" : "";
    return `<article class="game-card"><div class="game-thumb" style="background:${game.thumbBg};"><button class="favorite-btn ${favActive}" data-fav="${game.id}" title="Toggle Favorite">♥</button><div>${game.icon}</div></div><div class="game-body"><div class="game-top"><div class="game-title">${escapeHtml(game.title)}</div><div class="game-rating">★ ${game.rating}</div></div><div class="meta-row">${categoryPill(game.category)}</div><div class="game-desc">${escapeHtml(game.description)}</div><div class="card-actions"><button class="play-btn" data-play="${game.id}">PLAY NOW</button><button class="details-btn" data-details="${game.id}">Details</button></div></div></article>`;
  }).join("");
  gamesGrid.querySelectorAll("[data-play]").forEach(btn => btn.addEventListener("click", () => { const game = getGameById(btn.dataset.play); if (game) openGame(game); }));
  gamesGrid.querySelectorAll("[data-details]").forEach(btn => btn.addEventListener("click", () => { const game = getGameById(btn.dataset.details); if (game) openDetails(game); }));
  gamesGrid.querySelectorAll("[data-fav]").forEach(btn => btn.addEventListener("click", (e) => { e.stopPropagation(); toggleFavorite(btn.dataset.fav); }));
}
function openDetails(game) {
  detailsGame = game;
  detailsTitle.textContent = game.title; detailsThumb.style.background = game.thumbBg; detailsThumb.textContent = game.icon;
  detailsCategory.textContent = formatCategory(game.category); detailsRating.textContent = `★ ${game.rating}`; detailsFile.textContent = game.file;
  detailsDescription.textContent = game.description; detailsControls.textContent = game.controls;
  detailsFavBtn.textContent = isFavorite(game.id) ? "Remove from Favorites" : "Add to Favorites";
  detailsPlayBtn.onclick = () => { closeDetails(); openGame(game); };
  detailsFavBtn.onclick = () => { toggleFavorite(game.id); detailsFavBtn.textContent = isFavorite(game.id) ? "Remove from Favorites" : "Add to Favorites"; };
  detailsOverlay.classList.add("active"); document.body.style.overflow = "hidden";
}
function closeDetails() { detailsOverlay.classList.remove("active"); if (!gameOverlay.classList.contains("active")) document.body.style.overflow = ""; }
function openGame(game) {
  currentGame = game;
  gameHeadIcon.textContent = game.icon; gameHeadTitle.textContent = game.title; gameControlsHint.innerHTML = `<span>Controls:</span> ${escapeHtml(game.controls)}`;
  loadingScreen.classList.remove("hidden"); gameFrame.src = game.file; gameOverlay.classList.add("active"); document.body.style.overflow = "hidden"; addRecent(game.id);
}
function closeGame() { gameOverlay.classList.remove("active"); gameFrame.src = ""; currentGame = null; if (!detailsOverlay.classList.contains("active")) document.body.style.overflow = ""; }
gameFrame.addEventListener("load", () => setTimeout(() => loadingScreen.classList.add("hidden"), 350));
newTabBtn.addEventListener("click", () => { if (!currentGame) return; window.open(currentGame.file, "_blank"); });
fullscreenBtn.addEventListener("click", async () => { const modal = document.querySelector(".game-modal"); try { if (!document.fullscreenElement) await modal.requestFullscreen(); else await document.exitFullscreen(); } catch (err) { alert("Fullscreen is blocked or unsupported in this browser."); } });
closeGameBtn.addEventListener("click", closeGame); detailsCloseBtn.addEventListener("click", closeDetails);
detailsOverlay.addEventListener("click", (e) => { if (e.target === detailsOverlay) closeDetails(); });
gameOverlay.addEventListener("click", (e) => { if (e.target === gameOverlay) closeGame(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (gameOverlay.classList.contains("active")) { closeGame(); return; } if (detailsOverlay.classList.contains("active")) closeDetails(); } });
searchInput.addEventListener("input", (e) => { currentSearch = e.target.value.toLowerCase(); renderGames(); });
categoryBar.querySelectorAll(".cat-btn").forEach(btn => btn.addEventListener("click", () => { categoryBar.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active")); btn.classList.add("active"); currentCategory = btn.dataset.category; renderGames(); }));
function renderAll() { renderStats(); renderFeatured(); renderRecent(); renderGames(); }
renderAll();
