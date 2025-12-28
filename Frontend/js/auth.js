const API = "http://localhost:5000/api";

function register() {
  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      if (data.message === "User registered successfully") {
        location.href = "login.html";
      }
    });
}

function login() {
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
    .then(res => res.json())
    .then(data => {
      if (!data.token) {
        alert(data.message);
        return;
      }
      localStorage.setItem("token", data.token);
      location.href = "dashboard.html";
    });
}
