
export function saveToLocalStorage() {
  const tasks = [];

  document.querySelectorAll(".todo-item").forEach(li => {
    const text = li.querySelector("span").innerText;
    const completed = li.querySelector("input").checked;

    tasks.push({ text, completed });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function loadFromLocalStorage(addToList) {
  const data = JSON.parse(localStorage.getItem("tasks")) || [];
  document.querySelector(".todo-list").innerHTML = "";
  data.forEach(task => {
    addToList(task.text, task.completed, true);
  });
}