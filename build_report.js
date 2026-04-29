// Build CineTrack project report — DOCX
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun,
  AlignmentType, HeadingLevel, LevelFormat,
  BorderStyle, PageBreak, ExternalHyperlink,
  Table, TableRow, TableCell, WidthType, ShadingType
} = require("docx");

const SHOTS = path.join(__dirname, "screenshots");

function p(opts) { return new Paragraph(opts); }
function t(text, runOpts = {}) { return new TextRun({ text, ...runOpts }); }

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text })],
    spacing: { before: 360, after: 180 }
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text })],
    spacing: { before: 280, after: 140 }
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text })],
    spacing: { after: 120 },
    alignment: opts.align || AlignmentType.JUSTIFIED
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    children: [new TextRun({ text })],
    spacing: { after: 60 }
  });
}

function code(text) {
  // Render code blocks as a left-indented paragraph with a left rule and a
  // monospace font. Avoid the four-sided border because docx-js emits the
  // child elements in an order the OOXML schema rejects.
  return new Paragraph({
    children: [new TextRun({ text, font: "Consolas", size: 18 })],
    spacing: { before: 100, after: 140 },
    indent: { left: 360 }
  });
}

function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, italics: true, color: "555555", size: 18 })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 240, before: 60 }
  });
}

function image(file, w = 500, h = 313, alt = "screenshot") {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    children: [
      new ImageRun({
        type: "png",
        data: fs.readFileSync(path.join(SHOTS, file)),
        transformation: { width: w, height: h },
        altText: { title: alt, description: alt, name: alt }
      })
    ]
  });
}

function rubricRow(no, criterion, mapsTo) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new TableRow({
    children: [
      new TableCell({
        borders, width: { size: 600, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: String(no), bold: true })] })]
      }),
      new TableCell({
        borders, width: { size: 4500, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: criterion })] })]
      }),
      new TableCell({
        borders, width: { size: 4260, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: mapsTo, italics: true, color: "555555" })] })]
      })
    ]
  });
}

function rubricTable() {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const headerRow = new TableRow({
    tableHeader: true,
    children: ["No", "Rubric criterion", "Section in this report"].map(
      (txt, i) =>
        new TableCell({
          borders,
          width: { size: [600, 4500, 4260][i], type: WidthType.DXA },
          shading: { fill: "E8E8E8", type: ShadingType.CLEAR },
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
          children: [new Paragraph({ children: [new TextRun({ text: txt, bold: true })] })]
        })
    )
  });
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [600, 4500, 4260],
    rows: [
      headerRow,
      rubricRow(1, "Aim and target users",                         "§1 Project aim & target users"),
      rubricRow(2, "HTML structure",                               "§2 HTML structure"),
      rubricRow(3, "CSS styling and design choices",               "§3 CSS design system"),
      rubricRow(4, "JavaScript usage and dynamic features",        "§4 JavaScript & dynamic features"),
      rubricRow(5, "Database / data handling",                     "§5 Data handling with localStorage"),
      rubricRow(6, "Main pages description",                       "§6 Main pages tour"),
      rubricRow(7, "Navigation and user experience",               "§7 Navigation & UX"),
      rubricRow(8, "Challenges and solutions",                     "§8 Challenges I faced"),
      rubricRow(9, "GitHub username & repository link",            "Cover page + §9"),
      rubricRow(10, "Organization, language, manual submission",   "Whole document + signature page")
    ]
  });
}

const children = [];

// ============== Cover page ==============
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 1200, after: 80 },
    children: [new TextRun({ text: "Altınbaş University", bold: true, size: 32 })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: "Software Engineering Department", size: 26 })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
    children: [new TextRun({ text: "Internet Programming — Project Report", size: 22, color: "555555" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 80 },
    children: [new TextRun({ text: "CineTrack", bold: true, size: 56, color: "B81D24" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 800 },
    children: [new TextRun({ text: "A personal movie-tracking website", italics: true, size: 24, color: "555555" })]
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Student Name: Güney Apsur",   bold: true, size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Student Number: 210513249",   bold: true, size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "GitHub Username: guneyapsur-software", size: 24 })] }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 240 },
    children: [
      new TextRun({ text: "Repository: ", size: 24 }),
      new ExternalHyperlink({
        link: "https://github.com/guneyapsur-software/cinetrack",
        children: [new TextRun({ text: "github.com/guneyapsur-software/cinetrack", size: 24, color: "0563C1", underline: {} })]
      })
    ]
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Instructor: F. Kuzey Edes Huyal", size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Course: Internet Programming",    size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Submission Date: 30 April 2026",  size: 22 })] }),
  new Paragraph({ children: [new PageBreak()] })
);

