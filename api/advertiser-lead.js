import crypto from "node:crypto";
import { d1Query, ensureClickSchema } from "../lib/cj-d1.js";

const ALLOWED_CATEGORIES = new Set([
  "Products / online shop",
  "Services / professionals",
  "Restaurant / food delivery",
  "Business / local activity",
  "Property / rentals / sales",
  "Vehicles / luxury / charter",
  "Jobs / recruitment",
  "Other"
]);

function clean(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function successMessage() {
  return "Your advertising request has been received. ZOVARO will review it and contact you. No payment has been charged.";
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const origin = String(req.headers.origin || "");
  const host = String(req.headers.host || "");
  if (origin) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ error: "Origin not allowed." });
      }
    } catch {
      return res.status(403).json({ error: "Invalid origin." });
    }
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); }
    catch { return res.status(400).json({ error: "Invalid request body." }); }
  }

  // Honeypot: bots receive a generic success response but no database row.
  if (clean(body.companyWebsite, 300)) {
    return res.status(202).json({ success: true, message: successMessage() });
  }

  const businessName = clean(body.business, 140);
  const contactEmail = clean(body.email, 254).toLowerCase();
  const country = clean(body.country, 80);
  const websiteRaw = clean(body.website, 240);
  const category = clean(body.category, 80);
  const description = String(body.description ?? "").trim().slice(0, 1800);
  const planRaw = clean(body.plan, 100);
  const consent = body.consent === true || ["true", "yes", "on"].includes(String(body.consent || "").toLowerCase());

  if (businessName.length < 2) return res.status(400).json({ error: "Enter a valid business or contact name." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) return res.status(400).json({ error: "Enter a valid email address." });
  if (country.length < 2) return res.status(400).json({ error: "Enter your country." });
  if (!ALLOWED_CATEGORIES.has(category)) return res.status(400).json({ error: "Select a valid advertising category." });
  if (description.length < 10) return res.status(400).json({ error: "Please describe what you want to advertise." });
  if (!consent) return res.status(400).json({ error: "Consent to be contacted is required." });

  let website = null;
  if (websiteRaw) {
    try {
      const parsed = new URL(websiteRaw);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported protocol");
      website = parsed.toString().slice(0, 240);
    } catch {
      return res.status(400).json({ error: "Enter a valid website or social profile URL." });
    }
  }

  let plan = "";
  if (planRaw.toLowerCase().includes("9.99") || planRaw.toLowerCase().includes("month")) plan = "monthly";
  if (planRaw.toLowerCase().includes("99") && (planRaw.toLowerCase().includes("12") || planRaw.toLowerCase().includes("year"))) plan = "annual";
  if (!["monthly", "annual"].includes(plan)) return res.status(400).json({ error: "Select a valid advertising plan." });

  if (!process.env.CLOUDFLARE_ACCOUNT_ID || !process.env.CLOUDFLARE_D1_DATABASE_ID || !process.env.CLOUDFLARE_API_TOKEN) {
    return res.status(503).json({ error: "The private request archive is temporarily unavailable. Please try again later." });
  }

  try {
    await ensureClickSchema();
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const rate = await d1Query(
      "SELECT COUNT(*) AS total FROM advertiser_leads WHERE email_normalized=? AND created_at>=?",
      [contactEmail, cutoff]
    );
    if (Number(rate.results?.[0]?.total || 0) >= 3) {
      return res.status(429).json({ error: "Too many requests from this email address. Please try again tomorrow." });
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await d1Query(
      `INSERT INTO advertiser_leads
        (id,business_name,contact_email,email_normalized,country,website,category,plan,description,consent_at,status,source,created_at,updated_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,'new','website',?,?)`,
      [id,businessName,contactEmail,contactEmail,country,website,category,plan,description,now,now,now]
    );

    console.log("ZOVARO_ADVERTISER_LEAD_RECEIVED", JSON.stringify({ request_id: id, plan, category }));
    return res.status(201).json({ success: true, request_id: id, message: successMessage() });
  } catch (error) {
    console.error("ZOVARO advertiser request storage error:", error);
    return res.status(503).json({ error: "We could not save your request right now. Please try again later." });
  }
}
