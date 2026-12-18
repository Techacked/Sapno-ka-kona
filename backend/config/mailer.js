import nodemailer from "nodemailer";

let transporter = null;

const isSmtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const getTransporter = () => {
  if (!isSmtpConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

export const sendEmail = async ({ to, subject, html, text }) => {
  const from = process.env.EMAIL_FROM || "Sapnon Ka Kona <info@sapnonkakona.com>";
  const mailTransporter = getTransporter();

  if (!mailTransporter) {
    console.log(`[Email skipped - SMTP not configured] To: ${to} | Subject: ${subject}`);
    return { sent: false, reason: "smtp_not_configured" };
  }

  try {
    const info = await mailTransporter.sendMail({
      from,
      to,
      subject,
      text,
      html,
    });
    return { sent: true, messageId: info.messageId };
  } catch (err) {
    console.error("[Email error]", err.message);
    return { sent: false, reason: err.message };
  }
};
