/* ===== Favorites + Watchlist tabs ===== */
(function () {
  const root = document.getElementById("root");

  function render() {
    const user = window.CT.getCurrentUser();
    if (!user) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="icon">🔒</div>
          <h3>Sign in to see your favorites</h3>
          <p>Create a free account to start building your library.</p>
          <a class="btn btn-primary" href="login.html" style="margin-top:12px;">Sign in</a>
        </div>`;
      return;
    }

    const lib = window.CT.getUserLibrary(user.id);
    const movies = window.CT.getMovies();

    const favorites = movies.filter((m) => lib[m.id]?.favorite);
    const watchlist = movies.filter((m) => lib[m.id]?.status === "watchlist");
    const watched = movies.filter((m) => lib[m.id]?.status === "watched");

    root.innerHTML = `
      <section style="margin-bottom: 36px;">
        <div class="section-head"><h2>♥ Favorites <span style="color:var(--text-mute); font-weight:400; font-size:14px;">(${favorites.length})</span></h2></div>
        ${
          favorites.length
            ? `<div class="movie-grid">${favorites
                .map((m) => window.UI.movieCardMarkup(m, lib[m.id]))
                .join("")}</div>`
            : `<div class="empty-state"><div class="icon">♡</div><h3>No favorites yet</h3><p>Open a movie and tap the heart to save it here.</p></div>`
        }
      </section>

      <section style="margin-bottom: 36px;">
        <div class="section-head"><h2>⏱ Watchlist <span style="color:var(--text-mute); font-weight:400; font-size:14px;">(${watchlist.length})</span></h2></div>
        ${
          watchlist.length
            ? `<div class="movie-grid">${watchlist
                .map((m) => window.UI.movieCardMarkup(m, lib[m.id]))
                .join("")}</div>`
            : `<div class="empty-state"><div class="icon">⏱</div><h3>Watchlist is empty</h3><p>Add films you want to watch later.</p></div>`
        }
      </section>

      <section>
        <div class="section-head"><h2>✓ Watched <span style="color:var(--text-mute); font-weight:400; font-size:14px;">(${watched.length})</span></h2></div>
        ${
          watched.length
            ? `<div class="movie-grid">${watched
                .map((m) => window.UI.movieCardMarkup(m, lib[m.id]))
                .join("")}</div>`
            : `<div class="empty-state"><div class="icon">🍿</div><h3>Nothing watched yet</h3><p>Mark a movie as watched and it will show up here.</p></div>`
        }
      </section>
    `;
  }

  render();
})();
