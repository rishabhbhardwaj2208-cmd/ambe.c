import { NextResponse } from "next/server";
import { submitContactMessage } from "@/lib/firestore-submissions";
import nodemailer from "nodemailer";

const GMAIL_USER = process.env.GMAIL_USER || "ambeshwari.com@gmail.com";
const GMAIL_PASS = process.env.GMAIL_PASS!;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});

function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

function userEmailHtml(name: string) {
  const safeName = sanitize(name);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#FCFBF8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FCFBF8;padding:40px 20px"><tr><td align="center">
<table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;padding:40px;box-shadow:0 4px 24px rgba(0,0,0,0.04)">
<tr><td align="center" style="padding-bottom:24px">
<div style="width:64px;height:64px;background:#2563EB;border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto">
<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
</div></td></tr>
<tr><td style="padding-bottom:8px"><h1 style="margin:0;font-size:22px;font-weight:700;color:#0A0A0A;text-align:center">We Received Your Message</h1></td></tr>
<tr><td style="padding-bottom:24px"><p style="margin:0;font-size:15px;line-height:1.6;color:#52525B;text-align:center">Hi ${safeName},<br><br>Thank you for reaching out. We have received your message and will get back to you shortly.</p></td></tr>
<tr><td style="border-top:1px solid #F4F4F5;padding-top:20px"><p style="margin:0;font-size:13px;line-height:1.5;color:#A1A1AA;text-align:center">Ambeshwari Classes · Concept-Based Learning for Classes 9–12</p></td></tr>
</table></td></tr></table></body></html>`;
}

function adminEmailHtml(name: string, email: string, phoneNumber: string, message: string) {
  const safe = (s: string) => sanitize(s);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#FCFBF8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FCFBF8;padding:40px 20px"><tr><td align="center">
<table width="520" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;padding:40px;box-shadow:0 4px 24px rgba(0,0,0,0.04)">
<tr><td><h2 style="margin:0 0 20px;font-size:20px;color:#0A0A0A">New Contact Form Submission</h2></td></tr>
<tr><td style="padding-bottom:12px"><table width="100%" cellpadding="0" cellspacing="0">
${[["Name", safe(name)], ["Email", safe(email)], ["Phone", phoneNumber ? safe(phoneNumber) : "—"]].map(([label, val]) => `<tr><td style="padding:6px 0;font-size:13px;color:#A1A1AA;width:80px;vertical-align:top">${label}</td><td style="padding:6px 0;font-size:13px;color:#0A0A0A;font-weight:600">${val}</td></tr>`).join("")}
</table></td></tr>
<tr><td style="border-top:1px solid #F4F4F5;padding-top:16px"><p style="margin:0 0 4px;font-size:13px;color:#A1A1AA">Message</p><p style="margin:0;font-size:14px;color:#52525B;line-height:1.5">${safe(message)}</p></td></tr>
</table></td></tr></table></body></html>`;
}

const rateLimit = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60000 });
    return false;
  }
  entry.count++;
  return entry.count > 5;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, message, phoneNumber } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const cleanName = sanitize(String(name));
    const cleanEmail = sanitize(String(email));
    const cleanPhone = sanitize(String(phoneNumber || ""));
    const cleanMessage = sanitize(String(message));

    if (cleanName.length > 100 || cleanEmail.length > 200 || cleanMessage.length > 2000) {
      return NextResponse.json(
        { success: false, error: "Input exceeds maximum length." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await submitContactMessage({
      name: cleanName,
      email: cleanEmail,
      phoneNumber: cleanPhone,
      message: cleanMessage,
    });

    if (GMAIL_PASS) {
      await transporter.sendMail({
        from: `Ambeshwari Classes <${GMAIL_USER}>`,
        to: cleanEmail,
        subject: "We Received Your Message",
        html: userEmailHtml(cleanName),
      });

      await transporter.sendMail({
        from: `Ambeshwari Classes <${GMAIL_USER}>`,
        to: GMAIL_USER,
        subject: "New Contact Form Message",
        html: adminEmailHtml(cleanName, cleanEmail, cleanPhone, cleanMessage),
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message has been sent. Ambeshwari Ma'am will get back to you shortly.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, error: "We're experiencing a temporary issue. Please try again shortly." },
      { status: 500 }
    );
  }
}
