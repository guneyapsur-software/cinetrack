/* ===== Movies page — search, filter, sort ===== */
(function () {
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const searchEl = document.getElementById("search");
  const genreEl = document.getElementById("genre");
  const statusEl = document.getElementById("status");
  const sortEl = document.getElementById("sort");

  function populateGenres() {
    const genres = window.CT.getGenres();
    genres.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      genreEl.appendChild(opt);
    });
  }

  function read() {
    const user = window.CT.getCurrentUser();
    const lib = user ? window.CT.getUserLibrary(user.id) : {};
    const movies = window.CT.getMovies();

    const q = searchEl.value.trim().toLowerCase();
    const genre = genreEl.value;
    const status = statusEl.value;
    const sortBy = sortEl.value;

    let filtered = movies.filter((m) => {
      if (q) {
        const haystack = `${m.title} ${m.director}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (genre && m.genre !== genre) return false;
      if (status) {
        const entry = lib[m.id];
        if (status === "favorite") {
          if (!entry?.favorite) return false;
        } else if (status === "none") {
          if (entry?.status === "watched" || entry?.status === "watchlist" || entry?.favorite) return false;
        } else if (entry?.status !== status) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      return a.title.localeCompare(b.title);
    });

    return { items: filtered, lib };
  }

  function render() {
    const { items, lib } = read();
    if (!items.length) {
      grid.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";
    grid.innerHTML = items.map((m) => window.UI.movieCardMarkup(m, lib[m.id])).join("");
  }

  populateGenres();
  render();

  // Read URL params (lets us deep-link to a genre filter)
  const params = new URLSearchParams(location.search);
  if (params.get("genre")) {
    genreEl.value = params.get("genre");
    render();
  }

  [searchEl, genreEl, statusEl, sortEl].forEach((el) =>
    el.addEventListener("input", render)
  );
})();