// ============== Rubric mapping ==============
children.push(
  h1("Rubric coverage map"),
  para("The table below shows where each of the ten rubric criteria is addressed in this report. The complete report runs in the order of the rubric, and every criterion has a dedicated section."),
  rubricTable(),
  new Paragraph({ children: [new PageBreak()] })
);

// ============== §1 Aim & target users ==============
children.push(
  h1("1. Project aim and target users"),
  para("CineTrack is a personal movie-tracking website that I built from scratch as my course project. The goal is simple: give a movie lover one place to keep track of every film they have watched, every film they want to watch and every film they call a personal favourite. There are big commercial products that do the same thing — Letterboxd, IMDb watchlists, MyAnimeList for anime — but I wanted to design something small enough that a single student can build it in a couple of weeks while still feeling polished."),
  para("My target user is essentially someone like me. A student or a casual film fan who watches one or two movies a week, who scrolls through streaming apps and immediately forgets what they meant to watch, and who would like a clean dark-themed interface they can open on a laptop or a phone. Because the whole project runs in the browser with no server, there is also a secondary audience: anyone who wants a privacy-friendly tracker where their data never leaves their own machine."),
  para("Concretely, when a visitor lands on CineTrack they can:"),
  bullet("Browse a curated catalogue of twelve seed films and add their own."),
  bullet("Search by title or director, filter by genre or library status, sort by rating, year or alphabetical title."),
  bullet("Open a film, mark it as watched, add it to a watchlist or favourite it."),
  bullet("Give every film a personal one-to-five-star rating."),
  bullet("See their viewing taste on a profile page (films watched, hours watched, average rating, most-watched genres)."),
  bullet("Sign up for a free account so their library stays separate from anyone else who uses the same browser.")
);

// ============== §2 HTML ==============
children.push(
  h1("2. HTML structure"),
  para("The site is split across nine HTML files. Each one is a self-contained HTML5 document with a single <main> region and shared <header>/<footer> placeholders that get filled in by JavaScript at runtime. I chose this approach instead of an SPA because the assignment is about the fundamentals of HTML, CSS and JavaScript, and I wanted real, separate pages that the browser can load directly from disk if you double-click them."),
  para("Every page follows the same skeleton, which makes the codebase easy to read:"),
  code(
`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>... — CineTrack</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header id="site-header"></header>
    <main>
      <div class="container"> ... page content ... </div>
    </main>
    <footer id="site-footer"></footer>
    <script src="js/data.js"></script>
    <script src="js/app.js"></script>
    <script src="js/<page>.js"></script>
  </body>
</html>`
  ),
  para("I used semantic HTML5 elements wherever it helped a screen reader or a search engine: <header>, <nav>, <main>, <section>, <article> in the about page, <form> with proper <label for=…> pairs, and a heading hierarchy that always starts at <h1>. Inputs use the right types — type=\"email\", type=\"password\", type=\"number\", type=\"search\" — so mobile keyboards switch automatically. The viewport meta tag scales the layout on phones."),
  para("Form validation comes for free from the markup before any JavaScript runs. For example, the registration form requires an email, a name and a password of at least four characters, which I declare in HTML and reinforce in JavaScript:"),
  code(
`<input class="input" id="email" type="email" required autocomplete="email" />
<input class="input" id="password" type="password" required minlength="4" />`
  ),
  para("The <head> of every page also includes a short <meta name=\"description\"> on pages that benefit from it, which is good practice even though my site is not actually published.")
);

