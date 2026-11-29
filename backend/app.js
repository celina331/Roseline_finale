const express = require("express");
const cors = require("cors");
const { generalLimiter } = require("./middleware/rateLimiter");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// CORS: React dev origins (Vite 5173, CRA 3000)
const origins = (process.env.CLIENT_ORIGIN || "http://localhost:5173,http://localhost:3000")
  .split(",")
  .map((s) => s.trim());
app.use(cors({ origin: origins }));
app.use(express.json());

app.get("/", (req, res) =>
  res.status(200).json({ message: "Welcome to Roseline API!", status: "Server is running" })
);

app.use("/api", generalLimiter);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
