import { NextResponse } from "next/server";
import { personalData } from "@/data/personalData";

// Contact form -> Resend (https://resend.com). Needs RESEND_API_KEY and a verified sending domain.
// Env: RESEND_API_KEY, CONTACT_FROM (e.g. "iamatik.me <contact@iamatik.me>"), CONTACT_TO (default: personalData.email)

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map(); // best-effort per-instance rate limit (ip -> timestamps)

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this in. Pretend success so bots learn nothing.
  if (body.botcheck) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150) || "Portfolio enquiry";
  const message = String(body.message ?? "").trim().slice(0, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const from = process.env.CONTACT_FROM || "iamatik.me <contact@iamatik.me>";
  const to = process.env.CONTACT_TO || personalData.email;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email, // hitting Reply answers the visitor directly
      subject: `[Portfolio] ${subject} (from ${name})`,
      text: `${message}\n\n--\nFrom: ${name} <${email}>\nSent via the iamatik.me contact form`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#111">
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        <hr style="border:none;border-top:1px solid #ddd;margin:20px 0" />
        <p style="color:#555;font-size:13px">From <b>${escapeHtml(name)}</b> &lt;${escapeHtml(email)}&gt;<br/>Sent via the iamatik.me contact form</p>
      </div>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
