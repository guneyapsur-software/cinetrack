/* ===== Profile page — stats + genre breakdown ===== */
(function () {
  const root = document.getElementById("root");
  const user = window.UI.requireLogin();
  if (!user) return;

  function avgRating(ratings) {
    const real = ratings.filter((r) => r > 0);
    if (!real.length) return "—";
    const sum = real.reduce((a, b) => a + b, 0);
    return (sum / real.length).toFixed(1);
  }

  function render() {
    const lib = window.CT.getUserLibrary(user.id);
    const movies = window.CT.getMovies();

    const watched = movies.filter((m) => lib[m.id]?.status === "watched");
    const watchlist = movies.filter((m) => lib[m.id]?.status === "watchlist");
    const favorites = movies.filter((m) => lib[m.id]?.favorite);

    const totalRuntime = watched.reduce((a, m) => a + (m.runtime || 0), 0);
    const totalHours = (totalRuntime / 60).toFixed(1);
    const userRatings = watched.map((m) => lib[m.id]?.rating || 0);

    // Build a frequency map of genres across watched films.
    const genreCount = {};
    watched.forEach((m) => {
      genreCount[m.genre] = (genreCount[m.genre] || 0) + 1;
    });
    const ranked = Object.entries(genreCount).sort((a, b) => b[1] - a[1]);
    const max = ranked[0]?.[1] || 1;

    root.innerHTML = `
      <div class="profile-head">
        <div class="big-avatar">${user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1 style="font-size: 28px; margin-bottom: 4px;">${window.UI.escapeHTML(user.name)}</h1>
          <p style="color: var(--text-dim); font-size: 14px;">${window.UI.escapeHTML(user.email)}</p>
          <p style="color: var(--text-mute); font-size: 13px; margin-top: 4px;">
            Member since ${new Date(user.joinedAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Watched</div>
          <div class="stat-value">${watched.length}</div>
          <div class="stat-sub">films completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Watchlist</div>
          <div class="stat-value">${watchlist.length}</div>
          <div class="stat-sub">queued for later</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Favorites</div>
          <div class="stat-value">${favorites.length}</div>
          <div class="stat-sub">all-time loves</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Hours watched</div>
          <div class="stat-value">${totalHours}</div>
          <div class="stat-sub">avg rating ${avgRating(userRatings)}/5</div>
        </div>
      </div>

      <div class="genre-chart">
        <h3>Most-watched genres</h3>
        ${
          ranked.length
            ? ranked
                .map(
                  ([g, n]) => `
              <div class="bar-row">
                <span>${window.UI.escapeHTML(g)}</span>
                <div class="bar-track"><div class="bar-fill" style="width: ${(n / max) * 100}%;"></div></div>
                <span style="text-align:right; color: var(--text-dim);">${n}</span>
              </div>`
                )
                .join("")
            : `<p style="color: var(--text-dim);">Mark some films as watched and your taste will show up here.</p>`
        }
      </div>
    `;
  }

  render();
})();
