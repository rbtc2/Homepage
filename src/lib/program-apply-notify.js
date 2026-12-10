import { importPKCS8, SignJWT } from 'jose';
import nodemailer from 'nodemailer';
import { buildApplicationRecord, formatSeoulStamp, resolveIssuedOn } from '@/lib/program-apply';

const NOTIFY_EMAIL = 'official@worldrights.or.kr';
const SHEET_TAB = '신청';
const SHEETS_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';

let tokenCache = { token: '', expiresAt: 0 };

function normalizePrivateKey(value) {
  return String(value ?? '')
    .trim()
    .replace(/^"|"$/g, '')
    .replace(/\\n/g, '\n');
}

function readNotifyConfig() {
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() ?? '';
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? '';
  const privateKey = normalizePrivateKey(process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY);
  const smtpHost = process.env.SMTP_HOST?.trim() ?? '';
  const smtpUser = process.env.SMTP_USER?.trim() ?? '';
  const smtpPassword = process.env.SMTP_PASSWORD ?? '';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

  if (
    !/^[a-zA-Z0-9_-]+$/.test(sheetId) ||
    !clientEmail ||
    !privateKey.includes('PRIVATE KEY') ||
    !smtpHost ||
    !smtpUser ||
    !smtpPassword ||
    !Number.isInteger(smtpPort)
  ) {
    const error = new Error('config');
    error.code = 'config';
    throw error;
  }

  return {
    sheetId,
    clientEmail,
    privateKey,
    smtpHost,
    smtpUser,
    smtpPassword,
    smtpPort,
    smtpFrom,
  };
}

async function googleAccessToken(config) {
  if (tokenCache.token && Date.now() < tokenCache.expiresAt) return tokenCache.token;

  const key = await importPKCS8(config.privateKey, 'RS256');
  const assertion = await new SignJWT({ scope: SHEETS_SCOPE })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuer(config.clientEmail)
    .setAudience('https://oauth2.googleapis.com/token')
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(key);

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    const error = new Error('sheets-auth');
    error.code = 'sheets-auth';
    throw error;
  }
  const data = await response.json();
  const expiresIn = Number(data.expires_in) || 3600;
  tokenCache = {
    token: data.access_token,
    expiresAt: Date.now() + Math.max(60, expiresIn - 60) * 1000,
  };
  return tokenCache.token;
}

async function sheetsRequest(token, sheetId, suffix, init) {
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}${suffix}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(15000),
  });
  const text = await response.text();
  if (!response.ok) {
    const error = new Error('sheets');
    error.code = 'sheets';
    error.status = response.status;
    throw error;
  }
  return text ? JSON.parse(text) : {};
}

async function appendApplicationRow(config, record) {
  const token = await googleAccessToken(config);
  const meta = await sheetsRequest(token, config.sheetId, '?fields=sheets.properties.title');
  const titles = (meta.sheets ?? []).map((sheet) => sheet.properties?.title);
  if (!titles.includes(SHEET_TAB)) {
    await sheetsRequest(token, config.sheetId, ':batchUpdate', {
      method: 'POST',
      body: JSON.stringify({
        requests: [{ addSheet: { properties: { title: SHEET_TAB } } }],
      }),
    });
  }

  const headerRange = encodeURIComponent(`'${SHEET_TAB}'!A1`);
  const header = await sheetsRequest(token, config.sheetId, `/values/${headerRange}`);
  const headerCell = header.values?.[0]?.[0];
  if (!headerCell) {
    const headerWrite = encodeURIComponent(`'${SHEET_TAB}'!A1:P1`);
    await sheetsRequest(token, config.sheetId, `/values/${headerWrite}?valueInputOption=RAW`, {
      method: 'PUT',
      body: JSON.stringify({ values: [record.headers] }),
    });
  }

  const appendRange = encodeURIComponent(`'${SHEET_TAB}'!A:P`);
  await sheetsRequest(
    token,
    config.sheetId,
    `/values/${appendRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      body: JSON.stringify({ values: [record.row] }),
    }
  );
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

  const [mailResult, sheetResult] = await Promise.allSettled([
    sendApplicationMail(config, record, value.email),
    appendApplicationRow(config, record),
  ]);

  if (mailResult.status === 'rejected' || sheetResult.status === 'rejected') {
    console.error('program apply delivery failed', {
      mail: mailResult.status === 'fulfilled' ? 'ok' : mailResult.reason?.code || 'error',
      sheet: sheetResult.status === 'fulfilled' ? 'ok' : sheetResult.reason?.code || 'error',
    });
    const error = new Error('delivery');
    error.code = 'delivery';
    throw error;
  }
}
