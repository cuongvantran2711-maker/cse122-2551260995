const STORAGE_KEY = "cse122_ex16_todos_v1";
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const remainingCount = document.querySelector("#remaining-count");
const clearCompletedButton = document.querySelector("#clear-completed");
const formMessage = document.querySelector("#form-message");
const filterButtons = document.querySelectorAll("[data-filter]");

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved)
      ? saved.filter((todo) =>
          todo &&
          typeof todo.id === "string" &&
          typeof todo.text === "string" &&
          typeof todo.completed === "boolean"
        )
      : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    formMessage.textContent = "";
  } catch {
    formMessage.textContent = "Không thể lưu dữ liệu trên trình duyệt này.";
  }
}

function createId() {
  return window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getVisibleTodos() {
  if (currentFilter === "active") return todos.filter((todo) => !todo.completed);
  if (currentFilter === "completed") return todos.filter((todo) => todo.completed);
  return todos;
}

function render() {
  list.replaceChildren();

  getVisibleTodos().forEach((todo) => {
    const item = document.createElement("li");
    item.className = todo.completed ? "todo-item is-completed" : "todo-item";
    item.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.className = "todo-item__check";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Đánh dấu ${todo.text} đã hoàn thành`);
    checkbox.dataset.action = "toggle";

    const text = document.createElement("span");
    text.className = "todo-item__text";
    text.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "todo-item__delete";
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Xóa công việc ${todo.text}`);
    deleteButton.dataset.action = "delete";

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  const remaining = todos.filter((todo) => !todo.completed).length;
  const completed = todos.some((todo) => todo.completed);
  remainingCount.textContent = String(remaining);
  clearCompletedButton.disabled = !completed;
  emptyState.hidden = getVisibleTodos().length > 0;
  filterButtons.forEach((button) => {
    const active = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    formMessage.textContent = "Vui lòng nhập nội dung công việc.";
    input.focus();
    return;
  }

  todos.unshift({ id: createId(), text, completed: false });
  input.value = "";
  currentFilter = "all";
  saveTodos();
  render();
  input.focus();
});

list.addEventListener("change", (event) => {
  const checkbox = event.target.closest('[data-action="toggle"]');
  if (!checkbox) return;

  const item = checkbox.closest("[data-id]");
  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) return;

  todo.completed = checkbox.checked;
  saveTodos();
  render();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="delete"]');
  if (!button) return;

  const item = button.closest("[data-id]");
  todos = todos.filter((todo) => todo.id !== item.dataset.id);
  saveTodos();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

render();
