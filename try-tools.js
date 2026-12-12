const { makeTask, countDone, countByCategory } = require("./lib/trailTools");

const tasks = [
  makeTask(1, "Replace damaged distance marker near the creek", 3),
  makeTask(2, "Inspect wooden bridge", 4),
  makeTask(3, "Repaint direction signs", 3),
];

tasks[1].completed = true;

console.log("Tasks:", tasks);
console.log("Completed tasks:", countDone(tasks));
console.log("Signage tasks:", countByCategory(tasks, 3));
