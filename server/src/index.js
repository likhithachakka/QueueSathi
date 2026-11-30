const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "16kb" }));

const hospitals = [
  { id: "h1", name: "District General Hospital (Demo)", city: "Nellore", departments: ["General Medicine", "Pediatrics", "Dermatology"] },
  { id: "h2", name: "Community Health Centre (Demo)", city: "Kavali", departments: ["General Medicine", "Women's Health"] }
];

let nextToken = 26;
const tokens = new Map();

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "QueueSathi demo API" });
});

app.get("/api/hospitals", (_req, res) => {
  res.json({ hospitals });
});

app.post("/api/tokens", (req, res) => {
  const body = req.body ?? {};
  if (typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "Token details must be sent as a JSON object." });
  }

  const { hospitalId = "h1", department = "General Medicine" } = body;
  if (typeof hospitalId !== "string" || typeof department !== "string") {
    return res.status(400).json({ error: "Hospital and department must be text values." });
  }

  const hospital = hospitals.find((item) => item.id === hospitalId);
  if (!hospital) return res.status(400).json({ error: "Please select a valid demo hospital." });
  if (!hospital.departments.includes(department)) {
    return res.status(400).json({ error: "That department is not available at this demo hospital." });
  }

  const tokenNumber = nextToken++;
  const token = {
    id: `QS-${tokenNumber}`,
    tokenNumber,
    hospital: hospital.name,
    department,
    peopleAhead: Math.max(0, (tokenNumber % 7)),
    estimatedWaitMinutes: Math.max(5, (tokenNumber % 7) * 8),
    status: "Waiting",
    createdAt: new Date().toISOString(),
    demo: true
  };
  tokens.set(token.id.toLowerCase(), token);
  res.status(201).json({ token });
});

function getToken(req, res) {
  const tokenId = String(req.params.tokenId);
  if (!/^QS-\d+$/i.test(tokenId)) {
    return res.status(404).json({ error: "Token not found. Please check the number or create a demo token." });
  }
  const token = tokens.get(tokenId.toLowerCase());
  if (!token) {
    return res.status(404).json({ error: "Token not found. Please check the number or create a demo token." });
  }
  res.json({ token });
}

app.get("/api/tokens/:tokenId/status", getToken);
app.get("/api/tokens/:tokenId", getToken);

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found." });
});

if (process.env.NODE_ENV === "production") {
  const clientDist = path.join(__dirname, "../../client/dist");
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

app.use((error, req, res, next) => {
  if (!req.path.startsWith("/api")) return next(error);

  const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
  const message = status === 413
    ? "Request body is too large."
    : status === 400
      ? "Invalid JSON request body."
      : "An unexpected API error occurred.";
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`QueueSathi server running on port ${PORT}`);
});