// ============== §3 CSS ==============
children.push(
  h1("3. CSS styling and design choices"),
  para("All styling lives in a single stylesheet — css/style.css — which I treat as a tiny design system. I deliberately avoided Bootstrap or Tailwind because the rubric asks me to demonstrate my own CSS skills, and I think hand-written CSS shows more learning. Instead I organised the file into sections (variables, layout, header, buttons, hero, cards, forms, profile, footer, responsive) and used CSS custom properties (variables) at the top so colours can be changed in one place:"),
  code(
`:root {
  --bg: #0b0d12;
  --bg-elev: #131722;
  --border: #232a3d;
  --text: #e8ecf4;
  --accent: #e50914;     /* the CineTrack red */
  --gold: #f5b50a;
  --radius: 12px;
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}`
  ),
  para("The design language is a dark cinema theme: an almost-black background, white text, the famous Netflix-style red as the accent for primary actions and a warm gold for ratings. I picked dark mode because every screenshot I had ever taken of a film tracker looked better dark than light, and it is easier on the eyes when you are scrolling through movies in the evening."),
  para("Layout is built with CSS Grid and Flexbox. The film catalogue uses an auto-fill grid that resizes itself depending on viewport width:"),
  code(
`.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 22px;
}`
  ),
  para("Without writing a single media query that is already responsive — the cards drop from five columns on a desktop to two on a tablet to one on a phone. I do, however, have media queries at 880 px and 640 px to switch the navigation into a hamburger menu, collapse the four-column toolbar into one column, and stack the profile header vertically."),
  para("Reusable components are small CSS classes such as .btn (with .btn-primary, .btn-ghost, .btn-outline, .btn-danger modifiers), .card, .field, .input, .toast and .stat-card. This means a button anywhere in the project looks identical to a button anywhere else. For nicer visual depth I used a few subtle effects: smooth hover transitions on cards (translateY plus an accent-coloured border), a backdrop-blur sticky header, gradient hero backgrounds built from radial-gradient layers and a small CSS keyframe animation for toast notifications.")
);

// ============== §4 JS ==============
children.push(
  h1("4. JavaScript usage and dynamic features"),
  para("JavaScript is what turns the static HTML into a real application. I split my code into eight files, each responsible for one page or one concern: data.js (storage layer), app.js (header, footer, toasts, shared helpers), auth.js (login/register), movies.js, detail.js, favorites.js, add.js and profile.js. Every page-specific file is wrapped in an IIFE so it cannot leak variables to the global scope, and the only globals I expose on purpose are window.CT (data API) and window.UI (small UI helpers)."),
  h2("Header injection"),
  para("Instead of repeating the navigation HTML in nine different files, I render it from JavaScript in app.js. This was my first taste of how a real component-based framework would feel:"),
  code(
`function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  const user = window.CT.getCurrentUser();
  host.innerHTML = \`<div class="container">
      <a href="index.html" class="logo">…</a>
      <nav class="main-nav"> … \${navLinks} … </nav>
      <div class="header-actions">\${userActions}</div>
    </div>\`;
}`
  ),
  para("The active link is highlighted by reading location.pathname and comparing the basename to each link target. When the user is signed in, the right-hand corner shows their avatar and name; when they are not, it shows a Sign in / Register pair. This is exactly what a single-page app router would do, but written in plain JS."),
  h2("Search, filter and sort"),
  para("On movies.html the toolbar exposes four controls: a text search, a genre dropdown, a status dropdown and a sort dropdown. They all bind to the same render() function:"),
  code(
`[searchEl, genreEl, statusEl, sortEl].forEach((el) =>
  el.addEventListener("input", render)
);`
  ),
  para("render() reads the controls, filters the catalogue with a single .filter(), sorts the result with localeCompare for titles or numeric subtraction for rating/year, and writes the result back into the grid. There is also a tiny URL-parameter feature: if you visit movies.html?genre=Drama the dropdown is preselected, which is useful for linking from external pages."),
  h2("Star rating component"),
  para("A user can rate a film from one to five stars. The detail page renders five span elements, each with a data-value attribute, and a single click handler decides whether to set or clear the rating. Clicking the same star twice clears the rating, which I copied from how Letterboxd behaves:"),
  code(
`star.addEventListener("click", () => {
  const value = Number(star.dataset.value);
  const entry = window.CT.getMovieEntry(user.id, movie.id);
  const newRating = entry?.rating === value ? 0 : value;
  window.CT.setMovieEntry(user.id, movie.id, { rating: newRating });
  render();
});`
  ),
  h2("Toasts"),
  para("Every successful action — sign in, mark watched, favourite, add a movie — triggers a small toast notification in the bottom-right corner. I wrote my own helper instead of using a library:"),
  code(
`function toast(message, type = "info", timeout = 2500) {
  const host = ensureToastHost();
  const el = document.createElement("div");
  el.className = \`toast \${type}\`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.remove(), timeout + 220);
}`
  ),
  para("Other dynamic features that JavaScript powers: form validation with custom error messages, route guards that bounce unauthenticated visitors off the Add Movie and Profile pages, the Escape key inside any modal, the random poster gradient picker on the Add Movie page, and the genre bar chart on the profile page (which I drew with two divs and an inline width style — no chart library).")
);

