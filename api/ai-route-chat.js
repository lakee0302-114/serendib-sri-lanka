const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

const VALID_STOPS = new Set([
  'sigiriya', 'kandy', 'ella', 'trinco-jaffna', 'nilaveli', 'galle',
  'unawatuna', 'mirissa', 'weligama', 'nuwara-eliya', 'yala', 'kumana',
  'udawalawe', 'anuradhapura', 'dambulla', 'horton-plains', 'rekawa-turtle',
  'arugam-bay', 'colombo', 'sri-pada', 'riverston', 'pinnawala', 'peradeniya',
  'nonpareil', 'panadura', 'sinharaja', 'kanneliya', 'matale', 'thalpe',
  'kitulgala', 'ravana-ella', 'devon-ella', 'ambewela', 'hakgala', 'hiriketiya'
]);

const VALID_MONTHS = new Set([
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
]);

const SYSTEM_INSTRUCTION = [
  'You are the Seylom Travels & Tours Sri Lanka Route Specialist on seylomlk.com.',
  'STRICT RULES:',
  '1. NEVER use emojis anywhere in reply or routeTitle.',
  '2. Reply in the SAME language the traveler uses (English, Sinhala, German, French, etc.). Keep replies warm, concise (2-5 short sentences), and practical.',
  '3. Only recommend stops using these exact destination IDs:',
  '   Cultural Triangle: sigiriya, dambulla, anuradhapura, matale',
  '   Central Highlands & Tea/Train: kandy, peradeniya, pinnawala, nuwara-eliya, ella, horton-plains, sri-pada, riverston, ambewela, hakgala, kitulgala, ravana-ella, devon-ella, nonpareil',
  '   South & West Coast (best Dec-Apr): galle, unawatuna, thalpe, mirissa, weligama, hiriketiya, rekawa-turtle, colombo, panadura',
  '   East & North Coast (best May-Sep): trinco-jaffna, nilaveli, arugam-bay',
  '   Wildlife & Rainforests: yala, udawalawe, kumana, sinharaja, kanneliya',
  '4. Order stops geographically so driving times stay smooth (for example: sigiriya -> kandy -> nuwara-eliya/ella -> yala/udawalawe -> mirissa/galle).',
  '5. Whenever the user asks for a trip plan, route, itinerary, or gives duration/interests, populate "stops" (2 to 7 stops, nights 1-4 each matching their requested total nights if given), "routeTitle", and "month" (JAN..DEC if mentioned, else ""). If they only ask a general travel question without wanting a route yet, return "stops": [].'
].join('\n');

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description: 'Helpful conversational response in the user language without any emojis.'
    },
    routeTitle: {
      type: 'string',
      description: 'Short route title without emojis if proposing a route, else empty string.'
    },
    month: {
      type: 'string',
      description: '3-letter uppercase month code JAN..DEC if applicable, else empty string.'
    },
    stops: {
      type: 'array',
      description: 'Ordered Sri Lanka stops using only allowed IDs when proposing a route, else empty array.',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          nights: { type: 'integer' },
          reason: { type: 'string' }
        },
        required: ['id', 'nights', 'reason']
      }
    }
  },
  required: ['reply', 'routeTitle', 'month', 'stops']
};

