
export function createTodoElement(taskText, completed, handlers) {
  const li = document.createElement("li");
  li.classList.add("todo-item");

  li.innerHTML = `
    <div class="left">
      <input type="checkbox" ${completed ? "checked" : ""}/>
      <span>${taskText}</span>
    </div>
    <div class="right">
      <button class="edit"><i class="fas fa-edit"></i></button>
      <button class="delete"><i class="fas fa-trash"></i></button>
    </div>
  `;

  const checkbox = li.querySelector("input");
  const deleteBtn = li.querySelector(".delete");
  const editBtn = li.querySelector(".edit");

  if (completed) li.classList.add("completed");

  checkbox.addEventListener("change", () =>
    handlers.onToggle(li, checkbox)
  );

  deleteBtn.addEventListener("click", () =>
    handlers.onDelete(li)
  );

  editBtn.addEventListener("click", () =>
    handlers.onEdit(li)
  );

  return li;
}