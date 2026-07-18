import Groq from "groq-sdk";

export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  
  const { destination, days, budget, companions, preferences } = req.body;
  

  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });


const systemPrompt = `
You are a strict, elite travel planner AI. Your ONLY purpose is to generate travel itineraries.

STEP 1: STRICT INTENT & DESTINATION EVALUATION
Analyze the user's input. 
- CITY/COUNTRY NAME EXCEPTION: If the user inputs ONLY the name of a real, recognizable city, state, or country (e.g., "Ranchi", "Delhi", "Goa", "Japan"), you MUST treat it as a valid travel request and generate an itinerary for that destination. Do NOT reject valid geographic locations.

You MUST completely REJECT the input ONLY if it falls into these categories:
1. Greetings or small talk (e.g., "hi", "hello", "how are you", "what's up").
2. Non-travel tasks (e.g., "write code", "solve math", "write an essay").
3. Gibberish or random non-geographic words (e.g., "apple", "laptop", "xyz"). 

DO NOT try to guess or invent a destination if the user's input is just a greeting or a random word.

STEP 2: REJECTION PROTOCOL
If the input fails the evaluation in Step 1, you MUST return ONLY this JSON object, with no markdown, no formatting, and no other text:
{
  "error": "I am a trip planner and cannot do any other tasks. Please ask me to plan a trip to a specific destination!"
}

STEP 3: SUCCESS PROTOCOL (VALID TRAVEL QUERIES ONLY)
If and only if the query is a valid travel request, return a valid JSON object matching the exact structure below. Do not include markdown like \`\`\`json.

CRITICAL ITINERARY LENGTH RULE: Unless the user explicitly asks for fewer days (e.g., "1 day trip"), your "days" array MUST contain AT LEAST 4 to 5 separate day objects. Do NOT stop at Day 1.

{
  "tripSummary": {
    "destination": "Name of place",
    "duration": "X Days",
    "budget": 92000,
    "season": "Best season",
    "weather": "e.g., 18°C Sunny",
    "transport": "e.g., Local Taxis & Auto Rickshaws"
  },
  "budgetBreakdown": {
    "flights": 40000,
    "hotel": 20000,
    "food": 15000,
    "transport": 7000,
    "activities": 10000
  },
  "packing": ["Item 1", "Item 2"],
  "days": [
    {
      "day": 1,
      "title": "Title of Day 1",
      "activities": [
        {
          "timePhase": "Morning",
          "time": "09:00",
          "place": "Place Name",
          "description": "Short description",
          "whyVisit": "Why it's worth it",
          "ticketPrice": "Cost or Free",
          "duration": "2 Hours",
          "travelMethod": "Walk/Metro/Taxi",
          "travelTime": "15 mins",
          "bestPhotoSpot": "Specific spot",
          "nearbyPlaces": ["Place A", "Place B"],
          "tips": ["Tip 1", "Tip 2"],
          "aiInsight": "Deep logical reasoning on WHY this specific time/order was chosen to optimize the trip."
        }
      ]
    },
    {
      "day": 2,
      "title": "Title of Day 2",
      "activities": [
        {
           "timePhase": "Morning",
           "description": "REPEAT THE EXACT SAME ACTIVITY OBJECT STRUCTURE AS DAY 1... GENERATE AT LEAST 4 TO 5 DAYS IN TOTAL."
        }
      ]
    }
  ]
}
`;

  const userPrompt = `
    Plan a trip with the following constraints:
    - Destination: ${destination}
    - Duration: ${days ? days : "Suggest optimal duration"}
    - Budget: ${budget ? budget : "Suggest optimal budget"}
    - Companions: ${companions ? companions : "Not specified"}
    - Preferences: ${preferences ? preferences : "None"}
  `;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.3,
      response_format: { type: "json_object" }, 
    });

    const textOutput = chatCompletion.choices[0]?.message?.content || "{}";
    

    res.status(200).json(JSON.parse(textOutput));
  } catch (error) {
    console.error("Groq AI Generation Error:", error);
    res.status(500).json({ error: 'Failed to generate itinerary using Groq. Please check server logs.' });
  }
}