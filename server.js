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

require('dotenv').config();
const express = require('express');
const app = express();

app.get("/", (req, res) => {
  res.send("PipePal server running");
});

app.get("/webhook", (req, res) => {
  res.send("WEBHOOK_OK");
});

const PORT = process.env.PORT || 3000;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_TOKEN;

app.listen(PORT, () => {
  console.log("PipePal backend running on port " + PORT);
});