async function signup() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  await fetch("http://localhost:5000/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  alert("Signup successful");
}

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  alert("Login successful");

  loadTasks();
}

async function addTask() {
  const title = document.getElementById("taskInput").value;

  await fetch("http://localhost:5000/tasks", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ title, completed: false })
  });

  loadTasks();
}

async function deleteTask(id) {
  await fetch(`http://localhost:5000/tasks/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

async function editTask(id) {
  const newTitle = prompt("Enter new task");

  await fetch(`http://localhost:5000/tasks/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ title: newTitle })
  });

  loadTasks();
}

async function loadTasks() {
  const res = await fetch("http://localhost:5000/tasks");
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(task => {
    list.innerHTML += `
      <li>
        ${task.title}
        <button onclick="editTask('${task._id}')">✏️</button>
        <button onclick="deleteTask('${task._id}')">❌</button>
      </li>
    `;
  });
}