/* Pure helpers: no DOM, no globals. Used by app.js and tests. */
(function (g) {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function scoreFor(career, ans) {
    var total = 0, max = 0;
    for (var k in career.w) {
      total += ((ans && ans[k]) || 3) * career.w[k];
      max += 5 * career.w[k];
    }
    return Math.round((100 * total) / max);
  }
  /* Whole days from today to a YYYY-MM-DD date, in local time (null if invalid). */
  function daysUntil(d, now) {
    if (!d) return null;
    var p = String(d).split("-"), t = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(t)) return null;
    var n = now ? new Date(now) : new Date();
    var base = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((t - base) / 864e5);
  }
  var api = { esc: esc, scoreFor: scoreFor, daysUntil: daysUntil };
  if (typeof module !== "undefined") module.exports = api;
  else for (var k in api) g[k] = api[k];
})(this);
