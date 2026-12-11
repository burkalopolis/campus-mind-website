// Campus Mind · syllabus-signup
// Receives the syllabus statement form on campusmind.org (Home page), saves the sign-up,
// emails the person the statement PDF and QR code, and alerts the admin.
// Deployed with "Verify JWT" OFF (the form is public). Uses the existing RESEND_API_KEY secret.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const FROM = "Campus Mind <hello@campusmind.io>";
const ADMIN = Deno.env.get("ADMIN_EMAIL") ?? "stephen@campusmind.io";
const INFO = Deno.env.get("INFO_EMAIL") ?? "info@campusmind.io";
const FILES = "https://raw.githubusercontent.com/burkalopolis/campus-mind-website/main/assets/syllabus/";
const SLIDE = "https://docs.google.com/presentation/d/1GU1O70MV9-uBWAPukzNpQlN3OM7M7nfuwiC9q-Rq8OQ/edit?usp=sharing";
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
  return r.ok;
}

const P = (s: string) => `<p style="margin:0 0 16px">${s}</p>`;
const A = (href: string, text: string) => `<a href="${href}" style="color:#4A6FA5;font-weight:700">${text}</a>`;

function statementEmail(firstName: string, pilot: boolean) {
  const pilotPara = pilot
    ? `Thanks for your interest in the Semester Challenge. It opens this spring, and we'll let you know. You can start now: ${A("https://campusmind.io/launch/", "lead a free class check-in")}. It takes about 5 minutes of class time, students check in privately, and your class sees anonymous totals with discussion topics. No account needed; save your class with one email to keep it.`
    : `When you're ready, try it live: ${A("https://campusmind.io/launch/", "lead a free class check-in")}. It takes about 5 minutes of class time, students check in privately, and your class sees anonymous totals with discussion topics. No account needed, and you can ${A("https://campusmind.io/demo/", "try the demo first")}.`;
  return `<div style="background:#F7F4EE;padding:32px 16px;font-family:Arial,sans-serif;color:#2E3060">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;font-size:16px;line-height:1.6">
  <div style="font-weight:800;font-size:18px;margin-bottom:20px"><span style="color:#4A6FA5">Campus</span> <span style="color:#D4A030">Mind</span></div>
  ${P(`Hi${firstName ? " " + esc(firstName) : ""},`)}
  ${P("Thanks for requesting the Campus Mind syllabus statement. It's attached as a PDF, with a QR code image for your slides.")}
  ${P("Three quick steps:")}
  <ol style="margin:0 0 16px;padding-left:22px">
    <li style="margin:0 0 8px"><b>Paste the statement into your syllabus</b>, next to your campus's required statements. It works as written.</li>
    <li style="margin:0 0 8px"><b>Add the QR code to your first-day slides.</b> Use the ${A(SLIDE, "ready-made slide")}, or drop the QR image into your own.</li>
    <li style="margin:0"><b>Mention it on the first day.</b> A short script is inside.</li>
  </ol>
  ${P(`The QR code takes students to ${A("https://campusmind.io", "campusmind.io")} for a quick and private whole-person check-in on their own time, with results matched to campus resources. No class time needed. Try it yourself; it takes about two minutes.`)}
  ${P(pilotPara)}
  ${P("Questions or feedback? Just reply. I read every message.")}
  <p style="margin:0">Stephen Burke<br>Founder and CEO, Campus Mind<br>${A("https://www.campusmind.org", "campusmind.org")}</p>
  <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #DCE3EC;color:#5B5E7A;font-size:12px;line-height:1.5">You're receiving this because you requested the syllabus statement at campusmind.org. To stop hearing from us, reply "unsubscribe."<br>Campus Mind Inc. · 2108 N St, Ste N, Sacramento, CA 95816 · ${A("https://www.campusmind.org/privacy/", "Privacy")}</p>
  </div></div>`;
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
  const firstName = clean(b.first_name, 100);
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
  const { data: row, error } = await db.from("syllabus_signups").insert({
    email, first_name: firstName || null, pilot_interest: pilot,
    utm_source: str("utm_source"), utm_medium: str("utm_medium"), utm_campaign: str("utm_campaign"),
    utm_content: str("utm_content"), referrer: str("referrer"), landing_path: str("landing_path"),
  }).select("id").single();
  if (error) {
    console.error(error);
    return reply({ error: "Something went wrong. Please try again." }, 500, origin);
  }

  const sent = await sendEmail({
    to: [email],
    reply_to: INFO,
    subject: "Your Campus Mind syllabus statement",
    html: statementEmail(firstName, pilot),
    attachments: [
      { path: FILES + "Campus-Mind-Syllabus-Statement.pdf", filename: "Campus-Mind-Syllabus-Statement.pdf" },
      { path: FILES + "campus-mind-checkin-qr.png", filename: "Campus-Mind-check-in-QR.png" },
    ],
  });
  if (sent && row) await db.from("syllabus_signups").update({ statement_sent_at: new Date().toISOString() }).eq("id", row.id);

  await sendEmail({
    to: [ADMIN],
    reply_to: email,
    subject: `New syllabus statement sign-up${pilot ? " (Semester Challenge interest)" : ""}: ${firstName ? firstName + ", " : ""}${email}`,
    html: layout(`<p style="margin:0 0 16px"><b>${esc(firstName || "Someone")}</b> (${esc(email)}) asked for the syllabus statement on campusmind.org.</p>
      <p style="margin:0 0 16px">Interested in the Semester Challenge: <b>${pilot ? "Yes" : "No"}</b></p>
      <p style="margin:0;color:#5B5E7A;font-size:14px">${sent ? "The statement was emailed automatically." : "The automatic email failed. Please send the statement by reply."}</p>`),
  });

  return reply({ ok: true }, 200, origin);
});