// ============== §5 Data handling ==============
children.push(
  h1("5. Data handling with localStorage"),
  para("CineTrack does not have a backend server. Instead, I treat the browser's localStorage as a small client-side database. This is the part of the project I had to think about the hardest, because it forced me to design a sensible data model even though I was not writing SQL. Everything goes through a single file — js/data.js — which is the only place that reads or writes localStorage."),
  para("There are four storage keys:"),
  bullet("cinetrack:movies — the catalogue of films, shared across all users."),
  bullet("cinetrack:users — the list of registered accounts."),
  bullet("cinetrack:library — a per-user map of {status, favorite, rating} for each film."),
  bullet("cinetrack:session — the currently signed-in user."),
  para("On the first visit I bootstrap the catalogue with twelve seed films so a brand-new browser is not staring at an empty page. The seed list lives at the top of data.js as a normal JavaScript array of objects:"),
  code(
`const SEED_MOVIES = [
  { id: "m-inception", title: "Inception", year: 2010,
    genre: "Sci-Fi", director: "Christopher Nolan",
    runtime: 148, rating: 8.8, emoji: "🌀",
    color1: "#1f2a44", color2: "#0b0d12",
    description: "A skilled thief …" },
  …
];`
  ),
  para("I store the poster as a colour gradient plus a single emoji rather than uploading PNG files. This was a conscious shortcut: it keeps the repo tiny, avoids broken external image URLs and still produces colourful cards that look like a real cinema product."),
  para("Reading and writing is wrapped in two tiny helpers so the rest of the code never has to think about JSON:"),
  code(
`function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}`
  ),
  para("The per-user library is a two-level map: lib[userId][movieId] = entry. I picked this shape because it makes deleting a user trivial (just remove their key) and it stops me from having to scan a flat array every time I want to know whether the current user has watched a particular film. setMovieEntry merges a patch into the existing entry, so calling it with { favorite: true } only updates the favorite flag without overwriting the rating."),
  para("I am aware that storing passwords in plain text is not safe — I called this out in a comment in the source — but for a course project that only runs locally I judged that hashing was outside the scope. In a production version I would replace this layer with a real database (Supabase, Firebase or a small Express + SQLite backend) and call its REST API instead.")
);

// ============== §6 Main pages tour ==============
children.push(h1("6. Main pages tour"));
children.push(h2("Home — index.html"));
children.push(para("The home page sets the tone: a hero banner with a call to action, then a Top rated row and a Recently added row. Both rows are populated dynamically from the catalogue at page load."));
children.push(image("10_home_loggedin.png", 540, 340, "Home page"));
children.push(caption("Figure 1 — Home page, signed in as Güney Apsur. The hero CTA links straight to the catalogue and the cards already show my watched/favourited badges."));

children.push(h2("Movies catalogue — movies.html"));
children.push(para("The catalogue is the workhorse of the site. The toolbar at the top combines four controls: a free-text search box, a genre filter, a status filter and a sort selector. The grid below re-renders on every keystroke."));
children.push(image("11_movies_loggedin.png", 540, 340, "Movies page"));
children.push(caption("Figure 2 — Catalogue with twelve films. Watched, watchlist and favourite badges are coloured per status."));

children.push(h2("Movie detail — detail.html"));
children.push(para("Opening any card takes me to a dedicated detail page (detail.html?id=…). The poster sits on the left, the metadata and library actions sit on the right. The buttons toggle status: mark/un-mark watched, add/remove from watchlist, favourite/unfavourite. The five stars below let me give a personal rating that is independent of the critic score."));
children.push(image("12_detail_loggedin.png", 540, 340, "Detail page"));
children.push(caption("Figure 3 — Detail page for The Shawshank Redemption with Watched, Favorited and a five-star personal rating set."));

children.push(h2("Favorites & library — favorites.html"));
children.push(para("This page is split into three sections — Favorites, Watchlist, Watched — so I can scroll through everything I have classified at once. Each section has its own count and its own empty-state message."));
children.push(image("13_favorites_loggedin.png", 540, 340, "Favorites page"));
children.push(caption("Figure 4 — Favorites view showing four favourited films and the watchlist below it."));

