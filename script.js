// 1. Selectors
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");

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

  const li = document.createElement("li");
  li.classList.add("card");
  li.textContent = title + " (" + category + ")";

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

  taskInput.value = "";
  formMessage.textContent = "";

  updateTaskCount();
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
