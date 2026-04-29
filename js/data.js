/* ===== CineTrack — Data Layer =====
 * Persists everything to localStorage. Acts as our lightweight
 * client-side database. The seed catalogue lives here too so a
 * brand-new visitor still sees a populated library on first load.
 */

const KEY_USERS = "cinetrack:users";
const KEY_SESSION = "cinetrack:session";
const KEY_MOVIES = "cinetrack:movies";
const KEY_LIBRARY = "cinetrack:library"; // per-user status / rating / favorites

const SEED_MOVIES = [
  {
    id: "m-inception",
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    runtime: 148,
    rating: 8.8,
    emoji: "🌀",
    color1: "#1f2a44", color2: "#0b0d12",
    description:
      "A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO."
  },
  {
    id: "m-darkknight",
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    director: "Christopher Nolan",
    runtime: 152,
    rating: 9.0,
    emoji: "🦇",
    color1: "#0f0f10", color2: "#2a1f1f",
    description:
      "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
  },
  {
    id: "m-interstellar",
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    runtime: 169,
    rating: 8.6,
    emoji: "🚀",
    color1: "#0b1230", color2: "#000",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable."
  },
  {
    id: "m-shawshank",
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    director: "Frank Darabont",
    runtime: 142,
    rating: 9.3,
    emoji: "⛓️",
    color1: "#2d2316", color2: "#0b0d12",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  },
  {
    id: "m-pulpfiction",
    title: "Pulp Fiction",
    year: 1994,
    genre: "Crime",
    director: "Quentin Tarantino",
    runtime: 154,
    rating: 8.9,
    emoji: "🎬",
    color1: "#3a1f1f", color2: "#150505",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  },
  {
    id: "m-godfather",
    title: "The Godfather",
    year: 1972,
    genre: "Crime",
    director: "Francis Ford Coppola",
    runtime: 175,
    rating: 9.2,
    emoji: "🎩",
    color1: "#1c0f0a", color2: "#000",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
  },
  {
    id: "m-matrix",
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    director: "The Wachowskis",
    runtime: 136,
    rating: 8.7,
    emoji: "💊",
    color1: "#031a0a", color2: "#000",
    description:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers."
  },
  {
    id: "m-fightclub",
    title: "Fight Club",
    year: 1999,
    genre: "Drama",
    director: "David Fincher",
    runtime: 139,
    rating: 8.8,
    emoji: "🥊",
    color1: "#2a1010", color2: "#0b0d12",
    description:
      "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more."
  },
  {
    id: "m-parasite",
    title: "Parasite",
    year: 2019,
    genre: "Thriller",
    director: "Bong Joon-ho",
    runtime: 132,
    rating: 8.5,
    emoji: "🪳",
    color1: "#1a261a", color2: "#0b0d12",
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan."
  },
  {
    id: "m-endgame",
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    director: "Anthony & Joe Russo",
    runtime: 181,
    rating: 8.4,
    emoji: "🛡️",
    color1: "#1a1430", color2: "#0b0d12",
    description:
      "After the devastating events of Infinity War, the universe is in ruins. The Avengers assemble once more to reverse Thanos' actions."
  },
  {
    id: "m-spirited",
    title: "Spirited Away",
    year: 2001,
    genre: "Animation",
    director: "Hayao Miyazaki",
    runtime: 125,
    rating: 8.6,
    emoji: "🐉",
    color1: "#102733", color2: "#000",
    description:
      "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits."
  },
  {
    id: "m-lalaland",
    title: "La La Land",
    year: 2016,
    genre: "Romance",
    director: "Damien Chazelle",
    runtime: 128,
    rating: 8.0,
    emoji: "🎷",
    color1: "#2b1640", color2: "#0b0d12",
    description:
      "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations."
  }
];

/* ===== Generic storage helpers ===== */
function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

/* ===== Bootstrap seed data on first run ===== */
function bootstrap() {
  if (!localStorage.getItem(KEY_MOVIES)) {
    write(KEY_MOVIES, SEED_MOVIES);
  }
  if (!localStorage.getItem(KEY_USERS)) {
    write(KEY_USERS, []);
  }
  if (!localStorage.getItem(KEY_LIBRARY)) {
    write(KEY_LIBRARY, {});
  }
}
bootstrap();

/* ===== Movies ===== */
function getMovies() {
  return read(KEY_MOVIES, []);
}

function getMovieById(id) {
  return getMovies().find((m) => m.id === id) || null;
}

function addMovie(movie) {
  const movies = getMovies();
  const newMovie = {
    id: uid("m"),
    title: movie.title.trim(),
    year: Number(movie.year),
    genre: movie.genre,
    director: (movie.director || "Unknown").trim(),
    runtime: Number(movie.runtime) || 0,
    rating: Number(movie.rating) || 0,
    description: (movie.description || "").trim(),
    emoji: movie.emoji || "🎞️",
    color1: movie.color1 || "#1f2a44",
    color2: movie.color2 || "#0b0d12",
    custom: true
  };
  movies.push(newMovie);
  write(KEY_MOVIES, movies);
  return newMovie;
}

function deleteMovie(id) {
  const movies = getMovies().filter((m) => m.id !== id);
  write(KEY_MOVIES, movies);
}

function getGenres() {
  const set = new Set(getMovies().map((m) => m.genre));
  return Array.from(set).sort();
}

/* ===== Per-user library (status / rating / favorite) ===== */
function getLibrary() {
  return read(KEY_LIBRARY, {});
}

function getUserLibrary(userId) {
  const lib = getLibrary();
  return lib[userId] || {};
}

function setMovieEntry(userId, movieId, patch) {
  if (!userId) return null;
  const lib = getLibrary();
  if (!lib[userId]) lib[userId] = {};
  const current = lib[userId][movieId] || {
    status: "none", // none | watchlist | watched
    favorite: false,
    rating: 0,
    addedAt: new Date().toISOString()
  };
  lib[userId][movieId] = { ...current, ...patch };
  write(KEY_LIBRARY, lib);
  return lib[userId][movieId];
}

function getMovieEntry(userId, movieId) {
  if (!userId) return null;
  return getUserLibrary(userId)[movieId] || null;
}

/* ===== Users / session ===== */
function getUsers() {
  return read(KEY_USERS, []);
}

function findUserByEmail(email) {
  return getUsers().find(
    (u) => u.email.toLowerCase() === String(email).toLowerCase()
  );
}

function registerUser({ name, email, password }) {
  if (findUserByEmail(email)) {
    throw new Error("An account with this email already exists.");
  }
  const user = {
    id: uid("u"),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password, // demo only — plain text storage; see report for discussion
    joinedAt: new Date().toISOString()
  };
  const users = getUsers();
  users.push(user);
  write(KEY_USERS, users);
  return user;
}

function loginUser(email, password) {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    throw new Error("Invalid email or password.");
  }
  write(KEY_SESSION, { userId: user.id, at: Date.now() });
  return user;
}

function logoutUser() {
  localStorage.removeItem(KEY_SESSION);
}

function getCurrentUser() {
  const session = read(KEY_SESSION, null);
  if (!session) return null;
  return getUsers().find((u) => u.id === session.userId) || null;
}

/* ===== Expose globally ===== */
window.CT = {
  // movies
  getMovies, getMovieById, addMovie, deleteMovie, getGenres,
  // library
  getUserLibrary, setMovieEntry, getMovieEntry,
  // users
  registerUser, loginUser, logoutUser, getCurrentUser,
  // util
  uid
};
