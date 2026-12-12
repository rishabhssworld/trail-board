// 1. Imports
const express = require("express");

// 2. App setup
const app = express();
const PORT = 3000;

// 3. Routes
app.get("/hello", function (req, res) {
  res.send("Trail Board server is awake.");
});

app.get("/about", function (req, res) {
  res.send("Northern Maple Leaf Trail - Built by Rishabh Bhutani");
});

// 4. Start
app.listen(PORT, function () {
  console.log("Trail Board listening on http://localhost:" + PORT);
});
