function addTodo() {
  const input = document.getElementById("todo-input");
  const date = document.getElementById("todo-date");
  const todoList = document.getElementById("todo-list");

  if (input.value === "" || date.value === "") return;

  const li = document.createElement("li");
  li.classList.add("flex", "justify-between", "items-center", "p-2", "border", "rounded");

  li.innerHTML = `
    <span>${input.value} - ${date.value}</span>
    <div>
      <button onclick="completeTodo(this)" class="bg-green-500 text-white p-1 rounded">Done</button>
      <button onclick="deleteTodo(this)" class="bg-red-500 text-white p-1 rounded">Delete</button>
    </div>
  `;

  todoList.appendChild(li);

  input.value = "";
  date.value = "";
}

// =========================
// Delete single todo
// =========================
function deleteTodo(button) {
  const li = button.parentElement.parentElement;
  li.remove();
}

// =========================
// Delete all todos
// =========================
function deleteAllTodo() {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";
}

// =========================
// Complete todo
// =========================
function completeTodo(button) {
  const li = button.parentElement.parentElement;
  li.classList.toggle("completed");
  li.querySelector("span").classList.toggle("line-through"); // kasih coretan
}

// =========================
// Filter todos
// =========================
let filterMode = "all"; 

function filterTodo() {
  const todos = document.querySelectorAll("#todo-list li");
  const filterStatus = document.getElementById("filter-status");

  // toggle mode
  if (filterMode === "all") {
    filterMode = "completed";
  } else if (filterMode === "completed") {
    filterMode = "uncompleted";
  } else {
    filterMode = "all";
  }

  // filtering
  todos.forEach(todo => {
    if (filterMode === "all") {
      todo.style.display = "flex";
    } else if (filterMode === "completed") {
      todo.style.display = todo.classList.contains("completed") ? "flex" : "none";
    } else if (filterMode === "uncompleted") {
      todo.style.display = !todo.classList.contains("completed") ? "flex" : "none";
    }
  });

  if (filterMode === "all") {
    filterStatus.textContent = "📋 Showing: All todos";
  } else if (filterMode === "completed") {
    filterStatus.textContent = "✅ Showing: Completed todos";
  } else {
    filterStatus.textContent = "🕑 Showing: Uncompleted todos";
  }
}

// =========================
// Hubungkan tombol Filter
// =========================
document.querySelector("button.bg-green-500").addEventListener("click", filterTodo);