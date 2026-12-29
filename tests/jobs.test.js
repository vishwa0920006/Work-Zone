const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const app = require("../server");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("serves the frontend from the lowercase index file", async () => {
  const response = await fetch(`${baseUrl}/`);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /WorkZone/);
});

test("paginates the in-memory sample opportunities", async () => {
  const [summaryResponse, response] = await Promise.all([
    fetch(`${baseUrl}/api/v1/jobs/summary`),
    fetch(`${baseUrl}/api/v1/jobs`),
  ]);
  const [summary, payload] = await Promise.all([
    summaryResponse.json(),
    response.json(),
  ]);
  const cityCounts = Object.entries(summary.data)
    .filter(([location]) => location !== "all")
    .map(([, count]) => count);

  assert.equal(response.status, 200);
  assert.equal(payload.count, 50);
  assert.equal(payload.total, summary.data.all);
  assert.ok(cityCounts.every((count) => count >= 50));
  assert.equal(new Set(cityCounts).size, cityCounts.length);
  assert.equal(summary.data.all, cityCounts.reduce((sum, count) => sum + count, 0));
  assert.equal(payload.data.length, 50);
  assert.equal(payload.pages, Math.ceil(summary.data.all / 50));
});

test("returns every 50+ opportunity and matching totals for each location", async () => {
  const summaryResponse = await fetch(`${baseUrl}/api/v1/jobs/summary`);
  const summary = await summaryResponse.json();

  for (const location of [
    "bengaluru",
    "chennai",
    "delhi",
    "hyderabad",
    "mumbai",
    "pune",
    "remote",
  ]) {
    const response = await fetch(
      `${baseUrl}/api/v1/jobs?location=${location}&limit=100`,
    );
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.ok(payload.total >= 50);
    assert.equal(payload.total, summary.data[location]);
    assert.equal(payload.count, payload.total);
    assert.ok(payload.data.every((job) => job.location === location));
  }
});

test("paginates city results six shifts at a time", async () => {
  const [firstResponse, secondResponse] = await Promise.all([
    fetch(`${baseUrl}/api/v1/jobs?location=chennai&limit=6&page=1`),
    fetch(`${baseUrl}/api/v1/jobs?location=chennai&limit=6&page=2`),
  ]);
  const [firstPage, secondPage] = await Promise.all([
    firstResponse.json(),
    secondResponse.json(),
  ]);
  const firstPageIds = new Set(firstPage.data.map((job) => job.id));

  assert.equal(firstPage.count, 6);
  assert.ok(firstPage.total >= 50);
  assert.equal(firstPage.pages, Math.ceil(firstPage.total / 6));
  assert.equal(secondPage.count, 6);
  assert.ok(secondPage.data.every((job) => !firstPageIds.has(job.id)));
});

test("loads the next page without repeating previous listings", async () => {
  const [firstPageResponse, secondPageResponse] = await Promise.all([
    fetch(`${baseUrl}/api/v1/jobs?page=1`),
    fetch(`${baseUrl}/api/v1/jobs?page=2`),
  ]);
  const [firstPage, secondPage] = await Promise.all([
    firstPageResponse.json(),
    secondPageResponse.json(),
  ]);
  const firstPageIds = new Set(firstPage.data.map((job) => job.id));

  assert.equal(firstPage.count, 50);
  assert.equal(secondPage.count, 50);
  assert.ok(secondPage.data.every((job) => !firstPageIds.has(job.id)));
});

test("combines location, category, and keyword filters", async () => {
  const response = await fetch(
    `${baseUrl}/api/v1/jobs?location=mumbai&category=driving&q=driver`,
  );
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.ok(payload.count >= 1);
  assert.ok(payload.data.every((job) => job.category === "driving"));
});

test("rejects unsupported locations", async () => {
  const response = await fetch(`${baseUrl}/api/v1/jobs?location=unknown`);
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, "Choose a supported location.");
});

test("supports preview account signup, signin, me, and signout", async () => {
  const signupResponse = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Worker",
      identity: "worker@example.com",
      password: "preview123",
    }),
  });
  const signup = await signupResponse.json();

  assert.equal(signupResponse.status, 201);
  assert.equal(signup.user.name, "Test Worker");
  assert.ok(signup.token);

  const meResponse = await fetch(`${baseUrl}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${signup.token}` },
  });
  assert.equal(meResponse.status, 200);

  const signinResponse = await fetch(`${baseUrl}/api/v1/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      identity: "worker@example.com",
      password: "preview123",
    }),
  });
  const signin = await signinResponse.json();
  assert.equal(signinResponse.status, 200);
  assert.ok(signin.token);

  const signoutResponse = await fetch(`${baseUrl}/api/v1/auth/signout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${signin.token}` },
  });
  assert.equal(signoutResponse.status, 200);
});

test("rejects pagination limits outside the supported range", async () => {
  const response = await fetch(`${baseUrl}/api/v1/jobs?limit=500`);
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, "Limit must be between 1 and 100.");
});
