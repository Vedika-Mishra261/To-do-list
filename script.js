// Tasks are stored in memory only, so they disappear when the page refreshes.
const tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// Add a new task after trimming any extra whitespace.
function addTask(text) {
  const taskText = text.trim();

  if (taskText === "") {
    return;
  }

  tasks.push(taskText);
  renderTasks();
}

// Remove the task at the given position in the array.
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Rebuild the list from the current state of the tasks array.
function renderTasks() {
  taskList.textContent = "";

  emptyMessage.classList.toggle("hidden", tasks.length > 0);

  tasks.forEach((task, index) => {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.index = index;

    listItem.append(taskText, deleteButton);
    taskList.append(listItem);
  });
}

// The form submit handles both the Add Task button and the Enter key.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

// One listener on the list handles clicks on all delete buttons.
taskList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-button");

  if (deleteButton) {
    deleteTask(Number(deleteButton.dataset.index));
  }
});

renderTasks();
