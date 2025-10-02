let todos = [];
let updateId = null;

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});

window.addEventListener("DOMContentLoaded", () => {
  renderTodos();
});

function addTodo() {
  const todoText = todoInput.value;

  if (todoText.trim() === "") {
    alert("Hech narsa kiritilmagan.");
    return;
  }
  if (updateId) {
    updated(updateId, todoText);
  } else {
    todos.push({
      id: Date.now(),
      text: todoText,
      isCompleted: false,
    });
  }
  renderTodos();
  todoInput.value = "";
}
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          isCompleted: !todo.isCompleted,
        }
      : todo
  );

  renderTodos();
}
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}
function editTodo(id) {
  updateId = id;

  addBtn.innerHTML = "ozgartirish";
  todoInput.value = todos.find((todo) => todo.id === id).text;
}

function updated(id, newText) {
  todos = todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          text: newText,
        }
      : todo
  );
  addBtn.innerHTML = "qoshish";
  updateId = null;
}

function renderTodos() {
  if (todos.length === 0) {
    todoList.innerHTML = "hech qanday malumot yoq";
    return;
  }
  todoList.innerHTML = todos
    .map(
      (todo) => `
  <div class="todo-item ${todo.isCompleted ? "completed" : ""}">
    <div class="todo-checkbox ${
      todo.isCompleted ? "checked" : ""
    }" onclick="toggleTodo(${todo.id})"></div>
    <div class="todo-text ${todo.isCompleted ? "completed" : ""}">
      ${todo.text}
    </div>
    <div class="todo-actions">
      <button class="action-btn edit-btn" onclick="editTodo(${
        todo.id
      })">Tahrir</button>
      <button class="action-btn delete-btn" onclick="deleteTodo(${
        todo.id
      })">O'chir</button>
    </div>
  </div>
`
    )
    .join("");
}
