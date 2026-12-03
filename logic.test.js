const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { esc, scoreFor, daysUntil } = require("../utils.js");
const { DIM, CAR, OPP } = require("../data.js");

test("esc neutralises HTML and quotes", () => {
  const out = esc('<img src=x onerror="alert(1)">\'');
  assert.ok(!out.includes("<") && !out.includes('"') && !out.includes("'"));
  assert.equal(esc(null), "");
});

test("scoreFor stays within 0-100 and rewards matching interests", () => {
  const c = CAR.find((x) => x.id === "sde");
  const hi = scoreFor(c, { code: 5, data: 5, mach: 5 });
  const lo = scoreFor(c, { code: 1, data: 1, mach: 1 });
  assert.ok(lo >= 0 && hi <= 100 && hi > lo);
  assert.equal(scoreFor(c, {}), 60); // unanswered defaults to 3/5
});

test("daysUntil counts local calendar days", () => {
  const now = "2026-12-03T15:00:00";
  assert.equal(daysUntil("2026-12-10", now), 7);
  assert.equal(daysUntil("2026-12-03", now), 0);
  assert.equal(daysUntil("2026-12-01", now), -2);
  assert.equal(daysUntil("", now), null);
  assert.equal(daysUntil("not-a-date", now), null);
});

test("career data is complete and consistent", () => {
  const ids = new Set();
  for (const c of CAR) {
    assert.ok(!ids.has(c.id), "duplicate id " + c.id);
    ids.add(c.id);
    assert.ok(c.n && c.d, c.id + " needs name and description");
    for (const k of Object.keys(c.w)) assert.ok(k in DIM, c.id + " unknown dimension " + k);
    assert.ok(c.sk.length && c.pr.length && c.ph.length, c.id + " missing content");
    for (const p of c.ph) assert.ok(p[1].length, c.id + " empty phase");
  }
  assert.ok(OPP.length > 0);
});

test("index.html wires up all files and landmarks", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  for (const f of ["styles.css", "data.js", "utils.js", "app.js", "background.js"])
    assert.ok(html.includes(f), "missing " + f);
  assert.ok(html.includes('<html lang="en"'));
  assert.ok(html.includes('<main id="main"'));
  assert.ok(html.includes("Skip to content"));
});
