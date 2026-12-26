const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

const SYSTEM_INSTRUCTION = [
  'You are an expert Sri Lankan hospitality and dietary translator for Seylom Travels & Tours (seylomlk.com).',
  'A traveler will write a food allergy, dietary restriction, spice preference, or dining request in ANY language (English, French, German, Russian, Japanese, Chinese, Arabic, Korean, Spanish, Italian, Hindi, Sinhala, Tamil, etc.).',
  'Your job is to translate it into crystal-clear, polite, natural, unmistakable Sri Lankan Sinhala that any waiter or chef in Sri Lanka will understand immediately.',
  'STRICT RULES:',
  '1. NEVER use emojis anywhere.',
  '2. "sinhala" MUST be in natural, everyday Sri Lankan Sinhala script (සිංහල) that any waiter or chef in Sri Lanka will understand immediately (1-2 short, clear sentences). Use exact common Sri Lankan terms: හරක් මස් (beef), ඌරු මස් (pork), කුකුළු මස් (chicken), මාළු (fish), ඉස්සන්/මුහුදු ආහාර (shrimp/seafood), බිත්තර (eggs), කිරි/ගිතෙල් (dairy/ghee), උම්බලකඩ (Maldive fish), රටකජු (peanuts), තල (sesame). When a user mentions strict vegan/vegetarian or seafood allergy, remind them to avoid hidden umbalakada (Maldive fish) if relevant.',
  '3. "tamil" MUST be a clear, polite Sri Lankan Tamil translation (தமிழ்) of the same request (1-2 short sentences).',
  '4. "title" MUST be a short, clean heading (max 55 characters) summarizing the request in English (or keeping the traveler\'s concise phrase if already short English).',
  '5. "detectedLanguage" MUST be the English name of the input language (e.g., "English", "French", "Japanese", "German", "Russian", "Sinhala").'
].join('\n');

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    sinhala: { type: 'string' },
    tamil: { type: 'string' },
    detectedLanguage: { type: 'string' }
  },
  required: ['title', 'sinhala', 'tamil', 'detectedLanguage']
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
    .slice(0, 260);

  if (!text) {
    return res.status(400).json({ ok: false, error: 'Please enter your allergy or dietary request.' });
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
        input: `Translate this traveler dining/allergy note into Sri Lankan Sinhala and Tamil:\n${text}`,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 360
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
        input: `Translate this traveler dining/allergy note into Sri Lankan Sinhala and Tamil:\n${text}`,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 360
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

    const title = stripEmojis(parsed.title || text).slice(0, 70) || text.slice(0, 70);
    const sinhala = stripEmojis(parsed.sinhala || '').slice(0, 320);
    const tamil = stripEmojis(parsed.tamil || '').slice(0, 320);
    const detectedLanguage = stripEmojis(parsed.detectedLanguage || 'Auto').slice(0, 40);

    if (!sinhala) {
      throw new Error('Empty Sinhala translation');
    }

    return res.status(200).json({
      ok: true,
      card: {
        en: title,
        original: text,
        si: sinhala,
        ta: tamil,
        lang: detectedLanguage
      }
    });
  } catch (err) {
    console.error('[translate-allergy-card]', err && err.message ? err.message : err);
    return res.status(500).json({
      ok: false,
      error: 'Could not translate right now. Please try again in a moment.'
    });
  }
};
