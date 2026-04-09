// server/app.js

const express = require("express");
const path = require("path");
const app = express();
const foodsDB = require("./foods");

// JSON middleware
app.use(express.json());

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, "../public")));

// GET /foods route
app.get("/foods", (req, res) => {
  console.log("GET /foods was called");

  const foods = foodsDB.getAll();

  console.log("Returning foods:", foods);
  res.status(200).json(foods);
});

// 404 handler for unmatched routes
app.use((req, res) => {
  console.log(`404 Not Found: ${req.method} ${req.url}`);
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;