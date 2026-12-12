// 1. Imports
const express = require("express");
const { makeTask } = require("./lib/trailTools");

// 2. App setup
const app = express();
const PORT = 3000;

// Middleware
app.use(function (req, res, next) {
  console.log(req.method + " " + req.url);
  next();
});

app.use(express.static("public"));
app.use(express.json());

const categories = [
  { id: 1, name: "Clearing" },
  { id: 2, name: "Repair" },
  { id: 3, name: "Signage" },
  { id: 4, name: "Safety" },
];

let tasks = [];
let nextId = 1;

// 3. Routes
app.get("/hello", function (req, res) {
  res.send("Trail Board server is awake.");
});

app.get("/about", function (req, res) {
  res.send("Northern Maple Leaf Trail - Built by Rishabh Bhutani");
});

app.get("/categories", function (req, res) {
  res.json(categories);
});

app.get("/tasks", function (req, res) {
  if (req.query.done === "true") {
    const finished = tasks.filter(function (task) {
      return task.completed === true;
    });

    return res.json(finished);
  }

  res.json(tasks);
});

app.post("/tasks", function (req, res) {
  const body = req.body || {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const categoryId = body.categoryId;

  if (title === "" || title.length > 80) {
    return res.status(400).json({
      error: "Task title must be between 1 and 80 characters.",
    });
  }

  const validCategory = categories.some(function (category) {
    return category.id === categoryId;
  });

  if (!validCategory) {
    return res.status(400).json({ error: "Invalid category ID." });
  }

  const task = makeTask(nextId, title, categoryId);
  nextId += 1;
  tasks.push(task);

  res.status(201).json(task);
});

app.patch("/tasks/:id", function (req, res) {
  const id = Number(req.params.id);
  const task = tasks.find(function (item) {
    return item.id === id;
  });

  if (!task) {
    return res.status(404).json({ error: "Task not found." });
  }

  const body = req.body || {};

  if (typeof body.completed === "boolean") {
    task.completed = body.completed;
  } else {
    task.completed = !task.completed;
  }

  res.json(task);
});

app.delete("/tasks/:id", function (req, res) {
  const id = Number(req.params.id);
  const before = tasks.length;

  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  if (tasks.length === before) {
    return res.status(404).json({ error: "Task not found." });
  }

  res.status(204).send();
});
// 4. Start
app.listen(PORT, function () {
  console.log("Trail Board listening on http://localhost:" + PORT);
});
