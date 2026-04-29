/* ===== Login + Register page logic ===== */
(function () {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const err = document.getElementById("err");

  function showError(message) {
    err.textContent = message;
  }

  function emailValid(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      err.textContent = "";

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      if (!emailValid(email)) return showError("Please enter a valid email address.");
      if (!password) return showError("Please enter your password.");

      try {
        const user = window.CT.loginUser(email, password);
        window.UI.toast(`Welcome back, ${user.name.split(" ")[0]}!`, "success");
        setTimeout(() => (location.href = "index.html"), 500);
      } catch (e) {
        showError(e.message);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      err.textContent = "";

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      if (name.length < 2) return showError("Please enter your full name.");
      if (!emailValid(email)) return showError("Please enter a valid email address.");
      if (password.length < 4) return showError("Password must be at least 4 characters.");

      try {
        window.CT.registerUser({ name, email, password });
        window.CT.loginUser(email, password);
        window.UI.toast("Account created. Welcome aboard!", "success");
        setTimeout(() => (location.href = "index.html"), 500);
      } catch (e) {
        showError(e.message);
      }
    });
  }
})();
