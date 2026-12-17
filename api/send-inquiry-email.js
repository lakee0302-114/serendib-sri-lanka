const nodemailer = require('nodemailer');

const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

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

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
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
  const summary = cleanText(body.summary, 6000, true);
  const travelerOrigin = cleanText(body.origin, 120, false);
  const notes = cleanText(body.notes, 1000, true);

  if (!/^SRD-[A-Z0-9]{6,10}$/.test(refCode) || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Invalid inquiry payload' });
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const customerText = [
    `Ayubowan ${name},`,
    '',
    'Thank you for planning your Sri Lanka journey with Seylom Travels & Tours!',
    `We have received your trip request (Reference: ${refCode}). Below is a copy of your trip summary:`,
    '',
    summary || 'Custom Sri Lanka Route',
    travelerOrigin ? `\nTravelling from: ${travelerOrigin}` : '',
    notes ? `Your notes: ${notes}` : '',
    '',
    'Our travel specialists will review your itinerary and reply within 24 hours.',
    `If you would like to make any updates, simply reply to this email or write to ${smtpUser}.`,
    '',
    'Warm regards,',
    'Seylom Travels & Tours',
    'https://seylomlk.com'
  ].filter(Boolean).join('\n');

  const customerHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #faf8f4; border: 1px solid #e4ded2; border-radius: 12px; overflow: hidden; color: #1b2420;">
      <div style="background: #14362d; color: #f6f2e9; padding: 24px 28px;">
        <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #c7a260;">Seylom Travels &amp; Tours · Sri Lanka</div>
        <h1 style="margin: 8px 0 4px; font-size: 22px; font-weight: 600;">Ayubowan, ${escapeHtml(name)}</h1>
        <p style="margin: 0; font-size: 14px; color: #d6dfd9;">Your trip request has been received · Reference <strong>${escapeHtml(refCode)}</strong></p>
      </div>
      <div style="padding: 24px 28px; line-height: 1.6; font-size: 14px;">
        <p style="margin-top: 0;">Thank you for planning your Sri Lanka journey with <strong>Seylom Travels &amp; Tours</strong>. Here is a copy of your trip summary:</p>
        <pre style="background: #ffffff; border: 1px solid #e4ded2; border-radius: 8px; padding: 16px; white-space: pre-wrap; font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; line-height: 1.55; color: #1b2420;">${escapeHtml(summary || 'Custom Sri Lanka Route')}</pre>
        ${travelerOrigin ? `<p style="margin: 12px 0 4px;"><strong>Travelling from:</strong> ${escapeHtml(travelerOrigin)}</p>` : ''}
        ${notes ? `<p style="margin: 4px 0 12px;"><strong>Your notes:</strong> ${escapeHtml(notes)}</p>` : ''}
        <p style="margin: 18px 0 0;">Our travel specialists will review your itinerary and reply within <strong>24 hours</strong>. To update any detail, simply reply directly to this email.</p>
      </div>
      <div style="background: #f0ebe1; padding: 14px 28px; font-size: 12px; color: #5b635f; border-top: 1px solid #e4ded2;">
        Seylom Travels &amp; Tours · <a href="mailto:${escapeHtml(smtpUser)}" style="color: #14362d;">${escapeHtml(smtpUser)}</a> · <a href="https://seylomlk.com" style="color: #14362d;">seylomlk.com</a>
      </div>
    </div>
  `;

  const ownerText = [
    `New Seylom Trip Inquiry — ${refCode}`,
    `Customer: ${name} <${email}>`,
    travelerOrigin ? `Origin: ${travelerOrigin}` : '',
    notes ? `Notes: ${notes}` : '',
    '',
    summary || 'Custom Sri Lanka Route'
  ].filter(Boolean).join('\n');

  try {
    await Promise.all([
      transporter.sendMail({
        from: `"Seylom Travels & Tours" <${smtpUser}>`,
        to: email,
        replyTo: smtpUser,
        subject: `Your Seylom Travels & Tours Trip Request (${refCode})`,
        text: customerText,
        html: customerHtml
      }),
      transporter.sendMail({
        from: `"Seylom Travels & Tours" <${smtpUser}>`,
        to: smtpUser,
        replyTo: email,
        subject: `New Trip Inquiry — ${refCode} (${name})`,
        text: ownerText
      })
    ]);
    return res.status(200).json({ ok: true, refCode });
  } catch (err) {
    console.error('SMTP send failed:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Failed to send email' });
  }
};
