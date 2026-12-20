import nodemailer from 'nodemailer';
import {
  buildApplicationRecord,
  formatSeoulStamp,
  quoteAttachmentName,
  resolveIssuedOn,
} from '@/lib/program-apply';

const MAX_QUOTE_PDF_BYTES = 3_500_000;

const NOTIFY_EMAIL = 'official@worldrights.or.kr';

export function ensureNotifyConfig() {
  return readNotifyConfig();
}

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

export function readQuotePdf(input) {
  if (typeof input !== 'string') return null;
  const cleaned = input.replace(/\s/g, '');
  if (!cleaned || cleaned.length > Math.ceil(MAX_QUOTE_PDF_BYTES * 4 / 3) + 4) return null;
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) return null;
  const pdf = Buffer.from(cleaned, 'base64');
  if (pdf.length < 8 || pdf.length > MAX_QUOTE_PDF_BYTES) return null;
  if (pdf.subarray(0, 5).toString('ascii') !== '%PDF-') return null;
  return pdf;
}

function createTransport(config) {
  return nodemailer.createTransport({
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
}

async function sendApplicationMail(config, record, replyTo, quotePdf, filename) {
  const transporter = createTransport(config);

  await transporter.sendMail({
    from: { name: '월드라이츠', address: config.smtpFrom },
    to: NOTIFY_EMAIL,
    replyTo,
    subject: record.subject,
    text: `${record.text}\n\n견적서 PDF를 첨부했습니다.`,
    attachments: [
      {
        filename,
        content: quotePdf,
        contentType: 'application/pdf',
      },
    ],
  });
}

export async function deliverCollaborationProposal({ subject, text }) {
  const config = readNotifyConfig();
  const transporter = createTransport(config);

  try {
    await transporter.sendMail({
      from: { name: '월드라이츠', address: config.smtpFrom },
      to: NOTIFY_EMAIL,
      subject,
      text,
    });
  } catch (error) {
    console.error('collaboration proposal mail failed', error?.code || 'error');
    const deliveryError = new Error('delivery');
    deliveryError.code = 'delivery';
    throw deliveryError;
  }
}

export async function deliverProgramInquiry({ subject, text, replyTo }) {
  const config = readNotifyConfig();
  const transporter = createTransport(config);

  try {
    await transporter.sendMail({
      from: { name: '월드라이츠', address: config.smtpFrom },
      to: NOTIFY_EMAIL,
      replyTo,
      subject,
      text,
    });
  } catch (error) {
    console.error('program inquiry mail failed', error?.code || 'error');
    const deliveryError = new Error('delivery');
    deliveryError.code = 'delivery';
    throw deliveryError;
  }
}

export async function deliverApplication(value, issuedOnInput, quotePdf, rules) {
  const config = readNotifyConfig();
  const issuedOn = resolveIssuedOn(issuedOnInput);
  const record = buildApplicationRecord(value, {
    issuedOn,
    receivedAt: formatSeoulStamp(),
    rules,
  });

  try {
    await sendApplicationMail(config, record, value.email, quotePdf, quoteAttachmentName(issuedOn));
  } catch (error) {
    console.error('program apply mail failed', error?.code || 'error');
    const deliveryError = new Error('delivery');
    deliveryError.code = 'delivery';
    throw deliveryError;
  }
}
