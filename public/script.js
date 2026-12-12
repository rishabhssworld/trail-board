// 1. Selectors
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const loadSample = document.querySelector("#load-sample");
const loadMessage = document.querySelector("#load-message");

console.log("Trail Board loaded. Form found?", form !== null);

// 2. Add a task
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();
  const categoryId = Number(categorySelect.value);

  try {
    const response = await fetch("/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, categoryId }),
    });

    if (response.status === 400) {
      const result = await response.json();
      formMessage.textContent = result.error;
      return;
    }

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    taskInput.value = "";
    formMessage.textContent = "";
    await loadTasks();
  } catch (error) {
    formMessage.textContent = "Could not add task: " + error.message;
  }
});

function updateTaskCount() {
  const all = document.querySelectorAll("#task-list li");
  const finished = document.querySelectorAll("#task-list li.done");

  taskCount.textContent = finished.length + " of " + all.length + " done";
}

const filterInput = document.querySelector("#filter-input");

function filterTasks(searchText) {
  const search = searchText.toLowerCase();

  for (const item of document.querySelectorAll("#task-list li")) {
    const matches = item.textContent.toLowerCase().includes(search);
    item.hidden = !matches;
  }
}

filterInput.addEventListener("input", function () {
  filterTasks(filterInput.value);
});

function addTaskToPage(title, categoryName, completed) {
  const li = document.createElement("li");
  li.classList.add("card");
  li.textContent = title + " (" + categoryName + ")";

  if (completed === true) {
    li.classList.add("done");
  }

  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.classList.add("btn");

  doneButton.addEventListener("click", function () {
    li.classList.toggle("done");
    updateTaskCount();
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("btn", "btn-danger");

  deleteButton.addEventListener("click", function () {
    li.remove();
    updateTaskCount();
  });

  li.appendChild(doneButton);
  li.appendChild(deleteButton);

  taskList.appendChild(li);
  filterTasks(filterInput.value);
  updateTaskCount();
}

async function loadSampleTasks() {
  loadSample.disabled = true;
  loadMessage.textContent = "Loading...";
  let added = 0;

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5",
    );

    if (!response.ok) {
      throw new Error("Sample server answered " + response.status);
    }

    const todos = await response.json();

    for (const todo of todos) {
      const result = await fetch("/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: todo.title, categoryId: 1 }),
      });

      if (!result.ok) {
        throw new Error("Trail Board server answered " + result.status);
      }

      added += 1;
    }

    loadMessage.textContent = added + " sample tasks loaded.";
  } catch (error) {
    loadMessage.textContent =
      "Stopped after adding " + added + " sample tasks. " + error.message;
  } finally {
    await loadTasks();
    loadSample.disabled = false;
  }
}

loadSample.addEventListener("click", loadSampleTasks);

async function sendTask() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "Replace damaged distance marker near the creek",
        completed: false,
      }),
    });

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const created = await response.json();
    console.log(response.status, created);
  } catch (error) {
    console.log("Could not send task:", error.message);
  }
}

async function loadTasks() {
  try {
    const response = await fetch("/tasks");

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const tasks = await response.json();
    drawTasks(tasks);
  } catch (error) {
    formMessage.textContent = "Could not load tasks: " + error.message;
  }
}

let categories = [];

function drawTasks(tasks) {
  taskList.textContent = "";

  for (const task of tasks) {
    const category = categories.find(function (item) {
      return item.id === task.categoryId;
    });

    const li = document.createElement("li");
    li.classList.add("card");

    const categoryName = category ? category.name : "Unknown category";
    li.textContent = task.title + " (" + categoryName + ")";

    if (task.completed === true) {
      li.classList.add("done");
    }

    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.textContent = task.completed ? "Undo" : "Done";
    doneButton.classList.add("btn");
    doneButton.addEventListener("click", function () {
      changeTask(task.id, "PATCH");
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("btn", "btn-danger");
    deleteButton.addEventListener("click", function () {
      changeTask(task.id, "DELETE");
    });

    li.appendChild(doneButton);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  }

  filterTasks(filterInput.value);
  updateTaskCount();
}

async function initializeBoard() {
  try {
    const response = await fetch("/categories");

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    categories = await response.json();
    await loadTasks();
  } catch (error) {
    formMessage.textContent = "Could not load categories: " + error.message;
  }
}

initializeBoard();

async function changeTask(id, method) {
  formMessage.textContent = "";

  try {
    const response = await fetch("/tasks/" + id, { method });

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    await loadTasks();
  } catch (error) {
    formMessage.textContent = "Could not update the task: " + error.message;
  }
}
