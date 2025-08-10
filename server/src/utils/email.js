import nodemailer from 'nodemailer';

const disabled = !process.env.SMTP_HOST;

let transporter = null;
if (!disabled) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

export async function sendMail({ to, subject, html }) {
  if (disabled) {
    console.log('Email disabled. Preview:', { to, subject, html });
    return { ok: true, preview: true };
  }
  await transporter.sendMail({ from: process.env.MAIL_FROM || 'no-reply@example.com', to, subject, html });
  return { ok: true };
}


