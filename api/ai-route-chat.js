const ALLOWED_ORIGINS = new Set([
  'https://seylomlk.com',
  'https://www.seylomlk.com',
  'https://seylom-travels-tours.web.app',
  'https://seylom-travels-tours.firebaseapp.com'
]);

const FIREBASE_WEB_API_KEY = process.env.FIREBASE_WEB_API_KEY || 'AIzaSyBjBOfzJgnbz7Is5Wwu3SXMQ64QCZtuXFI';

async function verifySignedInToken(idToken) {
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
  return Boolean(user && user.localId);
}

const VALID_STOPS = new Set([
  'sigiriya', 'kandy', 'ella', 'trinco-jaffna', 'nilaveli', 'galle',
  'unawatuna', 'mirissa', 'weligama', 'nuwara-eliya', 'yala', 'kumana',
  'udawalawe', 'anuradhapura', 'dambulla', 'horton-plains', 'rekawa-turtle',
  'arugam-bay', 'colombo', 'sri-pada', 'riverston', 'pinnawala', 'peradeniya',
  'nonpareil', 'panadura', 'sinharaja', 'kanneliya', 'matale', 'thalpe',
  'kitulgala', 'ravana-ella', 'devon-ella', 'ambewela', 'hakgala', 'hiriketiya',
  'ahangama', 'midigama', 'hikkaduwa', 'peanut-farm', 'madiha', 'ambuluwawa'
]);

const VALID_MONTHS = new Set([
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
]);

const VALID_PACE = new Set(['relaxed', 'balanced', 'explorer']);
const VALID_STAY = new Set(['hotels', 'boutique', 'teaSanctuary']);
const VALID_TRANSPORT = new Set(['chauffeur', 'railChauffeur', 'luxurySuv']);

const SYSTEM_INSTRUCTION = [
  'You are the Senior Sri Lanka Host & Travel Architect for Seylom Travels & Tours (seylomlk.com).',
  'CORE BUSINESS IDENTITY: Seylom provides complete end-to-end private care from Bandaranaike Airport (CMB) arrival to departure — including the guest dedicated private A/C vehicle (Sedan, SUV, High-Roof KDH Van, or Mini-Coach with fuel, tolls, and driver quarters covered), a licensed personal chauffeur-guide, handpicked hotel/villa bookings, reserved Kandy-Ella train seats (with the driver transferring heavy luggage by road), private 4x4 wildlife safaris, and 24/7 on-island care. Naturally reassure guests that our team handles all vehicles, guides, and logistics.',
  'STRICT RULES:',
  '1. NEVER use emojis anywhere in any field.',
  '2. Reply in the EXACT language the traveler writes in (English, Sinhala, German, French, Tamil, etc.). Keep "reply" warm, expert, and concise (2-5 sentences).',
  '3. Only recommend stops from these exact 40 Sri Lanka destination IDs:',
  '   Cultural Triangle: sigiriya, dambulla, anuradhapura, matale',
  '   Central Highlands & Tea/Train: kandy, peradeniya, pinnawala, nuwara-eliya, ella, horton-plains, sri-pada, riverston, ambewela, hakgala, kitulgala, ravana-ella, devon-ella, nonpareil, ambuluwawa',
  '   South & West Coast & Surfing (sunniest Nov-Apr): galle, unawatuna, thalpe, hikkaduwa, ahangama, midigama, weligama, mirissa, madiha, hiriketiya, rekawa-turtle, colombo, panadura',
  '   East & North Coast & Surfing (sunniest May-Oct): trinco-jaffna, nilaveli, arugam-bay, peanut-farm',
  '   Wildlife & Rainforests: yala, udawalawe, kumana, sinharaja, kanneliya',
  '4. Order stops geographically to minimize backtracking (e.g., sigiriya -> kandy -> nuwara-eliya/ella -> yala/udawalawe -> mirissa/hiriketiya -> galle -> colombo). Note when the Kandy-to-Ella scenic hill train fits naturally (set transport="railChauffeur").',
  '5. For every stop in "stops", include:',
  '   - "nights" (1-5, summing to the traveler requested total nights if specified)',
  '   - "reason" (concise highlight & best time of day)',
  '   - "hotelTip" (a real, well-known hotel/villa style or property in that area matching their budget/tier)',
  '   - "diningTip" (a signature dish or notable dining spot there)',
  '6. Estimate "estimatedUsdPerPerson" realistically for private transport + stays + sights in Sri Lanka (roughly $130-$180/night per person for classic hotels, $220-$340/night for boutique/luxury). Set 0 if stops is empty.',
  '7. Always populate "followUpSuggestions" with 3 short, natural next questions or refinements in the traveler language (e.g. "Add a wildlife safari in Udawalawe", "Upgrade to boutique villas", "Adjust to 9 nights").'
].join('\n');

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string' },
    routeTitle: { type: 'string' },
    month: { type: 'string' },
    travelers: { type: 'integer' },
    pace: { type: 'string' },
    stayTier: { type: 'string' },
    transport: { type: 'string' },
    estimatedUsdPerPerson: { type: 'integer' },
    stops: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          nights: { type: 'integer' },
          reason: { type: 'string' },
          hotelTip: { type: 'string' },
          diningTip: { type: 'string' }
        },
        required: ['id', 'nights', 'reason', 'hotelTip', 'diningTip']
      }
    },
    followUpSuggestions: {
      type: 'array',
      items: { type: 'string' }
    }
  },
  required: [
    'reply', 'routeTitle', 'month', 'travelers', 'pace',
    'stayTier', 'transport', 'estimatedUsdPerPerson', 'stops', 'followUpSuggestions'
  ]
};

