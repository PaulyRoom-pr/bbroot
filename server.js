const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

// Serve the BBROOT website files from this folder.
app.use(express.static(__dirname));

// Send index.html for the homepage.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Simple health-check route.
app.get("/health", (req, res) => {
  res.status(200).send("BBROOT is online");
});

app.listen(PORT, HOST, () => {
  console.log(`BBROOT server running on ${HOST}:${PORT}`);
});
