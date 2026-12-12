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
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    formMessage.textContent = "Please enter a task name.";
    return;
  }

  const category = categorySelect.options[categorySelect.selectedIndex].text;

  addTaskToPage(title, category, false);

  taskInput.value = "";
  formMessage.textContent = "";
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
  loadMessage.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5",
    );

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const todos = await response.json();

    for (const todo of todos) {
      addTaskToPage(todo.title, "Clearing", todo.completed);
    }

    loadMessage.textContent = "5 sample tasks loaded.";
  } catch (error) {
    loadMessage.textContent = "Could not load sample tasks. Please try again.";
    console.log(error.message);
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
