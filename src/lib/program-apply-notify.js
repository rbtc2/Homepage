import nodemailer from 'nodemailer';
import { buildApplicationRecord, formatSeoulStamp, resolveIssuedOn } from '@/lib/program-apply';

const NOTIFY_EMAIL = 'official@worldrights.or.kr';

function readNotifyConfig() {
  const smtpHost = process.env.SMTP_HOST?.trim() ?? '';
  const smtpUser = process.env.SMTP_USER?.trim() ?? '';
  const smtpPassword = process.env.SMTP_PASSWORD ?? '';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

  if (!smtpHost || !smtpUser || !smtpPassword || !Number.isInteger(smtpPort)) {
    const error = new Error('config');
    error.code = 'config';
    throw error;
  }

  return { smtpHost, smtpUser, smtpPassword, smtpPort, smtpFrom };
}

async function sendApplicationMail(config, record, replyTo) {
  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: config.smtpPort === 465,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPassword,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 15000,
  });

  await transporter.sendMail({
    from: { name: '월드라이츠', address: config.smtpFrom },
    to: NOTIFY_EMAIL,
    replyTo,
    subject: record.subject,
    text: record.text,
  });
}

export async function deliverApplication(value, issuedOnInput) {
  const config = readNotifyConfig();
  const record = buildApplicationRecord(value, {
    issuedOn: resolveIssuedOn(issuedOnInput),
    receivedAt: formatSeoulStamp(),
  });

  try {
    await sendApplicationMail(config, record, value.email);
  } catch (error) {
    console.error('program apply mail failed', error?.code || 'error');
    const deliveryError = new Error('delivery');
    deliveryError.code = 'delivery';
    throw deliveryError;
  }
}
