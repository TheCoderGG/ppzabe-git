const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("PipePal server running");
});

app.get("/webhook", (req, res) => {
  res.send("WEBHOOK_OK");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("PipePal backend running on port " + PORT);
});