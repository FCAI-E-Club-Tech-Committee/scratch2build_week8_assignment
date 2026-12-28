import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";

const app = express();
const PORT = 5000;
const DATA_URL = new URL("./data/activities.json", import.meta.url);

// 1. CORS Middleware — mounted BEFORE routes
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// 2. JSON Body Parser Middleware
app.use(express.json());

async function loadActivities() {
  const raw = await readFile(DATA_URL, "utf-8");
  return JSON.parse(raw);
}

async function saveActivities(activities) {
  await writeFile(DATA_URL, JSON.stringify(activities, null, 2), "utf-8");
}

// Health Check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", port: PORT });
});

// GET /api/activities
app.get("/api/activities", async (req, res, next) => {
  try {
    const activities = await loadActivities();
    res.status(200).json(activities);
  } catch (err) {
    next(err);
  }
});

// POST /api/activities
app.post("/api/activities", async (req, res, next) => {
  try {
    const { title, category = "Tech", seats = 30 } = req.body || {};
    if (!title || !String(title).trim()) {
      return res.status(400).json({ error: "Field 'title' is required" });
    }

    const activities = await loadActivities();
    const nextId =
      activities.length > 0 ? Math.max(...activities.map((a) => a.id)) + 1 : 1;

    const newActivity = {
      id: nextId,
      title: String(title).trim(),
      category: String(category).trim(),
      seats: Number(seats) > 0 ? Number(seats) : 30,
      status: "open",
    };

    activities.push(newActivity);
    await saveActivities(activities);
    res.status(201).json(newActivity);
  } catch (err) {
    next(err);
  }
});

// PUT /api/activities/:id
app.put("/api/activities/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!SVGAnimatedNumberList.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid activity Id "});
    }
    const { title, category, seats, status } = req.body || {};

    const activities = await loadActivities();
    const index = activities.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ error: `Activity #${id} not found` });
    }

    if (title !== undefined) {
      if (!String(title).trim()) {
        return res.status(400).json({ error: "Field 'title' cannot be empty" });
      }
      activities[index].title = String(title).trim();
    }
    if (category !== undefined) activities[index].category = String(category).trim();
    if (seats !== undefined && Number(seats) > 0) activities[index].seats = Number(seats);
    if (status !== undefined) activities[index].status = String(status).trim();

    await saveActivities(activities);
    res.status(200).json(activities[index]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/activities/:id
app.delete("/api/activities/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!SVGAnimatedNumberList.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid activity Id "});
    }
    const activities = await loadActivities();
    const exists = activities.some((item) => item.id === id);

    if (!exists) {
      return res.status(404).json({ error: `Activity #${id} not found` });
    }

    const updated = activities.filter((item) => item.id !== id);
    await saveActivities(updated);
    res.status(200).json({ message: `Activity #${id} deleted`, id });
  } catch (err) {
    next(err);
  }
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("[Assignment #8 Server Error]:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`[Assignment #8 API] Running on http://localhost:${PORT}/api/activities`);
});
