const API = "http://localhost:5000/api/todos";
const token = localStorage.getItem("token");

if (!token) {
  location.href = "login.html";
}

function logout() {
  localStorage.removeItem("token");
  location.href = "login.html";
}

function loadTodos() {
  fetch(API, {
    headers: { Authorization: token }
  })
    .then(res => res.json())
    .then(todos => {
      todoList.innerHTML = "";
      todos.forEach(t => {
        todoList.innerHTML += `
          <li>
            <input type="checkbox"
              ${t.completed ? "checked" : ""}
              onchange="toggleTodo('${t._id}')">
            <span style="text-decoration:${t.completed ? "line-through" : "none"}">
              ${t.title}
            </span>
            ${t.completed ? `<button onclick="deleteTodo('${t._id}')">Delete</button>` : ""}
          </li>
        `;
      });
    });
}

function addTodo() {
  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ title: todoInput.value })
  }).then(() => {
    todoInput.value = "";
    loadTodos();
  });
}

function toggleTodo(id) {
  fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { Authorization: token }
  }).then(loadTodos);
}

function deleteTodo(id) {
  fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  }).then(loadTodos);
}

loadTodos();
