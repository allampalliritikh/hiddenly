const nodemailer = require("nodemailer");

const isEmailConfigured = () =>
  Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );

const getTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === "465",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Sends an email if SMTP is configured via env vars.
// Falls back to logging the content to the server
// console in development, so the reset flow is fully
// testable before real email credentials exist.
const sendEmail = async ({ to, subject, html }) => {
  if (!isEmailConfigured()) {
    console.log(
      "\n📧 [DEV EMAIL FALLBACK — SMTP not configured]"
    );
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(html);
    console.log(
      "Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env to send real emails.\n"
    );

    return { delivered: false, devFallback: true };
  }

  const transporter = getTransporter();

  await transporter.sendMail({
    from:
      process.env.SMTP_FROM ||
      `"Hiddenly" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });

  return { delivered: true, devFallback: false };
};

module.exports = { sendEmail, isEmailConfigured };