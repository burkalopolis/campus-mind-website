// Campus Mind · syllabus-signup
// Receives the syllabus statement form on campusmind.org (Home page), saves the sign-up
// and alerts the admin. Step 2 (later): email the statement PDF to the person.
// Deployed with "Verify JWT" OFF (the form is public). Uses the existing RESEND_API_KEY secret.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const FROM = "Campus Mind <hello@campusmind.io>";
const ADMIN = Deno.env.get("ADMIN_EMAIL") ?? "stephen@campusmind.io";
const ALLOWED = [/^https:\/\/(www\.)?campusmind\.org$/, /^https:\/\/[a-z0-9.-]+\.grigora\.(co|app)$/];

function cors(origin: string) {
  return {
    "Access-Control-Allow-Origin": ALLOWED.some((r) => r.test(origin)) ? origin : "https://www.campusmind.org",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
const reply = (body: unknown, status: number, origin: string) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const clean = (s: unknown, max: number) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);

function layout(inner: string) {
  return `<div style="background:#F7F4EE;padding:32px 16px;font-family:Arial,sans-serif;color:#2E3060">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;font-size:16px;line-height:1.6">
  <div style="font-weight:800;font-size:18px;margin-bottom:20px"><span style="color:#4A6FA5">Campus</span> <span style="color:#D4A030">Mind</span></div>
  ${inner}
  </div></div>`;
}

async function sendEmail(msg: Record<string, unknown>) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, ...msg }),
  });
  if (!r.ok) console.error("Resend error", r.status, await r.text());
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405, origin);
  if (!ALLOWED.some((r) => r.test(origin))) return reply({ error: "Not allowed" }, 403, origin);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return reply({ error: "Bad request" }, 400, origin); }
  if (b.website) return reply({ ok: true }, 200, origin); // hidden spam-trap field was filled in

  const email = clean(b.email, 254).toLowerCase();
  const pilot = b.pilot === true;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return reply({ error: "Please enter a valid email address." }, 400, origin);
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  // Limits: 30 sign-ups an hour overall, and one per email per week (repeat clicks just say thanks).
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const { count: recent } = await db.from("syllabus_signups").select("id", { count: "exact", head: true }).gte("created_at", hourAgo);
  if ((recent ?? 0) >= 30) return reply({ error: "We're getting a lot of requests right now. Please try again in an hour." }, 429, origin);
  const { count: dup } = await db.from("syllabus_signups").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", weekAgo);
  if ((dup ?? 0) > 0) return reply({ ok: true }, 200, origin);

  const str = (k: string) => (typeof b[k] === "string" ? clean(b[k], 300) || null : null);
  const { error } = await db.from("syllabus_signups").insert({
    email, pilot_interest: pilot,
    utm_source: str("utm_source"), utm_medium: str("utm_medium"), utm_campaign: str("utm_campaign"),
    utm_content: str("utm_content"), referrer: str("referrer"), landing_path: str("landing_path"),
  });
  if (error) {
    console.error(error);
    return reply({ error: "Something went wrong. Please try again." }, 500, origin);
  }

  await sendEmail({
    to: [ADMIN],
    subject: `New syllabus statement sign-up${pilot ? " (pilot interest)" : ""}: ${email}`,
    html: layout(`<p style="margin:0 0 16px"><b>${esc(email)}</b> asked for the syllabus statement on campusmind.org.</p>
      <p style="margin:0 0 16px">Interested in the pilot: <b>${pilot ? "Yes" : "No"}</b></p>
      <p style="margin:0;color:#5B5E7A;font-size:14px">Send the statement by reply for now. Automatic sending is step 2.</p>`),
  });

  return reply({ ok: true }, 200, origin);
});