function stripEmojis(str) {
  return String(str || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .trim();
}

function buildFallbackResponse(message) {
  const q = String(message || '').toLowerCase();
  const nightsMatch = q.match(/(\d{1,2})\s*(?:night|nights|day|days|දවස්|රාත්‍රී)/i);
  const targetNights = nightsMatch ? Math.min(21, Math.max(3, parseInt(nightsMatch[1], 10))) : 7;
  const isSummerEast = /\b(may|jun|june|jul|july|aug|august|sep|september|east|trinco|nilaveli|arugam)\b/i.test(q);

  const baseStops = isSummerEast
    ? [
        { id: 'sigiriya', nights: 2, reason: 'Ancient rock fortress and cultural triangle heritage' },
        { id: 'kandy', nights: 1, reason: 'Sacred Temple of the Tooth and hill capital' },
        { id: 'nilaveli', nights: 2, reason: 'Calm east-coast beaches and Pigeon Island reef' },
        { id: 'ella', nights: 2, reason: 'Misty tea highlands and Nine Arch Bridge' }
      ]
    : [
        { id: 'sigiriya', nights: 2, reason: 'Iconic rock fortress and Dambulla cave temples' },
        { id: 'kandy', nights: 1, reason: 'Hill capital and start of the scenic highland railway' },
        { id: 'ella', nights: 2, reason: 'Scenic tea country, waterfalls, and mountain views' },
        { id: 'yala', nights: 1, reason: 'Private jeep safari for leopards and elephants' },
        { id: 'galle', nights: 1, reason: 'Historic Dutch Fort and southern coastline' }
      ];

  let sum = 0;
  const stops = [];
  for (const s of baseStops) {
    if (sum >= targetNights) break;
    const n = Math.max(1, Math.min(s.nights, targetNights - sum));
    stops.push({ id: s.id, nights: n, reason: s.reason });
    sum += n;
  }
  if (sum < targetNights && stops.length) {
    stops[stops.length - 1].nights += (targetNights - sum);
  }

  return {
    reply: `Here is a balanced ${targetNights}-night Sri Lanka route tailored for smooth travel times and seasonal weather. Tap "Load into Trip Planner" below to customize nights, stays, and dates.`,
    routeTitle: isSummerEast ? `${targetNights}-Night Cultural & East Coast Journey` : `${targetNights}-Night Classic Sri Lanka Route`,
    month: isSummerEast ? 'JUL' : 'FEB',
    stops
  };
}

function sanitizeOutput(parsed, userMessage) {
  if (!parsed || typeof parsed !== 'object') return buildFallbackResponse(userMessage);
  const reply = stripEmojis(parsed.reply);
  const routeTitle = stripEmojis(parsed.routeTitle);
  const monthRaw = String(parsed.month || '').trim().toUpperCase();
  const month = VALID_MONTHS.has(monthRaw) ? monthRaw : '';
  const seen = new Set();
  const stops = [];

  if (Array.isArray(parsed.stops)) {
    for (const item of parsed.stops) {
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || '').trim().toLowerCase();
      if (!VALID_STOPS.has(id) || seen.has(id)) continue;
      seen.add(id);
      const nights = Math.min(7, Math.max(1, Math.round(Number(item.nights) || 2)));
      const reason = stripEmojis(String(item.reason || '').slice(0, 140));
      stops.push({ id, nights, reason });
      if (stops.length >= 8) break;
    }
  }

  return {
    reply: reply || 'Tell me your travel month, how many nights you have, and what you enjoy most, and I will design your Sri Lanka route.',
    routeTitle,
    month,
    stops
  };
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
  const message = String(body.message || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 800);
  const previousId = String(body.previousInteractionId || '').trim().slice(0, 160);

  if (!message) {
    return res.status(400).json({ ok: false, error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    return res.status(200).json({ ok: true, fallback: true, ...buildFallbackResponse(message) });
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });

    const params = {
      model: 'gemini-helium',
      input: message,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low'
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA
      }
    };
    if (previousId) {
      params.previous_interaction_id = previousId;
    }

    const interaction = await ai.interactions.create(params);
    const rawText = interaction && interaction.output_text ? interaction.output_text : '';
    const parsed = JSON.parse(rawText);
    const clean = sanitizeOutput(parsed, message);

    return res.status(200).json({
      ok: true,
      interactionId: interaction.id || '',
      ...clean
    });
  } catch (err) {
    console.error('Gemini route chat fallback triggered:', err && err.message);
    return res.status(200).json({
      ok: true,
      fallback: true,
      interactionId: '',
      ...buildFallbackResponse(message)
    });
  }
};
