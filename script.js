const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  // Create li
  const li = document.createElement("li");

  // Task text
  const span = document.createElement("span");
  span.textContent = input.value;

  // Edit Button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newTask = prompt("Edit task:", span.textContent);
    if (newTask && newTask.trim() !== "") {
      span.textContent = newTask;
    }
  };

  // Delete Button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => li.remove();

  // Append
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(delBtn);

  taskList.appendChild(li);
  input.value = ""; 
});
