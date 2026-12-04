// =====================================================================
// daily-reminders: the morning email.
// Runs every hour (pg_cron, see supabase/reminders.sql). For every account
// that ticked "Email me a morning reminder" (row key "email-prefs"), when it
// is 8 AM in that person's time zone and they haven't had today's email yet,
// it emails them about THEIR OWN data only:
//   - deadlines (key "npower-deadlines", only exists for the owner) and
//     to-dos (key "todos") that are overdue or due within 3 days
//   - open high-priority to-dos
//   - health: meal-logging days this week (keys "kht:day-YYYY-MM-DD") + a tip
// Nothing here is reachable from the website: the service key stays on Supabase
// and the function refuses any call without the CRON_SECRET header.
//
// Secrets (Supabase > Edge Functions > Secrets):
//   CRON_SECRET    any long random string, also stored in the Vault (reminders.sql)
//   BREVO_API_KEY  from brevo.com (or RESEND_API_KEY if you have your own domain)
//   MAIL_FROM      the sender address you verified in Brevo, e.g. you@gmail.com
//   MAIL_NAME      optional sender name (default "zayc reminders")
//   SITE_URL       optional, default https://zayclom.github.io/Portfolio/
//   SEND_HOUR      optional local hour to send, default 8
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase itself.
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

const env = (k: string) => Deno.env.get(k) ?? "";
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
const SITE = env("SITE_URL") || "https://zayclom.github.io/Portfolio/";
const SEND_HOUR = Number(env("SEND_HOUR") || 8);
const DAY = 864e5;

type Row = { key: string; data: any };
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

/** date (YYYY-MM-DD) and hour in a time zone */
function localNow(tz: string, at = new Date()) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
}
const addDays = (ymd: string, n: number) => new Date(Date.parse(ymd + "T12:00:00Z") + n * DAY).toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / DAY);
function when(days: number) {
  if (days < 0) return `${-days} day${days === -1 ? "" : "s"} late`;
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}

const TIPS = [
  "Aim for 5 servings of vegetables a day. One serving is about 80 g, a big handful.",
  "Spread your protein over the day: 20 to 30 g at each meal keeps you full longer.",
  "Fiber helps you stay full: lentils, chickpeas, oats and vegetables are the easy wins.",
  "Drink a glass of water with every meal. Thirst often feels like hunger.",
  "Most sodium comes from sauces, bread and deli meat, not the salt shaker.",
  "Plan tomorrow's lunch tonight. Deciding ahead beats deciding hungry.",
  "Sleep counts too: 7 to 9 hours makes it easier to eat well the next day.",
  "A 20-minute walk after a meal helps your body handle the sugar from it.",
  "Logging a meal right after you eat it takes 30 seconds and is far more accurate.",
  "Keep a quick snack with protein at hand: yogurt, eggs or a handful of nuts.",
];

