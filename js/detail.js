/* ===== Movie detail page ===== */
(function () {
  const root = document.getElementById("root");
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const movie = id ? window.CT.getMovieById(id) : null;

  if (!movie) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="icon">🎬</div>
        <h3>Movie not found</h3>
        <p>The movie you're looking for doesn't exist.</p>
        <a class="btn btn-primary" href="movies.html" style="margin-top:12px;">Back to movies</a>
      </div>`;
    return;
  }

  function render() {
    const user = window.CT.getCurrentUser();
    const entry = user ? window.CT.getMovieEntry(user.id, movie.id) : null;
    const status = entry?.status || "none";
    const fav = !!entry?.favorite;
    const userRating = entry?.rating || 0;

    const stars = Array.from({ length: 5 }, (_, i) => {
      const isOn = i < userRating;
      return `<span class="star ${isOn ? "active" : ""}" data-value="${i + 1}">★</span>`;
    }).join("");

    root.innerHTML = `
      <div class="detail-grid">
        <div class="detail-poster">
          ${window.UI.posterMarkup(movie)}
        </div>
        <div class="detail-info">
          <h1>${window.UI.escapeHTML(movie.title)}</h1>
          <div class="sub">
            <span>📅 ${movie.year}</span>
            <span>🎭 ${window.UI.escapeHTML(movie.genre)}</span>
            <span>⏱ ${movie.runtime || "—"} min</span>
            <span style="color: var(--gold);">★ ${movie.rating}</span>
          </div>

          <p class="description">${window.UI.escapeHTML(movie.description)}</p>

          <div class="detail-actions">
            <button class="btn ${status === "watched" ? "btn-primary" : "btn-ghost"}" data-act="watched">
              ✓ ${status === "watched" ? "Watched" : "Mark as watched"}
            </button>
            <button class="btn ${status === "watchlist" ? "btn-primary" : "btn-ghost"}" data-act="watchlist">
              ⏱ ${status === "watchlist" ? "On watchlist" : "Add to watchlist"}
            </button>
            <button class="btn ${fav ? "btn-primary" : "btn-ghost"}" data-act="favorite">
              ${fav ? "♥ Favorited" : "♡ Add to favorites"}
            </button>
            ${
              status !== "none" || fav
                ? `<button class="btn btn-danger" data-act="remove">Remove from library</button>`
                : ""
            }
          </div>

          <div class="field" style="max-width: 300px;">
            <label>Your rating</label>
            <div class="stars" id="stars">${stars}</div>
          </div>

          <ul class="fact-list">
            <li><span class="label">Director</span><span>${window.UI.escapeHTML(movie.director)}</span></li>
            <li><span class="label">Genre</span><span>${window.UI.escapeHTML(movie.genre)}</span></li>
            <li><span class="label">Year</span><span>${movie.year}</span></li>
            <li><span class="label">Runtime</span><span>${movie.runtime || "—"} min</span></li>
            <li><span class="label">Critic score</span><span style="color: var(--gold);">★ ${movie.rating}</span></li>
            ${entry?.addedAt ? `<li><span class="label">Added to library</span><span>${new Date(entry.addedAt).toLocaleDateString()}</span></li>` : ""}
          </ul>

          ${
            movie.custom
              ? `<button class="btn btn-danger btn-sm" id="delete-movie" style="margin-top:18px;">Delete this movie from catalogue</button>`
              : ""
          }
        </div>
      </div>
    `;

    bindActions();
  }

  function bindActions() {
    document.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const user = window.UI.requireLogin();
        if (!user) return;
        const act = btn.dataset.act;

        if (act === "watched") {
          const entry = window.CT.getMovieEntry(user.id, movie.id);
          const wasWatched = entry?.status === "watched";
          window.CT.setMovieEntry(user.id, movie.id, {
            status: wasWatched ? "none" : "watched"
          });
          window.UI.toast(wasWatched ? "Removed from watched" : "Marked as watched", "success");
        } else if (act === "watchlist") {
          const entry = window.CT.getMovieEntry(user.id, movie.id);
          const onList = entry?.status === "watchlist";
          window.CT.setMovieEntry(user.id, movie.id, {
            status: onList ? "none" : "watchlist"
          });
          window.UI.toast(onList ? "Removed from watchlist" : "Added to watchlist", "success");
        } else if (act === "favorite") {
          const entry = window.CT.getMovieEntry(user.id, movie.id);
          window.CT.setMovieEntry(user.id, movie.id, { favorite: !entry?.favorite });
          window.UI.toast(entry?.favorite ? "Removed from favorites" : "Added to favorites", "success");
        } else if (act === "remove") {
          window.CT.setMovieEntry(user.id, movie.id, {
            status: "none",
            favorite: false,
            rating: 0
          });
          window.UI.toast("Removed from your library", "success");
        }
        render();
      });
    });

    document.querySelectorAll("#stars .star").forEach((star) => {
      star.addEventListener("click", () => {
        const user = window.UI.requireLogin();
        if (!user) return;
        const value = Number(star.dataset.value);
        const entry = window.CT.getMovieEntry(user.id, movie.id);
        const newRating = entry?.rating === value ? 0 : value;
        window.CT.setMovieEntry(user.id, movie.id, { rating: newRating });
        window.UI.toast(newRating ? `You rated this ${newRating}/5` : "Rating cleared", "success");
        render();
      });
    });

    const del = document.getElementById("delete-movie");
    if (del) {
      del.addEventListener("click", () => {
        if (!confirm("Delete this movie from the catalogue?")) return;
        window.CT.deleteMovie(movie.id);
        window.UI.toast("Movie deleted", "success");
        setTimeout(() => (location.href = "movies.html"), 400);
      });
    }
  }

  render();
})();
