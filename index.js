// 1. Imports
const express = require("express");
const db = require("./db");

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

app.get("/categories", async function (req, res) {
  try {
    const categories = await db.getCategories();
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load categories." });
  }
});

app.get("/tasks", async function (req, res) {
  try {
    const savedTasks = await db.getTasks();

    if (req.query.done === "true") {
      const finished = savedTasks.filter(function (task) {
        return task.completed === true;
      });

      return res.json(finished);
    }

    return res.json(savedTasks);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not load tasks." });
  }
});

app.post("/tasks", async function (req, res) {
  const body = req.body || {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const categoryId = body.categoryId;

  if (title === "" || title.length > 80) {
    return res.status(400).json({
      error: "Task title must be between 1 and 80 characters.",
    });
  }

  try {
    const categories = await db.getCategories();
    const validCategory = categories.some(function (category) {
      return category.id === categoryId;
    });

    if (!validCategory) {
      return res.status(400).json({ error: "Invalid category ID." });
    }

    const task = await db.addTask(title, categoryId);
    return res.status(201).json(task);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not add task." });
  }
});

app.patch("/tasks/:id", async function (req, res) {
  const id = Number(req.params.id);

  try {
    const task = await db.toggleTask(id);

    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.json(task);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not update task." });
  }
});

app.delete("/tasks/:id", async function (req, res) {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(404).json({ error: "Task not found." });
  }

  try {
    const removed = await db.removeTask(id);

    if (!removed) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not delete task." });
  }
});

// 4. Start
app.listen(PORT, function () {
  console.log("Trail Board listening on http://localhost:" + PORT);
});
