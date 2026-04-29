/* ===== Add a new movie ===== */
(function () {
  const form = document.getElementById("add-form");
  const err = document.getElementById("err");

  document.addEventListener("DOMContentLoaded", () => {
    if (!window.UI.requireLogin()) return;
  });

  function fail(message) {
    err.textContent = message;
  }

  // Generate two random hex shades for the poster gradient.
  function randomShade() {
    const palette = [
      ["#1f2a44", "#0b0d12"],
      ["#3a1f1f", "#150505"],
      ["#102733", "#000"],
      ["#1a261a", "#0b0d12"],
      ["#2b1640", "#0b0d12"],
      ["#1c0f0a", "#000"],
      ["#0f0f10", "#2a1f1f"]
    ];
    return palette[Math.floor(Math.random() * palette.length)];
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = "";

    const user = window.UI.requireLogin();
    if (!user) return;

    const title = document.getElementById("title").value.trim();
    const year = Number(document.getElementById("year").value);
    const genre = document.getElementById("genre").value;
    const rating = Number(document.getElementById("rating").value || 0);

    if (!title) return fail("Please enter a title.");
    if (!year || year < 1900 || year > 2099) return fail("Please enter a valid year.");
    if (!genre) return fail("Please pick a genre.");
    if (rating < 0 || rating > 10) return fail("Rating must be between 0 and 10.");

    const [c1, c2] = randomShade();

    const movie = window.CT.addMovie({
      title,
      year,
      genre,
      director: document.getElementById("director").value,
      runtime: document.getElementById("runtime").value,
      rating,
      description: document.getElementById("description").value,
      emoji: document.getElementById("emoji").value || "🎬",
      color1: c1,
      color2: c2
    });

    window.UI.toast("Movie added to catalogue", "success");
    setTimeout(() => (location.href = `detail.html?id=${encodeURIComponent(movie.id)}`), 500);
  });
})();
