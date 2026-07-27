import { saveToLocalStorage, loadFromLocalStorage } from "./storage.js";
import { createTodoElement } from "./ui.js";


//  SELECTORS
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.querySelector(".todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.querySelector(".modal");
const modalInput = document.querySelector(".modal-input");
const saveBtn = document.querySelector(".save-btn");
const cancelBtn = document.querySelector(".cancel-btn");

const themeBtn = document.getElementById("theme-toggle");

let currentTask = null;



//  ADD TASK
function addToList(textFromLoad = null, completed = false, skipSave = false) {
  const taskText = textFromLoad ? textFromLoad : input.value.trim();
  if (!taskText || typeof taskText !== "string") return;

  const li = createTodoElement(taskText, completed, {
    onToggle: handleToggle,
    onDelete: handleDelete,
    onEdit: handleEdit
  });

  todoList.appendChild(li);
  input.value = "";

  if (!skipSave) saveToLocalStorage();
}


//  HANDLERS
function handleToggle(li, checkbox) {
  li.classList.toggle("completed", checkbox.checked);
  filterTasks(getActiveFilter());
  saveToLocalStorage();
}

function handleDelete(li) {
  li.remove();
  saveToLocalStorage();
}

function handleEdit(li) {
  const span = li.querySelector("span");
  currentTask = span;

  modalInput.value = span.innerText;
  modal.classList.remove("hidden");
}

function handleSaveEdit() {
  if (modalInput.value.trim() !== "") {
    currentTask.innerText = modalInput.value;
  }

  modal.classList.add("hidden");
  saveToLocalStorage();
}

function closeModal() {
  modal.classList.add("hidden");
}



//  FILTERS
function setActiveFilter(btn) {
  filterButtons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  filterTasks(btn.innerText.toLowerCase());
}

function filterTasks(filter) {
  const tasks = document.querySelectorAll(".todo-item");

  tasks.forEach(task => {
    const isCompleted = task.querySelector("input").checked;

    if (filter === "all") {
      task.style.display = "flex";
    } else if (filter === "completed") {
      task.style.display = isCompleted ? "flex" : "none";
    } else if (filter === "uncompleted") {
      task.style.display = !isCompleted ? "flex" : "none";
    }
  });
}

function getActiveFilter() {
  return document
    .querySelector(".filter-btn.active")
    .innerText.toLowerCase();
}



// EVENTS
addBtn.addEventListener("click", addToList);

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => setActiveFilter(btn));
});

saveBtn.addEventListener("click", handleSaveEdit);
cancelBtn.addEventListener("click", closeModal);



//  THEME
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.innerText = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.innerText = "🌙";
    localStorage.setItem("theme", "light");
  }
});

function loadTheme() {
  const theme = localStorage.getItem("theme");

  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerText = "☀️";
  } else {
    themeBtn.innerText = "🌙";
  }
}



// time
loadFromLocalStorage(addToList);
loadTheme();

document.getElementById("today-date").textContent =
  new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });