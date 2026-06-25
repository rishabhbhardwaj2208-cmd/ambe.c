import { NextResponse } from "next/server";
import { submitDemoBooking } from "@/lib/firestore-submissions";
import nodemailer from "nodemailer";

const GMAIL_USER = "ambeshwari.com@gmail.com";
const GMAIL_PASS = "hbai umdy ofdn tpjr";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});

function userEmailHtml(studentName: string) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#FCFBF8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FCFBF8;padding:40px 20px"><tr><td align="center">
<table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;padding:40px;box-shadow:0 4px 24px rgba(0,0,0,0.04)">
<tr><td align="center" style="padding-bottom:24px">
<div style="width:64px;height:64px;background:#2563EB;border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto">
<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
</div></td></tr>
<tr><td style="padding-bottom:8px"><h1 style="margin:0;font-size:22px;font-weight:700;color:#0A0A0A;text-align:center">Demo Class Request Received</h1></td></tr>
<tr><td style="padding-bottom:24px"><p style="margin:0;font-size:15px;line-height:1.6;color:#52525B;text-align:center">Hi ${studentName},<br><br>Thank you for scheduling a demo class. We have received your request and will contact you shortly to confirm your slot.</p></td></tr>
<tr><td style="border-top:1px solid #F4F4F5;padding-top:20px"><p style="margin:0;font-size:13px;line-height:1.5;color:#A1A1AA;text-align:center">Ambeshwari Classes · Concept-Based Learning for Classes 9–12</p></td></tr>
</table></td></tr></table></body></html>`;
}

function adminEmailHtml(data: Record<string, string>) {
  const rows = [
    ["Student Name", data.name],
    ["Parent Name", data.parentName || "—"],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Class", data.studentClass],
    ["Board", data.board],
    ["Preferred Time", data.preferredTime],
  ];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#FCFBF8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FCFBF8;padding:40px 20px"><tr><td align="center">
<table width="520" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;padding:40px;box-shadow:0 4px 24px rgba(0,0,0,0.04)">
<tr><td><h2 style="margin:0 0 20px;font-size:20px;color:#0A0A0A">New Demo Class Booking</h2></td></tr>
<tr><td style="padding-bottom:12px"><table width="100%" cellpadding="0" cellspacing="0">
${rows.map(([label, val]) => `<tr><td style="padding:6px 0;font-size:13px;color:#A1A1AA;width:100px;vertical-align:top">${label}</td><td style="padding:6px 0;font-size:13px;color:#0A0A0A;font-weight:600">${val}</td></tr>`).join("")}
</table></td></tr>
${data.message ? `<tr><td style="border-top:1px solid #F4F4F5;padding-top:16px"><p style="margin:0 0 4px;font-size:13px;color:#A1A1AA">Message</p><p style="margin:0;font-size:14px;color:#52525B;line-height:1.5">${data.message}</p></td></tr>` : ""}
</table></td></tr></table></body></html>`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, studentClass, board, preferredTime, message, parentName } = body;

    if (!name || !email || !phone || !studentClass || !board || !preferredTime) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    // Run submissions and emails concurrently
    await Promise.allSettled([
      submitDemoBooking({
        studentName: String(name).trim(),
        parentName: String(parentName || "").trim(),
        email: String(email).trim(),
        phoneNumber: String(phone).trim(),
        class: String(studentClass),
        board: String(board),
        preferredTime: String(preferredTime),
        message: String(message || "").trim(),
      }),
      transporter.sendMail({
        from: `Ambeshwari Classes <${GMAIL_USER}>`,
        to: email,
        subject: "Demo Class Request Received",
        html: userEmailHtml(String(name).trim()),
      }),
      transporter.sendMail({
        from: `Ambeshwari Classes <${GMAIL_USER}>`,
        to: GMAIL_USER,
        subject: "New Demo Class Booking",
        html: adminEmailHtml({
          name: String(name).trim(),
          parentName: String(parentName || "").trim(),
          email: String(email).trim(),
          phone: String(phone).trim(),
          studentClass: String(studentClass),
          board: String(board),
          preferredTime: String(preferredTime),
          message: String(message || "").trim(),
        }),
      })
    ]);

    return NextResponse.json({
      success: true,
      message: "Thank you! We've received your request. Ambeshwari Ma'am will get back to you soon.",
    });
  } catch (error) {
    console.error("Demo request API error:", error);
    return NextResponse.json(
      { success: false, error: "We're experiencing a temporary issue. Please try again shortly." },
      { status: 500 }
    );
  }
}
