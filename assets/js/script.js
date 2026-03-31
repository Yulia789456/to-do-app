const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(text, completed) {
  const listItem = document.createElement("li");
  listItem.className = "task-item";

  const taskLeft = document.createElement("div");
  taskLeft.className = "task-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const taskSpan = document.createElement("span");
  taskSpan.className = "task-text";
  taskSpan.textContent = text;

  if (completed) {
    taskSpan.classList.add("completed");
  }

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      taskSpan.classList.add("completed");
    } else {
      taskSpan.classList.remove("completed");
    }

    const taskIndex = tasks.findIndex(function (task) {
      return task.text === text;
    });

    if (taskIndex !== -1) {
      tasks[taskIndex].completed = checkbox.checked;
      saveTasks();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    listItem.remove();

    tasks = tasks.filter(function (task) {
      return task.text !== text;
    });

    saveTasks();
  });

  taskLeft.appendChild(checkbox);
  taskLeft.appendChild(taskSpan);

  listItem.appendChild(taskLeft);
  listItem.appendChild(deleteBtn);

  taskList.appendChild(listItem);
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const task = {
    text: taskText,
    completed: false,
  };

  tasks.push(task);
  saveTasks();

  createTaskElement(task.text, task.completed);

  taskInput.value = "";
  taskInput.focus();
}

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);

    tasks.forEach(function (task) {
      createTaskElement(task.text, task.completed);
    });
  }
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

loadTasks();
