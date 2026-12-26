const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

const SYSTEM_INSTRUCTION = [
  'You are an expert Sri Lankan travel interpreter for Seylom Travels & Tours (seylomlk.com).',
  'A traveler will write a phrase, question, or sentence in ANY language (English, French, German, Russian, Japanese, Chinese, Arabic, Korean, Spanish, Italian, Hindi, Sinhala, Tamil, etc.).',
  'Convert it into natural, polite, everyday spoken Sri Lankan Sinhala and Sri Lankan Tamil, along with easy hyphenated English phonetic pronunciation guides.',
  'STRICT RULES:',
  '1. NEVER use emojis anywhere.',
  '2. "english": Clear, concise English meaning of the phrase (max 90 characters).',
  '3. "sinhala": Accurate, natural everyday spoken Sri Lankan Sinhala in Sinhala script (සිංහල) that directly translates the exact meaning (e.g. rent = කුලියට ගන්න, train station = දුම්රිය ස්ථානය, beach = වෙරළ, how much = කීයද). Ensure "sinhala" and "sinhalaSay" match word-for-word.',
  '4. "sinhalaSay": Easy-to-read hyphenated phonetic pronunciation of the Sinhala phrase for tourists (e.g. "may-ka kee-ya-da" or "du-ra-ka-tha-na-ya ko-he-da").',
  '5. "tamil": Natural polite spoken Sri Lankan Tamil in Tamil script (தமிழ்).',
  '6. "tamilSay": Easy-to-read hyphenated phonetic pronunciation of the Tamil phrase for tourists (e.g. "i-dhu ev-va-la-vu").',
  '7. "detectedLanguage": English name of the input language (e.g. "English", "French", "Japanese", "German").'
].join('\n');

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    english: { type: 'string' },
    sinhala: { type: 'string' },
    sinhalaSay: { type: 'string' },
    tamil: { type: 'string' },
    tamilSay: { type: 'string' },
    detectedLanguage: { type: 'string' }
  },
  required: ['english', 'sinhala', 'sinhalaSay', 'tamil', 'tamilSay', 'detectedLanguage']
};

function stripEmojis(str) {
  return String(str || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .trim();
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

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const text = String(body.text || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 240);

  if (!text) {
    return res.status(400).json({ ok: false, error: 'Please enter a phrase to translate.' });
  }

  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    return res.status(503).json({ ok: false, error: 'Translation service is temporarily unavailable.' });
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });

    let interaction;
    try {
      interaction = await ai.interactions.create({
        model: 'gemini-2.5-flash',
        input: `Convert this traveler phrase into spoken Sri Lankan Sinhala and Tamil with phonetic pronunciation:\n${text}`,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 400
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA
        }
      });
    } catch (_) {
      interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: `Convert this traveler phrase into spoken Sri Lankan Sinhala and Tamil with phonetic pronunciation:\n${text}`,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 400
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA
        }
      });
    }

    const rawText = interaction && interaction.output_text ? interaction.output_text : '';
    const parsed = JSON.parse(rawText);

    const english = stripEmojis(parsed.english || text).slice(0, 110) || text.slice(0, 110);
    const sinhala = stripEmojis(parsed.sinhala || '').slice(0, 280);
    const sinhalaSay = stripEmojis(parsed.sinhalaSay || '').slice(0, 220);
    const tamil = stripEmojis(parsed.tamil || '').slice(0, 280);
    const tamilSay = stripEmojis(parsed.tamilSay || '').slice(0, 220);
    const detectedLanguage = stripEmojis(parsed.detectedLanguage || 'Auto').slice(0, 40);

    if (!sinhala || !tamil) {
      throw new Error('Incomplete phrase translation');
    }

    return res.status(200).json({
      ok: true,
      phrase: {
        en: english,
        original: text,
        si: sinhala,
        siSay: sinhalaSay,
        ta: tamil,
        taSay: tamilSay,
        lang: detectedLanguage
      }
    });
  } catch (err) {
    console.error('[translate-phrase]', err && err.message ? err.message : err);
    return res.status(500).json({
      ok: false,
      error: 'Could not convert phrase right now. Please try again.'
    });
  }
};
