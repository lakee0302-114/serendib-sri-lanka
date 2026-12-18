const nodemailer = require('nodemailer');

const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

const ADMIN_EMAIL = 'lakditha2008@gmail.com';
const ADMIN_UID = 'seylomAdminLakditha';
const FIREBASE_WEB_API_KEY = process.env.FIREBASE_WEB_API_KEY || 'AIzaSyBjBOfzJgnbz7Is5Wwu3SXMQ64QCZtuXFI';

function cleanText(val, maxLen, keepNewlines) {
  let str = String(val == null ? '' : val);
  str = keepNewlines
    ? str.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    : str.replace(/[\u0000-\u001F\u007F]/g, ' ');
  str = str.trim();
  return str.length > maxLen ? str.slice(0, maxLen) : str;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function verifyAdminToken(idToken) {
  if (!idToken) return false;
  const resp = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_WEB_API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    }
  );
  if (!resp.ok) return false;
  const data = await resp.json();
  const user = data && Array.isArray(data.users) ? data.users[0] : null;
  return Boolean(
    user &&
    user.localId === ADMIN_UID &&
    String(user.email || '').toLowerCase() === ADMIN_EMAIL &&
    user.emailVerified === true
  );
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const isAdmin = await verifyAdminToken(token).catch(() => false);
  if (!isAdmin) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  const smtpUser = process.env.ZOHO_SMTP_USER || 'travels@seylomlk.com';
  const smtpPass = process.env.ZOHO_SMTP_PASS || '';
  if (!smtpPass) {
    return res.status(500).json({ ok: false, error: 'Email service not configured' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const refCode = cleanText(body.refCode, 24, false);
  const name = cleanText(body.name, 120, false);
  const email = cleanText(body.email, 160, false);
  const month = cleanText(body.month, 12, false);
  const stopsLine = cleanText(body.stopsLine, 500, false);
  const customMessage = cleanText(body.message, 2500, true);
  const quotedPriceUsd = Number(body.quotedPriceUsd);
  const hasQuote = Number.isFinite(quotedPriceUsd) && quotedPriceUsd > 0 && quotedPriceUsd <= 100000;

  if (!/^SRD-[A-Z0-9]{6,10}$/.test(refCode) || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Invalid quote payload' });
  }

  const quoteFormatted = hasQuote ? `$${Math.round(quotedPriceUsd).toLocaleString('en-US')} USD` : '';
  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass }
  });

  const textBody = [
    `Ayubowan ${name},`,
    '',
    `Here is your official trip quotation from Seylom Travels & Tours for Reference ${refCode}${month ? ` (${month})` : ''}.`,
    stopsLine ? `Route: ${stopsLine}` : '',
    hasQuote ? `Quoted Package Price: ${quoteFormatted}` : '',
    '',
    customMessage || 'Please reply to this email if you would like to confirm or adjust any detail.',
    '',
    'Track your inquiry status anytime at: https://seylomlk.com/profile',
    '',
    'Warm regards,',
    'Seylom Travels & Tours',
    smtpUser
  ].filter(Boolean).join('\n');

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #faf8f4; border: 1px solid #e4ded2; border-radius: 12px; overflow: hidden; color: #1b2420;">
      <div style="background: #14362d; color: #f6f2e9; padding: 24px 28px;">
        <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #c7a260;">Seylom Travels &amp; Tours · Official Quote</div>
        <h1 style="margin: 8px 0 4px; font-size: 22px; font-weight: 600;">Ayubowan, ${escapeHtml(name)}</h1>
        <p style="margin: 0; font-size: 14px; color: #d6dfd9;">Reference <strong>${escapeHtml(refCode)}</strong>${month ? ` · ${escapeHtml(month)}` : ''}</p>
      </div>
      <div style="padding: 24px 28px; line-height: 1.6; font-size: 14px;">
        ${hasQuote ? `<div style="background: #ffffff; border: 1px solid #c7a260; border-radius: 10px; padding: 14px 18px; margin-bottom: 16px;"><div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #7a5d29;">Quoted Package Price</div><div style="font-size: 24px; font-weight: 700; color: #14362d; margin-top: 2px;">${escapeHtml(quoteFormatted)}</div></div>` : ''}
        ${stopsLine ? `<p style="margin: 0 0 12px;"><strong>Route:</strong> ${escapeHtml(stopsLine)}</p>` : ''}
        <div style="background: #ffffff; border: 1px solid #e4ded2; border-radius: 8px; padding: 16px; white-space: pre-wrap;">${escapeHtml(customMessage || 'Please reply to this email if you would like to confirm or adjust any detail.')}</div>
        <p style="margin: 18px 0 0; font-size: 13px; color: #4b5550;">You can track your inquiry status anytime at <a href="https://seylomlk.com/profile" style="color: #14362d;">seylomlk.com/profile</a> using reference <strong>${escapeHtml(refCode)}</strong>.</p>
      </div>
      <div style="background: #f0ebe1; padding: 14px 28px; font-size: 12px; color: #5b635f; border-top: 1px solid #e4ded2;">
        Seylom Travels &amp; Tours · <a href="mailto:${escapeHtml(smtpUser)}" style="color: #14362d;">${escapeHtml(smtpUser)}</a> · <a href="https://seylomlk.com" style="color: #14362d;">seylomlk.com</a>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Seylom Travels & Tours" <${smtpUser}>`,
      to: email,
      replyTo: smtpUser,
      subject: `Your Seylom Travels & Tours Quote — ${refCode}${hasQuote ? ` (${quoteFormatted})` : ''}`,
      text: textBody,
      html: htmlBody
    });
    return res.status(200).json({ ok: true, refCode });
  } catch (err) {
    console.error('Quote SMTP failed:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Failed to send quote email' });
  }
};
