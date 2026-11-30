import nodemailer from "nodemailer";
import {
  buildEmailHtml,
  buildEmailText,
  getEmailCopy,
  type EmailKind,
} from "@/lib/emailTemplate";
import { SITE_NAME } from "@/lib/site";

type AccountEmail = { to: string; name: string; url: string; locale?: string };

async function sendAccountEmail(kind: EmailKind, { to, name, url, locale }: AccountEmail) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn(`${kind} email not sent: GMAIL_USER or GMAIL_APP_PASSWORD is missing`);
    return false;
  }

  const { copy, ttl } = getEmailCopy(kind, locale);

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"${SITE_NAME}" <${user}>`,
    replyTo: user,
    to,
    subject: copy.subject,
    text: buildEmailText({ copy, name, url, ttl }),
    html: buildEmailHtml({ copy, name, url, ttl }),
  });

  return true;
}

export function sendPasswordResetEmail(email: AccountEmail) {
  return sendAccountEmail("reset", email);
}

export function sendVerificationEmail(email: AccountEmail) {
  return sendAccountEmail("verify", email);
}
