const express = require("express");
const app = express();
const port = 3001;
app.get("/", (req, res) => {
  res.send("Welcome to My Server");
});
app.get("/name", (req, res) => {
  res.send("My name is Raja");
});
app.get("/department", (req, res) => {
  res.send("Computer Science Department");
});
app.get("/favorite-color", (req, res) => {
  res.send("Light Lavender");
});
app.listen(port, () => {
  console.log(`Server running at http://127.0.0.1:${port}`);
});
