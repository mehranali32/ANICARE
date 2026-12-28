import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/contact
 * Body: { name, email, message, website }
 * `website` is a honeypot: real users never fill it, bots usually do.
 *
 * TODO (before launch): send the message somewhere real, e.g. Resend,
 * SendGrid or a database. Right now it only validates and logs.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();

  // Honeypot: pretend success so bots do not learn anything.
  if (body?.website) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { error: "Message must be 10–2000 characters." },
      { status: 400 }
    );
  }

  console.log("[contact]", { name, email, length: message.length });

  return NextResponse.json({ ok: true });
}