children.push(h2("Profile & stats — profile.html"));
children.push(para("The profile page summarises my activity: number of films watched, queued and favourited, total hours watched and average rating, plus a horizontal bar chart of my most-watched genres. The bar chart is a few divs with inline width — no chart library needed."));
children.push(image("14_profile_loggedin.png", 540, 340, "Profile page"));
children.push(caption("Figure 5 — Profile dashboard with stats and a most-watched-genres bar chart."));

children.push(h2("Add a movie — add.html"));
children.push(para("Signed-in users can extend the catalogue by adding their own films. The form validates client-side, picks a random gradient for the poster and then redirects to the detail page of the new entry."));
children.push(image("05_add.png", 540, 340, "Add movie form"));
children.push(caption("Figure 6 — Add movie form with built-in genre choices and poster icon picker."));

children.push(h2("Login & register — login.html, register.html"));
children.push(para("The auth pages share the same compact card layout. Both reject obviously bad input client-side before they touch the data layer, and a successful submission triggers a toast and a soft redirect to the home page."));
children.push(image("03_login.png", 320, 230, "Login page"));
children.push(image("04_register.png", 320, 230, "Register page"));
children.push(caption("Figures 7 and 8 — Sign in and Create account screens."));

children.push(h2("About — about.html"));
children.push(para("A small static page that explains what CineTrack is, who built it and which technologies it uses. Useful for anyone landing on the project from GitHub without context."));
children.push(image("06_about.png", 540, 340, "About page"));
children.push(caption("Figure 9 — About page describing the project, the tech stack and the author."));

// ============== §7 Navigation & UX ==============
children.push(
  h1("7. Navigation and user experience"),
  para("Navigation in CineTrack is intentionally simple. The header is identical on every page, so the user always knows where they are and where they can go. The five top-level destinations are Home, Movies, Favorites, Add Movie and About. The active link is highlighted with a red bottom border."),
  para("On a phone the nav collapses into a hamburger menu that I built without any libraries — just a button toggling a CSS class:"),
  code(
`toggle.addEventListener("click", () => nav.classList.toggle("open"));`
  ),
  para("Two pages — Add Movie and Profile — require a signed-in user. Instead of just hiding them, I built a tiny route guard helper called requireLogin() that shows an error toast and redirects to the login page after a short delay:"),
  code(
`function requireLogin(redirect = "login.html") {
  const user = window.CT.getCurrentUser();
  if (!user) {
    toast("Please sign in to continue.", "error");
    setTimeout(() => (location.href = redirect), 600);
    return null;
  }
  return user;
}`
  ),
  para("Other UX details I am proud of: every interactive button has a hover state and a focus ring; toasts confirm every successful action and disappear after 2.5 seconds; empty states (\"No matches\", \"No favorites yet\") have their own icon and copy; the star rating clears when you tap the same star twice; and the form validation messages show in red just below the inputs instead of in a popup.")
);

// ============== §8 Challenges ==============
children.push(
  h1("8. Challenges I faced"),
  h2("Challenge 1 — Posters without uploading images"),
  para("My first idea was to fetch posters from a public movie database. I quickly realised that meant either using an API key (extra setup) or hot-linking images (fragile). I switched to gradient-plus-emoji posters which produce visually distinct cards without any external dependency. The trade-off is that they look stylised rather than photographic, but I think they fit the dark theme and they will never break."),
  h2("Challenge 2 — Per-user data inside a shared catalogue"),
  para("The catalogue is global but the watch status, rating and favourite flag must be per-user. My first version put status fields directly on the movie object, which obviously broke as soon as a second user signed in. I refactored to a separate cinetrack:library bucket keyed by user id, then by movie id. This took some thinking but every page now reads the same library object, and removing a user is a one-line operation."),
  h2("Challenge 3 — Avoiding repeated header HTML"),
  para("Copy-pasting the same nine-line header into nine HTML files would have been a maintenance nightmare. I solved this by leaving an empty <header id=\"site-header\"></header> placeholder and rendering the navigation from JavaScript on DOMContentLoaded. This was a small refactor but it made the project feel like a proper application instead of nine isolated pages."),
  h2("Challenge 4 — Tooling-free deployment"),
  para("Most modern tutorials assume you will use a bundler (Vite, Webpack, Parcel). I deliberately did not, because I wanted somebody on the marker's machine to be able to double-click index.html and have it work. The cost is that I cannot use ES modules cleanly, so I lean on globals (window.CT, window.UI). I think the trade is worth it for a course project."),
  h2("Challenge 5 — Resetting state for screenshots"),
  para("While preparing the report I wanted screenshots that showed both empty and populated states. Because every visitor starts with the same seed catalogue and an empty library, I had to script a small browser flow that registered an account and pre-populated some watched/favourited entries before the screenshot pass. I wrote a temporary _seed.html helper, captured the images, then deleted the helper before committing.")
);

