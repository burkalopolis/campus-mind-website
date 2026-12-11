// Campus Mind · campus-request
// Receives the campus pilot / founding pricing form on campusmind.org/campus,
// saves the request, emails the requester next steps and alerts the admin.
// Deployed with "Verify JWT" OFF (the form is public). Uses the existing RESEND_API_KEY secret.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const FROM = "Campus Mind <hello@campusmind.io>";
const INFO = Deno.env.get("INFO_EMAIL") ?? "info@campusmind.io";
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
const cleanText = (s: unknown, max: number) => String(s ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);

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
const SIGN = `<p style="margin:0">Stephen Burke<br>Founder and CEO, Campus Mind<br>${A("https://www.campusmind.org", "campusmind.org")}</p>
  <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #DCE3EC;color:#5B5E7A;font-size:12px;line-height:1.5">You're receiving this because you contacted Campus Mind about a campus pilot at campusmind.org.<br>Campus Mind Inc. · 2108 N St, Ste N, Sacramento, CA 95816 · ${A("https://www.campusmind.org/privacy/", "Privacy")}</p>`;

function confirmEmail(first: string, college: string, path: string) {
  const c = college ? ` for ${esc(college)}` : "";
  const intro = path === "founding"
    ? `Thanks for asking about founding pricing${c}. Founding pricing is for campuses that start a fall 2027 campus pilot, and we set it with each campus in a letter of intent.`
    : `Thanks for joining the fall campus pilot interest list${c}. A good first step: invite your faculty to the free Semester Challenge in January. Each faculty member leads a class check-in twice in the semester. There's a ready-to-send faculty invite at ${A("https://www.campusmind.org/campus/#faculty-invite", "campusmind.org/campus")}.`;
  return layout(`${P(`Hi ${esc(first)},`)}
  ${P(intro)}
  ${P("Here's what happens next:")}
  <ol style="margin:0 0 16px;padding-left:22px">
    <li style="margin:0 0 8px"><b>We reply within 3 business days</b> to set up a short call.</li>
    <li style="margin:0 0 8px"><b>On the call</b>, we'll talk through your goals, which faculty might take part and the support you want students to find.</li>
    <li style="margin:0"><b>Then we plan your start</b>, from onboarding faculty to sharing which support students turned to, in anonymous totals.</li>
  </ol>
  ${P(`In the meantime, try the student check-in yourself at ${A("https://campusmind.io", "campusmind.io")} (about two minutes), or try the ${A("https://campusmind.io/campus-demo/", "campus demo")}. Faculty can also start on their own today: ${A("https://campusmind.io/launch/", "lead a free class check-in")}.`)}
  ${P("Questions before then? Just reply. I read every message.")}
  ${SIGN}`);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405, origin);
  if (!ALLOWED.some((r) => r.test(origin))) return reply({ error: "Not allowed" }, 403, origin);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return reply({ error: "Bad request" }, 400, origin); }
  if (b.website) return reply({ ok: true }, 200, origin); // hidden spam-trap field was filled in

  const path = b.path === "founding" ? "founding" : "pilot";
  const first = clean(b.first_name, 100);
  const last = clean(b.last_name, 100);
  const email = clean(b.email, 254).toLowerCase();
  const role = clean(b.role, 120);
  const college = clean(b.college, 160);
  const facultyCount = clean(b.faculty_count, 40);
  const studentCount = clean(b.student_count, 40);
  const message = cleanText(b.message, 2000);
  if (!first || !college || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return reply({ error: "Please add your first name, a valid email and your college." }, 400, origin);
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  // Limits: 20 requests an hour overall, and one per email per week (repeats just say thanks).
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const { count: recent } = await db.from("campus_requests").select("id", { count: "exact", head: true }).gte("created_at", hourAgo);
  if ((recent ?? 0) >= 20) return reply({ error: "We're getting a lot of requests right now. Please try again in an hour." }, 429, origin);
  const { count: dup } = await db.from("campus_requests").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", weekAgo);
  if ((dup ?? 0) > 0) return reply({ ok: true }, 200, origin);

  const str = (k: string) => (typeof b[k] === "string" ? clean(b[k], 300) || null : null);
  const { data: row, error } = await db.from("campus_requests").insert({
    path, first_name: first, last_name: last || null, email, role: role || null, college,
    faculty_count: facultyCount || null, student_count: studentCount || null, message: message || null,
    referrer: str("referrer"), landing_path: str("landing_path"),
  }).select("id").single();
  if (error) {
    console.error(error);
    return reply({ error: "Something went wrong. Please try again." }, 500, origin);
  }

  const sent = await sendEmail({
    to: [email],
    reply_to: INFO,
    subject: path === "founding" ? "Campus Mind founding pricing: next steps" : "You're on the Campus Mind fall pilot interest list",
    html: confirmEmail(first, college, path),
  });
  if (sent && row) await db.from("campus_requests").update({ confirmation_sent_at: new Date().toISOString() }).eq("id", row.id);

  const label = path === "founding" ? "Founding pricing" : "Fall pilot interest list";
  await sendEmail({
    to: [ADMIN],
    reply_to: email,
    subject: `New campus request (${label}): ${first}${last ? " " + last : ""}, ${college}`,
    html: layout(`<p style="margin:0 0 16px"><b>${esc(first)} ${esc(last)}</b>${role ? ` (${esc(role)})` : ""} at <b>${esc(college)}</b> asked about: <b>${label}</b>.</p>
      <p style="margin:0 0 16px">Email: ${esc(email)}<br>Faculty: ${esc(facultyCount || "not given")}<br>Students: ${esc(studentCount || "not given")}</p>
      ${message ? `<p style="margin:0 0 6px"><b>Message</b></p><p style="margin:0 0 16px;white-space:pre-wrap;background:#EEF2F7;border-radius:8px;padding:12px 14px">${esc(message)}</p>` : ""}
      <p style="margin:0;color:#5B5E7A;font-size:14px">${sent ? "The next-steps email went out automatically." : "The automatic email failed. Please reply by hand."} Reply to this email to answer them directly.</p>`),
  });

  return reply({ ok: true }, 200, origin);
});
