const fs = require("fs");

const tasks = [
  {
    id: 1,
    title: "Replace damaged distance marker near the creek",
    completed: false,
  },
  {
    id: 2,
    title: "Inspect wooden bridge",
    completed: true,
  },
];

fs.writeFileSync("tasks-backup.json", JSON.stringify(tasks, null, 2));

const data = fs.readFileSync("tasks-backup.json", "utf8");
const savedTasks = JSON.parse(data);

console.log("Total tasks: " + savedTasks.length);
console.log("First task: " + savedTasks[0].title);
