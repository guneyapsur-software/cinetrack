/* ===== CineTrack — Shared App Layer =====
 * Injects the header/footer on every page, highlights the
 * active nav link, exposes a tiny toast helper and offers a
 * couple of shared DOM utilities (poster rendering, etc).
 */

function currentPage() {
  const path = location.pathname.split("/").pop() || "index.html";
  return path.replace(/\.html$/, "") || "index";
}

function isActive(target) {
  return currentPage() === target ? "active" : "";
}

function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;

  const user = window.CT.getCurrentUser();

  const userActions = user
    ? `<span class="user-chip">
         <span class="avatar">${user.name.charAt(0).toUpperCase()}</span>
         <a href="profile.html">${escapeHTML(user.name)}</a>
       </span>
       <button class="btn btn-ghost btn-sm" id="logout-btn">Sign out</button>`
    : `<a class="btn btn-ghost btn-sm" href="login.html">Sign in</a>
       <a class="btn btn-primary btn-sm" href="register.html">Register</a>`;

  host.className = "site-header";
  host.innerHTML = `
    <div class="container">
      <a href="index.html" class="logo">
        <span class="logo-mark">🎬</span>
        <span class="logo-text">Cine<span>Track</span></span>
      </a>
      <nav class="main-nav" id="main-nav">
        <a href="index.html" class="${isActive("index")}">Home</a>
        <a href="movies.html" class="${isActive("movies")}">Movies</a>
        <a href="favorites.html" class="${isActive("favorites")}">Favorites</a>
        <a href="add.html" class="${isActive("add")}">Add Movie</a>
        <a href="about.html" class="${isActive("about")}">About</a>
      </nav>
      <div class="header-actions">
        ${userActions}
        <button class="menu-toggle" id="menu-toggle" aria-label="Open menu">☰</button>
      </div>
    </div>
  `;

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const logout = document.getElementById("logout-btn");
  if (logout) {
    logout.addEventListener("click", () => {
      window.CT.logoutUser();
      toast("Signed out", "success");
      setTimeout(() => (location.href = "index.html"), 400);
    });
  }
}

function renderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  host.className = "site-footer";
  host.innerHTML = `
    <div class="container">
      <div>© 2026 CineTrack. Built for the Internet Programming course.</div>
      <div>Made by Güney Apsur · Altınbaş University</div>
    </div>
  `;
}

/* ===== Toast notifications ===== */
function ensureToastHost() {
  let host = document.querySelector(".toast-host");
  if (!host) {
    host = document.createElement("div");
    host.className = "toast-host";
    document.body.appendChild(host);
  }
  return host;
}

function toast(message, type = "info", timeout = 2500) {
  const host = ensureToastHost();
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";
    el.style.transition = "all 200ms ease";
    setTimeout(() => el.remove(), 220);
  }, timeout);
}

/* ===== Shared DOM helpers ===== */
function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function posterMarkup(movie, opts = {}) {
  const { showRating = true } = opts;
  return `
    <div class="poster" style="background: linear-gradient(160deg, ${movie.color1}, ${movie.color2});">
      <div class="poster-emoji">${movie.emoji || "🎞️"}</div>
      <div class="poster-title">${escapeHTML(movie.title)}</div>
      ${
        showRating
          ? `<span class="poster-rating">★ ${Number(movie.rating).toFixed(1)}</span>`
          : ""
      }
    </div>
  `;
}

function movieCardMarkup(movie, entry) {
  const tags = [];
  if (entry?.status === "watched") tags.push(`<span class="tag tag-status-watched">✓ Watched</span>`);
  if (entry?.status === "watchlist") tags.push(`<span class="tag tag-status-watchlist">⏱ Watchlist</span>`);
  if (entry?.favorite) tags.push(`<span class="tag tag-status-favorite">♥ Favorite</span>`);
  tags.push(`<span class="tag">${escapeHTML(movie.genre)}</span>`);

  return `
    <a class="movie-card" href="detail.html?id=${encodeURIComponent(movie.id)}">
      ${posterMarkup(movie)}
      <div class="movie-info">
        <h3>${escapeHTML(movie.title)}</h3>
        <div class="movie-meta">
          <span>${movie.year}</span>
          <span>·</span>
          <span>${movie.runtime ? movie.runtime + " min" : "—"}</span>
        </div>
        <div class="movie-tags">${tags.join("")}</div>
      </div>
    </a>
  `;
}

/* ===== Auth gating helpers ===== */
function requireLogin(redirect = "login.html") {
  const user = window.CT.getCurrentUser();
  if (!user) {
    toast("Please sign in to continue.", "error");
    setTimeout(() => (location.href = redirect), 600);
    return null;
  }
  return user;
}

/* ===== Boot on every page ===== */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});

window.UI = {
  toast,
  escapeHTML,
  posterMarkup,
  movieCardMarkup,
  requireLogin
};
