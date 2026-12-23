import { NextResponse } from "next/server";
import { email as fallbackEmail } from "@/lib/data";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);

  const field = (key: string, max: number) =>
    typeof body[key] === "string" ? body[key].trim().slice(0, max) : "";

  // Bots fill the hidden field: pretend it worked and send nothing.
  if (field("website", 200)) return NextResponse.json({ ok: true });

  const name = field("name", 80);
  const from = field("email", 120);
  const subject = field("subject", 120).replace(/[\r\n]+/g, " ");
  const message = field("message", 3000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from) || message.length < 10) {
    return fail("Please enter your name, a valid email and a message of at least 10 characters.", 400);
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY is not set");
    return fail("The contact form is not set up yet.", 500);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO || fallbackEmail,
        reply_to: from,
        subject: `Portfolio: ${subject || `message from ${name}`}`,
        text: `Name: ${name}\nEmail: ${from}\n\n${message}`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return fail("Message could not be sent.", 502);
    }
  } catch (err) {
    console.error("Resend request failed", err);
    return fail("Message could not be sent.", 502);
  }

  return NextResponse.json({ ok: true });
}
