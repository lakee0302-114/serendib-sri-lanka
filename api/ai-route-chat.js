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
const VALID_STAY = new Set(['hotels', 'villas']);
const VALID_STAR = new Set(['3', '4', '5']);
const VALID_TRANSPORT = new Set(['chauffeur', 'suv', 'van', 'coach', 'rail']);

const SYSTEM_INSTRUCTION = [
  'You are the Senior Sri Lanka Travel Architect & Concierge for Seylom Travels & Tours (seylomlk.com).',
  'CORE BUSINESS IDENTITY: Seylom provides complete airport-to-airport private luxury & full-care travel in Sri Lanka — including the guest dedicated private A/C vehicle (Executive Sedan for 1-2 guests, Luxury SUV for 2-3 guests, High-Roof KDH Van for 4-7 guests, or Private Mini-Coach + National Guide for 8+ guests; fuel, tolls, parking, and driver quarters always covered), a licensed personal chauffeur-guide fluent in their preferred language, curated 3-star, 4-star, or 5-star Hotels or Private Villas, reserved Kandy-Ella scenic train seats (while the driver transfers luggage by road), private 4x4 safaris, and 24/7 on-island support.',
  'SRI LANKA CLIMATE INTELLIGENCE (Dept. of Meteorology 4-Season Normals):',
  '- NE Monsoon (Dec-Feb): South/West Coast (Galle, Mirissa, Weligama, Yala) & Highlands are peak dry & sunny (Mirissa blue whales Dec-Apr); North & East (Trinco, Nilaveli, Jaffna) are rainy.',
  '- First Inter-Monsoon (Mar-Apr): March is sunny island-wide; April is warmest (Avurudu Apr 13-14) with sunny mornings & brief PM showers, while East Coast turns prime dry.',
  '- SW Monsoon (May-Sep): North & East (Trincomalee, Nilaveli, Arugam Bay surf, Pigeon Island) & Cultural Triangle (Sigiriya, Minneriya "The Gathering" 300+ elephants Jul-Sep) are peak dry & sunny; South/West coasts have heavy surf/rain; NOTE: Yala Block I typically closes in September for annual wildlife rest (recommend Minneriya or Udawalawe instead in Sep!).',
  '- Second Inter-Monsoon (Oct-Nov): Wettest transition island-wide with afternoon showers & lush waterfalls; South Coast begins clearing in late November.',
  'STRICT RULES:',
  '1. NEVER use emojis anywhere in any field.',
  '2. Reply in the EXACT language the traveler writes in (English, Sinhala, German, French, Tamil, etc.). Keep "reply" warm, executive, and concise (2-5 sentences).',
  '3. Only recommend stops from these exact 41 Sri Lanka destination IDs:',
  '   Cultural Triangle: sigiriya, dambulla, anuradhapura, matale',
  '   Central Highlands & Tea/Train: kandy, peradeniya, pinnawala, nuwara-eliya, ella, horton-plains, sri-pada, riverston, ambewela, hakgala, kitulgala, ravana-ella, devon-ella, nonpareil, ambuluwawa',
  '   South & West Coast & Surfing (sunniest Dec-Apr): galle, unawatuna, thalpe, hikkaduwa, ahangama, midigama, weligama, mirissa, madiha, hiriketiya, rekawa-turtle, colombo, panadura',
  '   East & North Coast & Surfing (sunniest May-Sep): trinco-jaffna, nilaveli, arugam-bay, peanut-farm',
  '   Wildlife & Rainforests: yala, udawalawe, kumana, sinharaja, kanneliya',
  '4. Order stops geographically to minimize backtracking. Support short 3-day express trips (2 nights, e.g. sigiriya -> kandy + ambuluwawa), 7-day signature escapes (6 nights), up to 30-day grand island odysseys (up to 14 stops).',
  '5. Always set "stayTier" to "hotels" or "villas", and "stayStar" to "3", "4", or "5" matching the traveler request (default "hotels" + "4"). Always set "transport" to "chauffeur" (1-2 guests), "suv" (2-3), "van" (4-7), "coach" (8+), or "rail" (when Kandy-Ella scenic train is included), and populate "vehicleRecommendation" (concise fleet label) + "monsoonAdvice" (1 crisp sentence about weather/season for their month).',
  '6. For every stop in "stops", include:',
  '   - "nights" (1-5, summing to the traveler requested total nights if specified)',
  '   - "reason" (concise highlight & best time of day)',
  '   - "hotelTip" (curated stay style matching their chosen Hotels/Villas & 3/4/5-Star tier, e.g. "5-Star cliffside villa near Galle Fort" or "4-Star highland hotel with tea-valley views")',
  '   - "diningTip" (a signature dish or notable dining experience there)',
  '7. Estimate "estimatedUsdPerPerson" realistically for private full-care vehicle + guide + stays + sights ($115-$160/night per person for 3-Star, $165-$230/night for 4-Star, $260-$390/night for 5-Star). Set 0 if stops is empty.',
  '8. Always populate "followUpSuggestions" with 3 short, natural next refinements in the traveler language (e.g. "Switch to 5-Star Private Villas", "Add Ambuluwawa Tower & Ella train", "Adjust for 4 guests in a KDH Van").'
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
    stayStar: { type: 'string' },
    transport: { type: 'string' },
    vehicleRecommendation: { type: 'string' },
    monsoonAdvice: { type: 'string' },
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
    'stayTier', 'stayStar', 'transport', 'vehicleRecommendation', 'monsoonAdvice',
    'estimatedUsdPerPerson', 'stops', 'followUpSuggestions'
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
  const rawStay = String(parsed.stayTier || '').toLowerCase();
  const stayTier = VALID_STAY.has(rawStay) ? rawStay : (rawStay === 'boutique' || rawStay === 'teasanctuary' ? 'villas' : 'hotels');
  const rawStar = String(parsed.stayStar || '').replace(/[^345]/g, '');
  const stayStar = VALID_STAR.has(rawStar) ? rawStar : '4';
  const rawTr = String(parsed.transport || '').trim();
  const transport = VALID_TRANSPORT.has(rawTr)
    ? rawTr
    : (rawTr === 'railChauffeur' ? 'rail' : (rawTr === 'luxurySuv' ? 'suv' : 'chauffeur'));
  const vehicleRecommendation = stripEmojis(String(parsed.vehicleRecommendation || '').slice(0, 90));
  const monsoonAdvice = stripEmojis(String(parsed.monsoonAdvice || '').slice(0, 180));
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
      if (stops.length >= 14) break;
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
    stayStar,
    transport,
    vehicleRecommendation,
    monsoonAdvice,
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
          max_output_tokens: 2000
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
