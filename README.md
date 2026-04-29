# CineTrack

A personal movie-tracking website. Build a watchlist, mark films as watched,
rate the classics and bookmark your favourites — all stored privately in your
own browser.

Built as a course project for the **Internet Programming** class at
Altınbaş University, Software Engineering Department, Spring 2026.

## Features

- Curated catalogue of 12 seed films plus support for adding your own.
- Search by title or director, filter by genre / status, sort by rating, year or title.
- Personal library: watched, watchlist, favorites and a 1–5 star rating per film.
- Profile page with statistics: films watched, hours watched, average rating and a most-watched-genres bar chart.
- Account system (register / sign in / sign out) with per-user library data.
- Fully responsive design with a dark cinema theme.
- 100% client side — no backend, no build step. Open `index.html` and you're running.

## Tech stack

- HTML5
- CSS3 (custom design system, no framework)
- Vanilla JavaScript (no libraries, no bundler)
- `localStorage` as the persistence layer

## Project structure

```
cinetrack/
├── index.html         # Home page (hero + top-rated + recently added)
├── movies.html        # Catalogue with search, filter and sort
├── detail.html        # Single movie detail with star rating + library actions
├── favorites.html     # Favorites + watchlist + watched library views
├── add.html           # Form for adding a new movie to the catalogue
├── login.html         # Sign in
├── register.html      # Create account
├── profile.html       # Personal stats and genre breakdown
├── about.html         # About the project
├── css/
│   └── style.css      # Single design-system stylesheet
└── js/
    ├── data.js        # localStorage data layer + seed catalogue
    ├── app.js         # Header / footer / toast / shared UI helpers
    ├── auth.js        # Login + register form handling
    ├── movies.js      # Catalogue page logic
    ├── detail.js      # Detail page logic
    ├── favorites.js   # Favorites / watchlist / watched view
    ├── add.js         # New movie form
    └── profile.js     # Stats + genre chart
```

## Running locally

No tooling required. Just open `index.html` in any modern browser, or serve
the folder with a simple static server such as `python -m http.server`.

## Author

Güney Apsur — Software Engineering, Altınbaş University (Student No. 210513249).
GitHub: [@guneyapsur-software](https://github.com/guneyapsur-software)
