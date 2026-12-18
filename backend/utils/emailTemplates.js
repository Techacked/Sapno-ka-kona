export const buildBookingConfirmationEmail = (booking) => ({
  subject: "Consultation Request Received – Sapnon Ka Kona",
  text: `Hi ${booking.name}, thank you for booking a consultation with Sapnon Ka Kona on ${booking.preferredDate} at ${booking.preferredTime}. Our team will confirm shortly.`,
  html: `
    <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: auto;">
      <h2 style="color: #4f46e5;">Thank you, ${booking.name}!</h2>
      <p>We have received your consultation booking request at <strong>Sapnon Ka Kona</strong>.</p>
      <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding:8px; border-bottom:1px solid #eee;"><strong>Date</strong></td><td style="padding:8px; border-bottom:1px solid #eee;">${booking.preferredDate}</td></tr>
        <tr><td style="padding:8px; border-bottom:1px solid #eee;"><strong>Time</strong></td><td style="padding:8px; border-bottom:1px solid #eee;">${booking.preferredTime}</td></tr>
        <tr><td style="padding:8px; border-bottom:1px solid #eee;"><strong>Property Type</strong></td><td style="padding:8px; border-bottom:1px solid #eee;">${booking.propertyType || "Not specified"}</td></tr>
        <tr><td style="padding:8px; border-bottom:1px solid #eee;"><strong>Status</strong></td><td style="padding:8px; border-bottom:1px solid #eee;">Pending Confirmation</td></tr>
      </table>
      <p>Our design team will contact you shortly on <strong>${booking.phone}</strong>.</p>
      <p style="color:#666; font-size:12px;">Sapnon Ka Kona – Transform Your Space. Redefine Your Style.</p>
    </div>
  `,
});

export const buildAdminNotificationEmail = (title, details = {}) => {
  const rows = Object.entries(details)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 8px; border-bottom:1px solid #eee;"><strong>${k}</strong></td><td style="padding:6px 8px; border-bottom:1px solid #eee;">${String(v)}</td></tr>`
    )
    .join("");
  return {
    subject: `[Sapnon Ka Kona] ${title}`,
    text: `${title}\n${Object.entries(details)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: auto;">
        <h3 style="color: #4f46e5;">${title}</h3>
        <table style="width:100%; border-collapse: collapse;">${rows}</table>
      </div>
    `,
  };
};

export const buildPasswordResetEmail = (name, resetUrl) => ({
  subject: "Reset Your Password – Sapnon Ka Kona",
  text: `Hi ${name}, click the link to reset your password (valid for 30 minutes): ${resetUrl}`,
  html: `
    <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: auto;">
      <h2 style="color: #4f46e5;">Password Reset Request</h2>
      <p>Hi ${name},</p>
      <p>We received a request to reset your Sapnon Ka Kona account password. This link expires in 30 minutes.</p>
      <p style="margin: 24px 0;">
        <a href="${resetUrl}" style="background:#4f46e5; color:#fff; padding:12px 24px; text-decoration:none; border-radius:8px; display:inline-block;">
          Reset Password
        </a>
      </p>
      <p style="color:#666; font-size:12px;">If you did not request this, you can safely ignore this email.</p>
    </div>
  `,
});

export const buildEnquiryAckEmail = (name, typeLabel = "enquiry") => ({
  subject: `We Received Your ${typeLabel} – Sapnon Ka Kona`,
  text: `Hi ${name || "there"}, thank you for reaching out to Sapnon Ka Kona. Our team will get back to you soon.`,
  html: `
    <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: auto;">
      <h2 style="color: #4f46e5;">Thank you for contacting Sapnon Ka Kona!</h2>
      <p>Hi ${name || "there"},</p>
      <p>We have received your ${typeLabel}. Our interior design experts will review it and reach out shortly.</p>
      <p style="color:#666; font-size:12px;">Sapnon Ka Kona – Transform Your Space. Redefine Your Style.</p>
    </div>
  `,
});
