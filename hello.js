const title = process.argv[2] || "Clear fallen birch";

console.log("New job: " + title);
console.log("Running on Node " + process.version);
console.log("Characters: " + title.length);
console.log("Allowed: " + (title.length <= 80));