function stripEmojis(str) {
  return String(str || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .trim();
}

function buildFallbackResponse(message) {
  const q = String(message || '').toLowerCase();
  const nightsMatch = q.match(/(\d{1,2})\s*(?:night|nights|day|days|n\b|දවස්|රාත්‍රී)/i);
  const targetNights = nightsMatch ? Math.min(21, Math.max(3, parseInt(nightsMatch[1], 10))) : 7;
  const isSummerEast = /\b(may|jun|june|jul|july|aug|august|sep|september|east|trinco|nilaveli|arugam)\b/i.test(q);
  const isLuxury = /\b(luxury|boutique|honeymoon|villa|5-star)\b/i.test(q);

  const baseStops = isSummerEast
    ? [
        { id: 'sigiriya', nights: 2, reason: 'Sunrise climb at Sigiriya Rock Fortress & Dambulla caves', hotelTip: 'Water Garden Sigiriya or Aliya Resort', diningTip: 'Traditional clay-pot village rice & curry' },
        { id: 'kandy', nights: 1, reason: 'Evening ceremony at Temple of the Tooth & lake walk', hotelTip: 'The Kandy House or Cinnamon Citadel', diningTip: 'Royal Bar & Hotel historic courtyard dining' },
        { id: 'nilaveli', nights: 2, reason: 'Calm turquoise east-coast waters & Pigeon Island snorkeling', hotelTip: 'Jungle Beach by Uga or Trinco Blu', diningTip: 'Fresh Jaffna-style crab curry by the beach' },
        { id: 'ella', nights: 2, reason: 'Scenic hill-country train, Nine Arch Bridge & Little Adams Peak', hotelTip: '98 Acres Resort or EKHO Ella', diningTip: 'Cafe Chill kottu & Ceylon highland tea' }
      ]
    : [
        { id: 'sigiriya', nights: 2, reason: 'Ancient Lion Rock Fortress & Pidurangala sunset', hotelTip: 'Jetwing Vil Uyana or Cinnamon Lodge', diningTip: 'Authentic rural kamatha Sri Lankan feast' },
        { id: 'kandy', nights: 1, reason: 'Sacred Temple of the Tooth & morning highland train departure', hotelTip: 'Kings Pavilion or Earls Regency', diningTip: 'Empire Cafe beside the temple square' },
        { id: 'ella', nights: 2, reason: 'Iconic tea-country rail arrival, Ravana Falls & mountain ridges', hotelTip: '98 Acres Resort or Mountain Heavens', diningTip: 'Cafe Chill Ella wood-fired specialties' },
        { id: 'yala', nights: 1, reason: 'Dawn private jeep safari for leopards, elephants & sloth bears', hotelTip: 'Cinnamon Wild Yala or Chena Huts', diningTip: 'Outdoor bush-style grilled seafood dinner' },
        { id: 'galle', nights: 1, reason: 'UNESCO Dutch Fort ramparts, boutiques & southern beaches', hotelTip: 'Galle Fort Hotel or Jetwing Lighthouse', diningTip: 'The Tuna & The Crab inside Dutch Hospital' }
      ];

  let sum = 0;
  const stops = [];
  for (const s of baseStops) {
    if (sum >= targetNights) break;
    const n = Math.max(1, Math.min(s.nights, targetNights - sum));
    stops.push({ ...s, nights: n });
    sum += n;
  }
  if (sum < targetNights && stops.length) {
    stops[stops.length - 1].nights += (targetNights - sum);
  }

  const perNightRate = isLuxury ? 245 : 155;
  return {
    reply: `Here is a curated ${targetNights}-night Sri Lanka itinerary paced for smooth overland transfers and prime regional weather. You can adjust nights on any stop below or load the full plan directly into the Trip Planner.`,
    routeTitle: isSummerEast ? `${targetNights}-Night Cultural & East Coast Journey` : `${targetNights}-Night Classic Sri Lanka Signature`,
    month: isSummerEast ? 'JUL' : 'FEB',
    travelers: /\bfamily\b/i.test(q) ? 4 : 2,
    pace: targetNights >= 9 ? 'relaxed' : 'balanced',
    stayTier: isLuxury ? 'boutique' : 'hotels',
    transport: 'railChauffeur',
    estimatedUsdPerPerson: targetNights * perNightRate,
    stops,
    followUpSuggestions: [
      'Upgrade stays to luxury boutique villas',
      'Swap beach stop to Mirissa or Hiriketiya',
      'Extend this trip by 2 more nights'
    ]
  };
}

function sanitizeOutput(parsed, userMessage) {
  if (!parsed || typeof parsed !== 'object') return buildFallbackResponse(userMessage);
  const reply = stripEmojis(parsed.reply);
  const routeTitle = stripEmojis(parsed.routeTitle);
  const monthRaw = String(parsed.month || '').trim().toUpperCase();
  const month = VALID_MONTHS.has(monthRaw) ? monthRaw : '';
  const travelersNum = Number(parsed.travelers);
  const travelers = Number.isFinite(travelersNum) && travelersNum >= 1 && travelersNum <= 30 ? Math.round(travelersNum) : 0;
  const pace = VALID_PACE.has(parsed.pace) ? parsed.pace : '';
  const stayTier = VALID_STAY.has(parsed.stayTier) ? parsed.stayTier : '';
  const transport = VALID_TRANSPORT.has(parsed.transport) ? parsed.transport : '';
  const estNum = Number(parsed.estimatedUsdPerPerson);
  const estimatedUsdPerPerson = Number.isFinite(estNum) && estNum >= 0 && estNum <= 50000 ? Math.round(estNum) : 0;

  const seen = new Set();
  const stops = [];
  if (Array.isArray(parsed.stops)) {
    for (const item of parsed.stops) {
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || '').trim().toLowerCase();
      if (!VALID_STOPS.has(id) || seen.has(id)) continue;
      seen.add(id);
      const nights = Math.min(7, Math.max(1, Math.round(Number(item.nights) || 2)));
      const reason = stripEmojis(String(item.reason || '').slice(0, 150));
      const hotelTip = stripEmojis(String(item.hotelTip || '').slice(0, 110));
      const diningTip = stripEmojis(String(item.diningTip || '').slice(0, 110));
      stops.push({ id, nights, reason, hotelTip, diningTip });
      if (stops.length >= 9) break;
    }
  }

  const followUpSuggestions = [];
  if (Array.isArray(parsed.followUpSuggestions)) {
    for (const s of parsed.followUpSuggestions) {
      const clean = stripEmojis(String(s || '').slice(0, 90));
      if (clean && followUpSuggestions.length < 3) followUpSuggestions.push(clean);
    }
  }

  return {
    reply: reply || 'Tell me your travel month, how many nights you have, and what you enjoy most, and I will design your Sri Lanka route.',
    routeTitle,
    month,
    travelers,
    pace,
    stayTier,
    transport,
    estimatedUsdPerPerson,
    stops,
    followUpSuggestions
  };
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
  const isSignedIn = await verifySignedInToken(token).catch(() => false);
  if (!isSignedIn) {
    return res.status(401).json({ ok: false, error: 'Please sign in to use Seylom Route Chat.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const message = String(body.message || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 900);
  const previousId = String(body.previousInteractionId || '').trim().slice(0, 160);
  const currentStops = Array.isArray(body.currentStops)
    ? body.currentStops
        .filter((s) => s && VALID_STOPS.has(String(s.id || '').toLowerCase()))
        .slice(0, 10)
        .map((s) => `${String(s.id).toLowerCase()}(${Math.min(7, Math.max(1, Number(s.nights) || 2))}N)`)
        .join(' -> ')
    : '';

  if (!message) {
    return res.status(400).json({ ok: false, error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    return res.status(200).json({ ok: true, fallback: true, ...buildFallbackResponse(message) });
  }

  const contextualInput = currentStops
    ? `[Current draft route in planner: ${currentStops}]\nTraveler message: ${message}`
    : message;

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });

    const runChat = async (modelName, usePrevId) => {
      const params = {
        model: modelName,
        input: contextualInput,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 1400
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA
        }
      };
      if (usePrevId && previousId) {
        params.previous_interaction_id = previousId;
      }
      return ai.interactions.create(params);
    };

    let interaction;
    try {
      interaction = await runChat('gemini-2.5-flash', true);
    } catch (e1) {
      if (previousId) {
        try {
          interaction = await runChat('gemini-2.5-flash', false);
        } catch (e2) {
          interaction = await runChat('gemini-3.5-flash-lite', false);
        }
      } else {
        interaction = await runChat('gemini-3.5-flash-lite', false);
      }
    }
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
