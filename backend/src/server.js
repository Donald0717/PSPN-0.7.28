const path = require("path");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");

const healthRouter = require("./routes/health");
const configRouter = require("./routes/config");
const roundsRouter = require("./routes/rounds");
const ufcRouter = require("./routes/ufc");
const layoutRouter = require("./routes/layout");
const dashboardRouter = require("./routes/dashboard");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "AI-CHAT backend is running",
    docs: [
      "/api/health",
      "/api/config",
      "/api/rounds",
      "/api/ufc/matches",
      "/api/layout/menu",
      "/api/dashboard/summary",
    ],
  });
});

app.use("/api/health", healthRouter);
app.use("/api/config", configRouter);
app.use("/api/rounds", roundsRouter);
app.use("/api/ufc", ufcRouter);
app.use("/api/layout", layoutRouter);
app.use("/api/dashboard", dashboardRouter);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, _req, res, _next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({
    ok: false,
    message: "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});