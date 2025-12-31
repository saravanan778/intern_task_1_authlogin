function register() {
  const username = document.getElementById("regUsername").value;
  const password = document.getElementById("regPassword").value;

  if (!username || !password) {
    alert("All fields required");
    return;
  }

  // Save user (demo purpose only)
  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("Registration successful");

  window.location.href = "index.html";
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.username !== username || user.password !== password) {
    alert("Invalid credentials");
    return;
  }

  // Fake token
  localStorage.setItem("token", "logged-in");
  window.location.href = "dashboard.html";
}
