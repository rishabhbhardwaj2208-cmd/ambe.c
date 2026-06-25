const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const nodemailer = require("nodemailer");

initializeApp();

const GMAIL_USER = "rishabhbhardwaj.2208@gmail.com";
const GMAIL_PASS = "mnrl zfkh pyqe pygu";
const ADMIN_EMAIL = GMAIL_USER;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(value) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

function resolveSubmitterEmail(data) {
  return normalizeEmail(data?.email || data?.userEmail || "");
}

async function sendMail({ to, subject, text, html }) {
  const recipient = normalizeEmail(to);
  if (!EMAIL_REGEX.test(recipient)) {
    throw new Error(`Invalid recipient email: ${to}`);
  }

  await transporter.sendMail({
    from: `Ambeshwari Classes <${GMAIL_USER}>`,
    to: recipient,
    subject,
    text,
    html,
  });

  console.log(`Email sent to submitter: ${recipient} — ${subject}`);
}

function formatDemoBookingDetails(data) {
  return [
    `Student Name: ${data.studentName || "N/A"}`,
    `Parent Name: ${data.parentName || "N/A"}`,
    `Email: ${data.email || "N/A"}`,
    `Phone: ${data.phoneNumber || "N/A"}`,
    `Class: ${data.class || "N/A"}`,
    `Board: ${data.board || "N/A"}`,
    `Preferred Time: ${data.preferredTime || "N/A"}`,
    `Message: ${data.message || "None"}`,
  ].join("\n");
}

function formatContactMessageDetails(data) {
  return [
    `Name: ${data.name || "N/A"}`,
    `Email: ${data.email || "N/A"}`,
    `Phone: ${data.phoneNumber || "N/A"}`,
    `Message: ${data.message || "None"}`,
  ].join("\n");
}

exports.onDemoBookingCreated = onDocumentCreated(
  "demoBookings/{bookingId}",
  async (event) => {
    const data = event.data?.data();
    const submitterEmail = resolveSubmitterEmail(data);

    if (!submitterEmail || !data?.studentName) {
      console.error("Demo booking missing required email or studentName.", data);
      return;
    }

    const userSubject = "Demo Class Request Received";
    const userText = `Hi ${data.studentName},\n\nThank you for scheduling a demo class. We have received your request and will contact you shortly to confirm your slot.`;

    await sendMail({
      to: submitterEmail,
      subject: userSubject,
      text: userText,
      html: `<p>Hi ${data.studentName},</p><p>Thank you for scheduling a demo class. We have received your request and will contact you shortly to confirm your slot.</p>`,
    });

    await sendMail({
      to: ADMIN_EMAIL,
      subject: "New Demo Class Booking",
      text: `A new demo class request was submitted:\n\n${formatDemoBookingDetails(data)}`,
      html: `<p>A new demo class request was submitted:</p><pre>${formatDemoBookingDetails(data)}</pre>`,
    });
  }
);

exports.onContactMessageCreated = onDocumentCreated(
  "contactMessages/{messageId}",
  async (event) => {
    const data = event.data?.data();
    const submitterEmail = resolveSubmitterEmail(data);

    if (!submitterEmail || !data?.name) {
      console.error("Contact message missing required email or name.", data);
      return;
    }

    const userSubject = "We Received Your Message";
    const userText = `Hi ${data.name},\n\nThank you for reaching out. We have received your message and will get back to you shortly.`;

    await sendMail({
      to: submitterEmail,
      subject: userSubject,
      text: userText,
      html: `<p>Hi ${data.name},</p><p>Thank you for reaching out. We have received your message and will get back to you shortly.</p>`,
    });

    await sendMail({
      to: ADMIN_EMAIL,
      subject: "New Contact Form Message",
      text: `A new contact form message was submitted:\n\n${formatContactMessageDetails(data)}`,
      html: `<p>A new contact form message was submitted:</p><pre>${formatContactMessageDetails(data)}</pre>`,
    });
  }
);
