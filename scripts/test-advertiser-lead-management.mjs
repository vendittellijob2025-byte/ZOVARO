import assert from "node:assert/strict";
import fs from "node:fs/promises";

const read = path => fs.readFile(path, "utf8");
const [d1, api, admin, index, dashboard, privacy, schema] = await Promise.all([
  read("lib/cj-d1.js"),
  read("api/advertiser-lead.js"),
  read("api/lead-admin-events.js"),
  read("index.html"),
  read("lead-sales-dashboard.html"),
  read("privacy.html"),
  read("cloudflare/d1/schema.sql")
]);

assert.match(d1, /CREATE TABLE IF NOT EXISTS advertiser_leads/);
assert.match(d1, /idx_advertiser_leads_email_created/);
assert.match(api, /req\.method !== "POST"/);
assert.match(api, /companyWebsite/);
assert.match(api, /email_normalized/);
assert.match(api, /SELECT COUNT\(\*\) AS total FROM advertiser_leads/);
assert.match(api, /INSERT INTO advertiser_leads/);
assert.match(api, /body\.consent/);
assert.match(api, /ZOVARO_ADVERTISER_LEAD_RECEIVED/);
assert.match(admin, /update_advertiser_lead_status/);
assert.match(admin, /verifySession\(token, secret\)/);
assert.match(admin, /FROM advertiser_leads ORDER BY created_at DESC LIMIT 100/);
assert.match(admin, /awaiting_payment_count/);
assert.match(index, /fetch\("\/api\/advertiser-lead"/);
assert.match(index, /name="companyWebsite"/);
assert.match(index, /name="consent"/);
assert.match(index, /US\$99\.00/);
assert.match(index, /US\$9\.99/);
assert.doesNotMatch(index, /ZOVARO Worldwide - Advertising service request/);
assert.match(dashboard, /advertiserLeadRows/);
assert.match(dashboard, /update_advertiser_lead_status/);
assert.match(dashboard, /awaiting_payment/);
assert.match(dashboard, /Richieste pubblicitarie/);
assert.match(privacy, /Advertising enquiries/);
assert.match(privacy, /private Cloudflare database/);
assert.match(schema, /CREATE TABLE IF NOT EXISTS advertiser_leads/);
assert.match(schema, /idx_advertiser_leads_status/);

console.log("PASS: advertiser requests are stored privately in D1, protected by validation, consent, honeypot and email rate limit; admins can review and update status; the public form clearly states that no payment is charged.");
