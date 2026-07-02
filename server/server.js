require("dotenv").config();
const express = require("express");
const cors = require("cors");

const uploadRoute = require("./routes/upload");
const chatRoute = require("./routes/chat");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", uploadRoute);
app.use("/api", chatRoute);

app.get("/", (req, res) => {
  res.send("MINI RAG Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});