function buildEmail(rows: Row[], today: string, isOwner: boolean) {
  const get = (k: string) => rows.find((r) => r.key === k)?.data;
  const sections: { title: string; lines: string[] }[] = [];

  // deadlines (owner's NPower assignments)
  const D = get("npower-deadlines");
  if (D?.items?.length) {
    const done = new Set<string>(D.done || []);
    const lines = D.items
      .filter((x: any) => !done.has(x.id) && x.due)
      .map((x: any) => ({ x, d: daysBetween(today, String(x.due).slice(0, 10)) }))
      .filter((o: any) => o.d <= 3)
      .sort((a: any, b: any) => a.d - b.d)
      .map(({ x, d }: any) => `<b>${esc(x.title)}</b> (${esc(x.course || "")}): ${when(d)}, ${esc(new Date(x.due).toLocaleString("en-CA", { timeZone: "America/Toronto", weekday: "short", hour: "numeric", minute: "2-digit" }))}`);
    if (lines.length) sections.push({ title: "Deadlines", lines });
  }

  // to-dos
  const todos: any[] = (get("todos") || []).filter((t: any) => !t.done);
  const dueSoon = todos.filter((t) => t.due && daysBetween(today, t.due) <= 3).sort((a, b) => a.due.localeCompare(b.due));
  const high = todos.filter((t) => t.prio === "high" && !(t.due && daysBetween(today, t.due) <= 3));
  const tl: string[] = dueSoon.map((t) => `<b>${esc(t.text)}</b>: ${when(daysBetween(today, t.due))}`);
  if (high.length) tl.push(`${high.length} high-priority task${high.length > 1 ? "s" : ""} open: ${high.slice(0, 3).map((t) => esc(String(t.text).replace(/https?:\/\/\S+/g, "").trim())).join("; ")}${high.length > 3 ? "..." : ""}`);
  if (tl.length) sections.push({ title: "To-do", lines: tl });

  // health
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, -1 - i));
  const logged = week.filter((d) => (get("kht:day-" + d)?.meals || []).length > 0).length;
  const hl: string[] = [];
  const profile = get("kht:profile")?.profile;
  if (logged === 0) hl.push("No meals logged in the last 7 days. Log today's breakfast to get your health bar going again.");
  else hl.push(`You logged meals on <b>${logged} of the last 7 days</b>.${logged >= 5 ? " Nice streak!" : " Try to log every day this week."}`);
  if (!profile) hl.push("Add your weight, height and age in the Health tab's Profile to get calorie and protein targets made for you.");
  const doy = daysBetween(today.slice(0, 4) + "-01-01", today);
  hl.push("Tip: " + TIPS[doy % TIPS.length]);
  sections.push({ title: "Health", lines: hl });

  const urgent = sections.filter((s) => s.title !== "Health").reduce((n, s) => n + s.lines.length, 0);
  const subject = urgent ? `Your morning reminder: ${urgent} thing${urgent > 1 ? "s" : ""} to watch` : "Your morning reminder: all clear today";
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;color:#222">
    <h2 style="margin:0 0 4px">Good morning!</h2>
    <p style="color:#666;margin:0 0 16px">${esc(today)}${urgent ? "" : " &middot; Nothing due in the next 3 days."}</p>
    ${sections.map((s) => `<h3 style="margin:18px 0 6px">${s.title}</h3><ul style="padding-left:18px;margin:0">${s.lines.map((l) => `<li style="margin:4px 0">${l}</li>`).join("")}</ul>`).join("")}
    <p style="margin-top:22px"><a href="${SITE}#${isOwner ? "deadlines" : "todo"}" style="background:#e8336b;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none">Open my ${isOwner ? "deadlines" : "to-do list"}</a></p>
    <p style="color:#999;font-size:12px;margin-top:22px">You get this because you turned on "Email me a morning reminder" on ${esc(SITE)}. To stop: open the site, click your account button (top right) and untick it.</p></div>`;
  const text = `Good morning! ${today}\n\n` + sections.map((s) => `${s.title}\n` + s.lines.map((l) => "- " + l.replace(/<[^>]+>/g, "")).join("\n")).join("\n\n") +
    `\n\nOpen: ${SITE}\nTo stop these emails, untick "Email me a morning reminder" in your account menu on the site.`;
  return { subject, html, text };
}

async function send(to: string, mail: { subject: string; html: string; text: string }) {
  const from = env("MAIL_FROM"), name = env("MAIL_NAME") || "zayc reminders";
  if (env("BREVO_API_KEY")) {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST", headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ sender: { name, email: from }, to: [{ email: to }], subject: mail.subject, htmlContent: mail.html, textContent: mail.text }),
    });
    if (!r.ok) throw new Error("Brevo " + r.status + " " + (await r.text()).slice(0, 200));
    return;
  }
  if (env("RESEND_API_KEY")) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { authorization: "Bearer " + env("RESEND_API_KEY"), "content-type": "application/json" },
      body: JSON.stringify({ from: `${name} <${from}>`, to: [to], subject: mail.subject, html: mail.html, text: mail.text }),
    });
    if (!r.ok) throw new Error("Resend " + r.status + " " + (await r.text()).slice(0, 200));
    return;
  }
  throw new Error("No email provider: set BREVO_API_KEY (or RESEND_API_KEY)");
}

Deno.serve(async (req) => {
  const secret = env("CRON_SECRET");
  if (!secret || req.headers.get("x-cron-secret") !== secret) return new Response("forbidden", { status: 403 });
  const url = new URL(req.url);
  const force = url.searchParams.get("force") === "1"; // send now, ignoring the hour (for a test)
  const onlyUser = url.searchParams.get("user");        // limit a test to one account id

  const { data: prefs, error } = await db.from("user_data").select("user_id,data").eq("key", "email-prefs");
  if (error) return Response.json({ error: error.message }, { status: 500 });
  const { data: ownerRow } = await db.from("site_owner").select("user_id").maybeSingle();

  const report: any[] = [];
  for (const p of prefs || []) {
    if (!p.data?.reminders || (onlyUser && p.user_id !== onlyUser)) continue;
    const tz = p.data.tz || "America/Toronto";
    let now;
    try { now = localNow(tz); } catch { now = localNow("America/Toronto"); }
    const { data: logRow } = await db.from("user_data").select("data").eq("user_id", p.user_id).eq("key", "email-log").maybeSingle();
    if (!force && (now.hour !== SEND_HOUR || logRow?.data?.lastSent === now.date)) continue;

    try {
      const { data: u } = await db.auth.admin.getUserById(p.user_id);
      const email = u?.user?.email;
      if (!email) { report.push({ user: p.user_id, skipped: "no email" }); continue; }
      const week = Array.from({ length: 7 }, (_, i) => "kht:day-" + addDays(now.date, -1 - i));
      const { data: rows } = await db.from("user_data").select("key,data").eq("user_id", p.user_id)
        .in("key", ["todos", "npower-deadlines", "kht:profile", ...week]);
      const mail = buildEmail(rows || [], now.date, ownerRow?.user_id === p.user_id);
      await send(email, mail);
      await db.from("user_data").upsert({ user_id: p.user_id, key: "email-log", data: { lastSent: now.date, at: new Date().toISOString(), subject: mail.subject }, updated_at: new Date().toISOString() });
      report.push({ user: p.user_id, sent: mail.subject });
    } catch (e) {
      report.push({ user: p.user_id, error: String((e as Error).message || e) });
    }
  }
  return Response.json({ ok: true, checked: (prefs || []).length, report });
});
