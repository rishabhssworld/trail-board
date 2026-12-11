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

  taskList.appendChild(li);

  taskInput.value = "";
  formMessage.textContent = "";

  taskCount.textContent = "0 of " + taskList.children.length + " done";
});
