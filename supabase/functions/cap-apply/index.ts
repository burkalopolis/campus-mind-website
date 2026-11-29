// Campus Mind · cap-apply
// Receives the Campus Advisory Panel form on campusmind.org (Faculty Development page),
// saves the application, emails the applicant a "we got your request" note and alerts the admin.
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
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405, origin);
  if (!ALLOWED.some((r) => r.test(origin))) return reply({ error: "Not allowed" }, 403, origin);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return reply({ error: "Bad request" }, 400, origin); }
  if (b.website) return reply({ ok: true }, 200, origin); // hidden spam-trap field was filled in

  const first = clean(b.first_name, 100);
  const last = clean(b.last_name, 100);
  const email = clean(b.email, 254).toLowerCase();
  const role = clean(b.role, 120);
  const college = clean(b.college, 160);
  const message = cleanText(b.message, 2000);
  if (!first || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return reply({ error: "Please add your first name, a valid email and a short message." }, 400, origin);
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  // Limits: 20 applications an hour overall, and one per email per week (repeats just say thanks).
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const { count: recent } = await db.from("cap_applications").select("id", { count: "exact", head: true }).gte("created_at", hourAgo);
  if ((recent ?? 0) >= 20) return reply({ error: "We're getting a lot of requests right now. Please try again in an hour." }, 429, origin);
  const { count: dup } = await db.from("cap_applications").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", weekAgo);
  if ((dup ?? 0) > 0) return reply({ ok: true }, 200, origin);

  const str = (k: string) => (typeof b[k] === "string" ? clean(b[k], 300) || null : null);
  const { error } = await db.from("cap_applications").insert({
    first_name: first, last_name: last || null, email, role: role || null, college: college || null, message,
    referrer: str("referrer"), landing_path: str("landing_path"),
  });
  if (error) {
    console.error(error);
    return reply({ error: "Something went wrong. Please try again." }, 500, origin);
  }

  const who = [role, college].filter(Boolean).map(esc).join(", ");
  await Promise.allSettled([
    sendEmail({
      to: [email],
      reply_to: INFO,
      subject: "We got your Campus Advisory Panel application",
      html: layout(`<p style="margin:0 0 16px">Hi ${esc(first)},</p>
        <p style="margin:0 0 16px">Thanks for applying to join the Campus Mind Campus Advisory Panel. We review requests in the order they arrive and reply within 3 business days.</p>
        <p style="margin:0">Questions in the meantime? Just reply.</p>
        <p style="margin:28px 0 0;color:#5B5E7A;font-size:14px">Burke<br>Campus Mind · Support starts early.</p>`),
    }),
    sendEmail({
      to: [ADMIN],
      reply_to: email,
      subject: `New CAP application: ${first}${last ? " " + last : ""}${college ? ", " + college : ""}`,
      html: layout(`<p style="margin:0 0 16px"><b>${esc(first)} ${esc(last)}</b>${who ? ` (${who})` : ""} applied to the Campus Advisory Panel.</p>
        <p style="margin:0 0 16px">Email: ${esc(email)}</p>
        <p style="margin:0 0 6px"><b>Message</b></p>
        <p style="margin:0 0 16px;white-space:pre-wrap;background:#EEF2F7;border-radius:8px;padding:12px 14px">${esc(message)}</p>
        <p style="margin:0;color:#5B5E7A;font-size:14px">Reply to this email to answer them directly.</p>`),
    }),
  ]);

  return reply({ ok: true }, 200, origin);
});