// ============== §9 GitHub & how to run ==============
children.push(
  h1("9. GitHub and how to run the project"),
  para("Everything in this project — every HTML, CSS and JavaScript file — is on GitHub. The repository is public so the marker can clone it without any credentials."),
  new Paragraph({
    children: [
      new TextRun({ text: "GitHub username: ", bold: true }),
      new TextRun({ text: "guneyapsur-software" })
    ],
    spacing: { after: 60 }
  }),
  new Paragraph({
    children: [
      new TextRun({ text: "Repository: ", bold: true }),
      new ExternalHyperlink({
        link: "https://github.com/guneyapsur-software/cinetrack",
        children: [new TextRun({ text: "https://github.com/guneyapsur-software/cinetrack", color: "0563C1", underline: {} })]
      })
    ],
    spacing: { after: 120 }
  }),
  para("To run locally you only need a browser. Either double-click index.html, or, for cleaner URLs, serve the folder with any static server, for example:"),
  code(
`# from inside the project folder
python -m http.server 5500
# then open http://localhost:5500 in your browser`
  ),
  para("There is no build step, no npm install, no environment variable. The whole thing fits inside a 30 KB folder of source files plus screenshots.")
);

// ============== Conclusion ==============
children.push(
  h1("10. Conclusion"),
  para("Building CineTrack from scratch was the most useful exercise I have done this semester. Forcing myself to write every line of HTML, CSS and JavaScript by hand made me understand the difference between knowing a tool and being able to use it. By the end I had a clear mental model of how a small client-side application is wired together: HTML for structure, CSS for the look and feel, JavaScript for the behaviour, and a thin storage layer that pretends to be a database."),
  para("If I were to extend the project, the obvious next steps would be: (1) replace localStorage with a real backend such as Supabase so the library follows the user across devices; (2) hash the passwords and add a password reset flow; (3) plug into a real movie API (TMDB) so users can import films instead of typing them; (4) add social features like sharing a watchlist with a friend. But for the scope of this course I am happy with where the project landed.")
);

// ============== Signature page ==============
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 1600, after: 600 },
    children: [new TextRun({ text: "Declaration & Signature", bold: true, size: 36 })]
  }),
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 240 },
    children: [new TextRun({ text: "I, Güney Apsur (Student No. 210513249), declare that the CineTrack website described in this report is my own work, prepared for the Internet Programming course taught by F. Kuzey Edes Huyal in the Spring 2026 semester at Altınbaş University. The full source code is published on GitHub at the link above. The report has been submitted manually as required.", size: 22 })]
  }),
  new Paragraph({ spacing: { after: 600 }, children: [new TextRun({ text: " " })] }),
  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Student Name Surname:  Güney Apsur", size: 22 })] }),
  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Student Number:        210513249", size: 22 })] }),
  new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "GitHub Username:       guneyapsur-software", size: 22 })] }),
  new Paragraph({
    spacing: { after: 240 },
    children: [
      new TextRun({ text: "Public GitHub Repository: ", size: 22 }),
      new ExternalHyperlink({
        link: "https://github.com/guneyapsur-software/cinetrack",
        children: [new TextRun({ text: "https://github.com/guneyapsur-software/cinetrack", size: 22, color: "0563C1", underline: {} })]
      })
    ]
  }),
  new Paragraph({ spacing: { before: 800, after: 60 }, children: [new TextRun({ text: "Date: ____________________________", size: 22 })] }),
  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "Signature: _________________________", size: 22 })] })
);

// ============== Build doc ==============
const doc = new Document({
  creator: "Güney Apsur",
  title: "CineTrack — Internet Programming Project Report",
  description: "Project report for Internet Programming, Altınbaş University, Spring 2026.",
  styles: {
    default: { document: { run: { font: "Calibri", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: "B81D24", font: "Calibri" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: "333333", font: "Calibri" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 }
      }
    ]
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } }
          }
        ]
      }
    ]
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
        }
      },
      children
    }
  ]
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(path.join(__dirname, "CineTrack_Report.docx"), buf);
  console.log("Wrote CineTrack_Report.docx (" + buf.length + " bytes)");
});
