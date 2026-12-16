import assert from "node:assert/strict";
import fs from "node:fs/promises";

const [doc, app, track, postback] = await Promise.all([
  fs.readFile("LEAD-SALES-TRACKING.md", "utf8"),
  fs.readFile("app.js", "utf8"),
  fs.readFile("api/lead-track.js", "utf8"),
  fs.readFile("api/partner-postback.js", "utf8")
]);

assert.match(doc, /fails closed/i, "documentation must describe fail-closed click recording");
assert.match(doc, /HTTP `503`/i, "documentation must describe D1 write failure");
assert.match(doc, /HTTP `403`/i, "documentation must describe unallowlisted-host rejection");
assert.doesNotMatch(doc, /redirect still proceeds|continue directly to CJ/i,
  "documentation must not claim that failed or unallowlisted clicks bypass the recorder");

assert.match(track, /if \(!allowedHosts\.has\(destination\.hostname\.toLowerCase\(\)\)\)/);
assert.match(track, /return res\.status\(403\)\.json/);
assert.match(track, /return res\.status\(503\)\.send/);
assert.ok(track.indexOf('INSERT INTO outbound_click_events') <
  track.indexOf('res.setHeader("Location", destination.toString())'),
  "the D1 click insert must precede the redirect");
assert.match(app, /return trackingUrl\.toString\(\)/);
assert.doesNotMatch(app, /return originalUrl\s*;/,
  "the frontend must not bypass the click recorder");
assert.match(postback, /ZOVARO_PARTNER_SECRETS/);
assert.match(doc, /No dealer is yet configured to send signed conversion postbacks/i);

console.log("Lead-sales tracking documentation matches fail-closed runtime behavior.");
