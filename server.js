const express = require("express");
const path = require("node:path");
const crypto = require("node:crypto");
const { jobs, locationCounts } = require("./server/data/jobs");

const app = express();
const port = Number(process.env.PORT) || 3000;
const allowedLocations = new Set([
  "all",
  "bengaluru",
  "chennai",
  "delhi",
  "hyderabad",
  "mumbai",
  "pune",
  "remote",
]);
const allowedCategories = new Set([
  "hospitality",
  "retail",
  "delivery",
  "creative",
  "care",
  "driving",
  "security",
]);

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

const previewUsers = new Map();
const previewSessions = new Map();

function passwordHash(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function authUser(request) {
  const authorization = request.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const session = previewSessions.get(token);
  if (!session) return null;
  return [...previewUsers.values()].find((user) => user.id === session.userId) || null;
}

app.get("/", (request, response) => {
  response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/styles.css", (request, response) => {
  response.sendFile(path.join(__dirname, "styles.css"));
});

app.get("/script.js", (request, response) => {
  response.sendFile(path.join(__dirname, "script.js"));
});

app.get("/static-data.js", (request, response) => {
  response.sendFile(path.join(__dirname, "static-data.js"));
});

app.get("/api/v1/health", (request, response) => {
  response.json({ status: "ok", service: "workzone-api" });
});

app.post("/api/v1/auth/signup", (request, response) => {
  const name = typeof request.body?.name === "string" ? request.body.name.trim() : "";
  const identity =
    typeof request.body?.identity === "string" ? request.body.identity.trim().toLocaleLowerCase() : "";
  const password =
    typeof request.body?.password === "string" ? request.body.password : "";

  if (name.length < 2 || name.length > 60) {
    return response.status(400).json({ error: "Enter your full name." });
  }
  if (identity.length < 3 || identity.length > 100) {
    return response.status(400).json({ error: "Enter a valid email or phone number." });
  }
  if (password.length < 6 || password.length > 72) {
    return response.status(400).json({ error: "Password must be at least 6 characters." });
  }
  if (previewUsers.has(identity)) {
    return response.status(409).json({ error: "An account with these details already exists." });
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    identity,
    passwordHash: passwordHash(password),
  };
  previewUsers.set(identity, user);
  const token = crypto.randomBytes(32).toString("hex");
  previewSessions.set(token, { userId: user.id });

  response.status(201).json({
    token,
    user: { id: user.id, name: user.name, identity: user.identity },
  });
});

app.post("/api/v1/auth/signin", (request, response) => {
  const identity =
    typeof request.body?.identity === "string" ? request.body.identity.trim().toLocaleLowerCase() : "";
  const password =
    typeof request.body?.password === "string" ? request.body.password : "";
  const user = previewUsers.get(identity);

  if (!user || user.passwordHash !== passwordHash(password)) {
    return response.status(401).json({ error: "The email or password is incorrect." });
  }

  const token = crypto.randomBytes(32).toString("hex");
  previewSessions.set(token, { userId: user.id });
  response.json({
    token,
    user: { id: user.id, name: user.name, identity: user.identity },
  });
});

app.post("/api/v1/auth/signout", (request, response) => {
  const authorization = request.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  previewSessions.delete(token);
  response.json({ ok: true });
});

app.get("/api/v1/auth/me", (request, response) => {
  const user = authUser(request);
  if (!user) return response.status(401).json({ error: "Please sign in again." });
  response.json({ user: { id: user.id, name: user.name, identity: user.identity } });
});

app.get("/api/v1/jobs/summary", (request, response) => {
  response.json({ data: locationCounts });
});

app.get("/api/v1/jobs", (request, response) => {
  const location = request.query.location || "all";
  const category = request.query.category;
  const query = request.query.q || "";
  const page = Number(request.query.page || 1);
  const limit = Number(request.query.limit || 50);

  if (typeof location !== "string" || !allowedLocations.has(location)) {
    return response.status(400).json({ error: "Choose a supported location." });
  }

  if (category && (typeof category !== "string" || !allowedCategories.has(category))) {
    return response.status(400).json({ error: "Choose a supported job category." });
  }

  if (typeof query !== "string" || query.length > 80) {
    return response.status(400).json({ error: "Search text must be 80 characters or fewer." });
  }

  if (!Number.isInteger(page) || page < 1 || page > 10000) {
    return response.status(400).json({ error: "Page must be a positive whole number." });
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return response.status(400).json({ error: "Limit must be between 1 and 100." });
  }

  const search = query.trim().toLocaleLowerCase();
  const filteredJobs = jobs.filter((job) => {
    const matchesLocation = location === "all" || job.location === location;
    const matchesCategory = !category || job.category === category;
    const matchesQuery =
      !search ||
      [job.title, job.company, job.area, job.schedule, job.category]
        .join(" ")
        .toLocaleLowerCase()
        .includes(search);

    return matchesLocation && matchesCategory && matchesQuery;
  });

  const start = (page - 1) * limit;
  const results = filteredJobs.slice(start, start + limit);

  response.json({
    data: results,
    count: results.length,
    total: filteredJobs.length,
    page,
    pages: Math.ceil(filteredJobs.length / limit),
  });
});

app.use("/api", (request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

app.use((request, response) => {
  response.status(404).send("Page not found.");
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`WorkZone is running at http://localhost:${port}`);
  });
}

module.exports = app;
