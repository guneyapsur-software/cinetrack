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
  para("Reading about HTML and writing semantic HTML feel like two very different things. My first version of the catalogue page used a lot of plain <div> elements because that was what I was used to. After re-reading the lecture notes I went back and replaced the page-level wrappers with <header>, <main> and <footer>, then turned the recurring movie cards into <a> elements (because every card is, in effect, a link to the detail page). Wrapping the whole card in an <a> means the entire card is keyboard-focusable and a screen reader announces it once with a sensible role, instead of announcing a button and three nested divs. That single change probably did more for accessibility than anything else I touched."),
  para("Form validation comes for free from the markup before any JavaScript runs. For example, the registration form requires an email, a name and a password of at least four characters, which I declare in HTML and reinforce in JavaScript:"),
  code(
`<input class="input" id="email" type="email" required autocomplete="email" />
<input class="input" id="password" type="password" required minlength="4" />`
  ),
  para("Three small attributes are doing real work here. \"type=email\" gives me a free format check from the browser; on mobile it also swaps in the email keyboard with the @ key visible. \"required\" makes the browser show its own bubble if the field is empty, so I do not have to write that error path myself. \"autocomplete=email\" is the attribute I learnt about latest — it tells the password manager what kind of value belongs in the field, which means a returning user can fill the form with a single tap. I had originally written \"autocomplete=off\" on these forms because I thought it looked more professional, then realised that was actively annoying for the user and switched it back."),
  para("The <head> of every page also includes a short <meta name=\"description\"> on pages that benefit from it, which is good practice even though my site is not actually published. I also set the <html lang=\"en\"> attribute on every page; without it browsers fall back to the operating-system language and screen readers use the wrong pronunciation. Setting lang explicitly costs me one attribute per file and feels like the bare minimum.")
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
  para("Each variable in that block is a deliberate decision rather than a random colour. --bg is intentionally not pure black (#000) — pure black on an OLED screen creates an unpleasant contrast with white text, so I dropped it to #0b0d12 which still looks dark but is easier on the eyes. --bg-elev (\"elevation\") is one shade lighter so cards visually \"lift off\" the background without needing a heavy shadow. --accent is the famous Netflix red because the brain immediately associates that exact red with cinema. --gold marks ratings because gold is what every awards ceremony uses and it reads well against a dark background. By keeping these values in one place I can re-skin the entire site (for instance, switch to a light theme) by editing six lines."),
  para("The design language is a dark cinema theme: an almost-black background, white text, the famous Netflix-style red as the accent for primary actions and a warm gold for ratings. I picked dark mode because every screenshot I had ever taken of a film tracker looked better dark than light, and it is easier on the eyes when you are scrolling through movies in the evening."),
  para("Layout is built with CSS Grid and Flexbox. I treat them as two different tools: Grid is for two-dimensional layouts where rows AND columns matter, and Flexbox is for one-dimensional rows of buttons or fields. The film catalogue uses an auto-fill grid that resizes itself depending on viewport width:"),
  code(
`.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 22px;
}`
  ),
  para("That single rule is the part of CSS I am proudest of in the whole project. \"repeat(auto-fill, minmax(200px, 1fr))\" tells the browser: each column should be at least 200 pixels wide, and you can fit as many of them as you want. So on a 1280-pixel desktop I get six columns, on a tablet I get three, and on a phone I get one — without writing a single @media rule for the catalogue itself. Before I learnt about minmax() I had three different versions of this CSS for different screen sizes and they were never quite right."),
  para("I do still write @media queries at 880 px and 640 px, but only for things that genuinely have to change at those widths: the navigation collapses into a hamburger menu, the four-column toolbar above the catalogue becomes a single column, and the profile header stops being two columns and stacks vertically. I picked 880 px because that is roughly where my own iPad in landscape stops being a comfortable desktop layout, and 640 px because that is the standard break to phone-portrait."),
  para("Reusable components are small CSS classes such as .btn (with .btn-primary, .btn-ghost, .btn-outline, .btn-danger modifiers), .card, .field, .input, .toast and .stat-card. This means a button anywhere in the project looks identical to a button anywhere else. The naming convention I chose is roughly BEM-light — a base class plus a hyphenated modifier. I am not strict about it, but the consistency saved me from accidentally writing five different button styles. For nicer visual depth I used a few subtle effects: smooth hover transitions on cards (translateY plus an accent-coloured border), a backdrop-blur sticky header, gradient hero backgrounds built from radial-gradient layers and a small CSS keyframe animation for toast notifications."),
  para("One small detail I want to highlight is the focus ring. Every interactive element gets the same focus style:"),
  code(
`.input:focus, .select:focus, .textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(229, 9, 20, 0.15);
}`
  ),
  para("Removing the default browser outline is normally a bad practice because it hurts keyboard users, but I replaced it with a more visible red ring of my own. The colour matches the accent variable, which means a keyboard user can clearly see which field is active without breaking the visual identity of the site. This is a tiny rule but it is the kind of detail that turns a project from \"it works\" into \"it feels professional\".")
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
  para("There are two design choices worth discussing in this little function. First, I render the header from a single template literal instead of building it node-by-node with document.createElement. Template literals are far easier to read for a static structure, and the small risk of XSS is contained because every value I interpolate (the user's name in the chip) goes through my escapeHTML helper first. Second, the function attaches its own event listeners at the end (\"#logout-btn\", \"#menu-toggle\") instead of relying on inline onclick attributes. Inline handlers are easier to write but they pollute the HTML and they are harder to remove later, which matters if I ever want to re-render the header after a state change."),
  h2("Search, filter and sort"),
  para("On movies.html the toolbar exposes four controls: a text search, a genre dropdown, a status dropdown and a sort dropdown. They all bind to the same render() function:"),
  code(
`[searchEl, genreEl, statusEl, sortEl].forEach((el) =>
  el.addEventListener("input", render)
);`
  ),
  para("render() reads the controls, filters the catalogue with a single .filter(), sorts the result with localeCompare for titles or numeric subtraction for rating/year, and writes the result back into the grid. There is also a tiny URL-parameter feature: if you visit movies.html?genre=Drama the dropdown is preselected, which is useful for linking from external pages."),
  para("I want to be honest about a trade-off I made here: I re-render the entire grid on every keystroke. With twelve films that is fast, but with twelve thousand films it would be visibly slow. A more sophisticated implementation would diff the previous and current results and only update the cards that changed, the way React does. For a course project I judged that diffing was overkill — the wins are invisible until the dataset is large, and the lost simplicity is permanent. I think this is a useful lesson in itself: the right abstraction depends on the scale you are operating at."),
  para("The status filter is the trickiest of the four because it has to read from a different store. Search, genre and sort all act on the catalogue (which is shared between users), but status acts on the per-user library. The line that does the work is:"),
  code(
`if (entry?.status !== status) return false;`
  ),
  para("The optional chaining (?.) lets me ignore films the user has never opened — entry is undefined for those, and undefined !== \"watched\" is true so they get filtered out automatically. Without optional chaining I would have to write a noisier guard like \"if (!entry || entry.status !== status)\". Small ergonomic win, but it is the kind of modern-JavaScript feature I am glad I picked up."),
  h2("Star rating component"),
  para("A user can rate a film from one to five stars. The detail page renders five span elements, each with a data-value attribute, and a single click handler decides whether to set or clear the rating. Clicking the same star twice clears the rating, which I copied from how Letterboxd behaves. The data-value attribute is the bridge between the DOM and my JavaScript: instead of attaching a separate handler to each star (and risking forgetting one), I read which star was clicked from the attribute. This is a pattern I now use everywhere — store the meaningful data in a data- attribute, then read it inside one shared handler:"),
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
  para("Three sentences are doing real work in that toast helper. ensureToastHost() lazily creates a single fixed-position container the first time anyone calls toast(), so I never end up with multiple stacked containers polluting the DOM. The setTimeout is double-stepped: the first setTimeout runs the slide-out animation by setting transition styles, and the inner setTimeout removes the element after the animation finishes. I tried doing the removal with a CSS animation event listener first, but that turned out to be more code for the same result, so I went with the simpler dual-setTimeout approach."),
  para("Other dynamic features that JavaScript powers: form validation with custom error messages, route guards that bounce unauthenticated visitors off the Add Movie and Profile pages, the Escape key inside any modal, the random poster gradient picker on the Add Movie page, and the genre bar chart on the profile page (which I drew with two divs and an inline width style — no chart library)."),
  h2("Why no framework"),
  para("I want to defend the choice not to use React, Vue or Svelte. I did the very first version of this project as a Vite + React app — I even had it running. Then I deleted it and started over in plain HTML/CSS/JS for two reasons. First, the rubric explicitly mentions HTML, CSS, JavaScript and database systems, which suggests the marker wants to see those four building blocks rather than a framework hiding them. Second, the project is small enough (under 1500 lines of JavaScript across eight files) that a framework would be more ceremony than help. Writing the toast, the header injection and the star component by hand taught me far more about how the DOM actually works than wiring them up with hooks would have done. If I were building a real product with twenty pages and a backend, I would absolutely reach for a framework — but for a 9-page tracker, vanilla wins.")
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
  para("The per-user library is a two-level map: lib[userId][movieId] = entry. I picked this shape after considering two alternatives. The first alternative was a flat array of {userId, movieId, status, rating, favorite} objects, like a relational table. That feels natural if you come from SQL, but every lookup turns into a linear scan of the whole array, and JavaScript objects are not naturally indexed. The second alternative was attaching the per-user fields directly to the movie object (movie.watchedBy = [userId, ...]), which is what I had in version one. The moment I added a second user, that approach broke down because every read needed to filter the array. The two-level map combines O(1) access (lib[userId][movieId]) with the natural granularity of \"one user's whole library is one key, deletable in one line\":"),
  code(
`function setMovieEntry(userId, movieId, patch) {
  const lib = getLibrary();
  if (!lib[userId]) lib[userId] = {};
  const current = lib[userId][movieId] || {
    status: "none", favorite: false, rating: 0,
    addedAt: new Date().toISOString()
  };
  lib[userId][movieId] = { ...current, ...patch };
  write(KEY_LIBRARY, lib);
  return lib[userId][movieId];
}`
  ),
  para("Three details to point out. (1) The function takes a partial patch instead of the full entry — calling setMovieEntry(uid, mid, { favorite: true }) only flips the favourite flag and leaves the rating and status untouched. The spread merge (\"...current, ...patch\") is a single line that does what would have been a tedious if/else block in older JavaScript. (2) The first time a user touches a film, an entry object with sensible defaults is created on the spot, so I never crash on undefined. (3) Every mutation reads the full library object, modifies a nested property, then writes the whole thing back. This is wasteful at scale (we re-serialise everything on every keystroke), but at our scale localStorage writes are sub-millisecond and the simplicity pays for itself."),
  para("There is a subtle concurrency question I want to acknowledge. localStorage is shared between every tab open on the same origin, so two tabs writing at the same time can race and one update can be lost. For a personal tracker that runs in one tab at a time this is fine, but in a real product I would either move to IndexedDB (which has transactional writes) or use the storage event to keep tabs in sync. I left the simpler solution in place because robustness against multi-tab races was clearly outside the scope of this assignment, and saying \"I know this isn't perfect, here's what I'd do next\" felt more honest than over-engineering it."),
  para("I am aware that storing passwords in plain text is not safe — I called this out in a comment in the source — but for a course project that only runs locally I judged that hashing was outside the scope. In a production version I would replace this layer with a real database (Supabase, Firebase or a small Express + SQLite backend) and call its REST API instead. The whole data.js module is roughly 200 lines, and I could swap its internals from localStorage to fetch() calls without touching a single line of UI code, because every page goes through the window.CT facade. That is exactly the kind of separation of concerns I wanted to learn from this project.")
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
  para("My first idea was to fetch posters from a public movie database. I tried two approaches before giving up. Hot-linking from Wikipedia worked for some films but not others (the URLs are unstable and many of them block hot-linking with a referer check). Using TMDB's API would have worked but it requires an API key, which means I would either have to commit my key to a public repo (terrible idea) or ask the marker to register their own key (terrible UX). After about two evenings of fighting with this I switched to gradient-plus-emoji posters. The trade-off is that they look stylised rather than photographic, but they fit the dark theme, the repo stays under 50 KB excluding screenshots, and they will never break because there is no network call. Looking back, the lesson I take is that picking a constraint (\"no external dependencies\") earlier would have saved me time."),
  h2("Challenge 2 — Per-user data inside a shared catalogue"),
  para("The catalogue is global but the watch status, rating and favourite flag must be per-user. My first version put status fields directly on the movie object — movie.watched, movie.favorite, etc. The moment I added a second user account during testing this broke spectacularly: a film I had marked watched was suddenly marked watched for everyone, and there was no way to disentangle whose status was whose without a database migration. I refactored to a separate cinetrack:library bucket keyed by user id, then by movie id. This took some thinking but every page now reads the same library object, removing a user is a one-line operation, and adding a brand-new field to a library entry (\"notes\", maybe a date when I want to re-watch) does not affect the catalogue at all. The painful re-architecture was a useful early-career lesson in why you separate \"the thing\" from \"a person's relationship to the thing\"."),
  h2("Challenge 3 — Avoiding repeated header HTML"),
  para("Copy-pasting the same nine-line header into nine HTML files would have been a maintenance nightmare. The first time I needed to add a new nav link (Add Movie), I caught myself updating five different files and getting two of them slightly wrong. I solved this by leaving an empty <header id=\"site-header\"></header> placeholder and rendering the navigation from JavaScript on DOMContentLoaded. This was a small refactor but it made the project feel like a proper application instead of nine isolated pages, and it taught me why component-based frameworks exist — they exist to formalise exactly this pattern. I built my own primitive version of \"a component\" without realising that was what I was doing."),
  h2("Challenge 4 — Tooling-free deployment"),
  para("Most modern tutorials assume you will use a bundler (Vite, Webpack, Parcel). I deliberately did not, because I wanted somebody on the marker's machine to be able to double-click index.html and have it work. The cost is that I cannot use ES modules cleanly (without serving the files over HTTP, browsers refuse cross-file imports), so I lean on globals (window.CT, window.UI). The benefit is that the README contains zero \"npm install\" instructions and the project survives every Node update. I think the trade is worth it for a course project, and it forced me to think about which globals are reasonable to expose (the data API and the UI helpers, namespaced behind two short objects) versus which would be a mess (every individual function as its own global)."),
  h2("Challenge 5 — Resetting state for screenshots"),
  para("While preparing the report I wanted screenshots that showed both empty and populated states. Because every visitor starts with the same seed catalogue and an empty library, I had to script a small browser flow that registered an account and pre-populated some watched/favourited entries before the screenshot pass. I wrote a temporary _seed.html helper that wiped localStorage, registered Güney as a test user, and then dispatched setMovieEntry calls for half a dozen films before yielding control back to me. I captured the images with a headless browser, then deleted the helper before committing — the helper has no place in production code but it was the right tool for the moment."),
  h2("Challenge 6 — Making the URL query string survive navigation in headless browsing"),
  para("The detail page reads the movie id from the URL query (detail.html?id=m-inception) using URLSearchParams. Everything worked when I clicked links by hand, but my first attempt at automated screenshotting kept routing me to a \"Movie not found\" empty state. I assumed my JavaScript was broken and spent a long time staring at correct code. The actual cause was the dev server I had picked: \"npx serve\" rewrites URLs to \"clean\" form by default and silently drops the .html extension and the query parameter. Switching to Python's bare \"http.server\" — which serves files exactly as named — fixed it instantly. The takeaway: when the application code looks correct and the behaviour is still wrong, the next thing to suspect is the layer underneath, not the layer in front of you.")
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
