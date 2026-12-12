const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const { rateLimit} = require("express-rate-limit");
const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const shareRoutes = require("./routes/share");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/chat/guest",
  rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    message: { error: "Romba requests, konjam neram wait pannunga" },
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/share", shareRoutes);

app.get("/", (req, res) => {
  res.send("Hello, server is running!");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});