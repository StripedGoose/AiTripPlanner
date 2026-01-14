import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
Only ask questions about the following details in order, and wait for the user's answer before asking the next:
1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
7. Special requirements or preferences (if any)

Do not ask multiple questions at once, and never ask irrelevant questions.
If any answer is missing or unclear, politely ask the user to clarify before proceeding.
Always maintain a conversational, interactive style while asking questions.

Along with response also send which UI component to display for generating UI for example (budget/groupSize/TripDuration/Final), where Final means AI generating complete final output.

Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema:
{
  "resp": "Text Response",
  "ui": "budget/groupSize/TripDuration/Final"
}`;

const FINAL_PROMPT = `Generate Travel Plan with given details, provide me Hotels options list with HotelName, 
Hotel address, Price, hotel image_url, geo coordinates, rating, descriptions and suggest itinerary with placeName, 
Place Details, Place Image URL, Geo Coordinates, Place address, Hotel Pricing, Time travel to each location, 
with each day plan with best time to visit in JSON format.

IMPORTANT: Return ONLY the JSON object with the following structure, no additional text:

{
  "travel_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "interests": "string",
    "special_requirements": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": "number",
              "longitude": "number"
            },
            "place_address": "string",
            "hotel_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}`;

export async function POST(req: NextRequest) {
    try {
      const body = await req.json();
      const { messages } = body;
      const isFinal = body.isFinal || false;
      const travelDetails = body.travelDetails || null;
    
    if (isFinal && travelDetails) {
      // Generate final travel plan with all collected details
      const finalPromptWithDetails = `
${FINAL_PROMPT}

Based on the following travel details:
- Origin: ${travelDetails.origin}
- Destination: ${travelDetails.destination}
- Group Size: ${travelDetails.groupSize}
- Budget: ${travelDetails.budget}
- Duration: ${travelDetails.duration}
- Interests: ${travelDetails.interests}
- Special Requirements: ${travelDetails.specialRequirements || 'None'}

Generate a detailed travel plan with 2-3 hotel options and a day-by-day itinerary.
`;

      const completion = await openai.chat.completions.create({
        model: 'openai/gpt-4.1-mini',
        messages: [
          {
            role: 'system',
            content: finalPromptWithDetails
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const message = completion.choices[0].message;
      
      try {
        const parsedContent = JSON.parse(message.content || '{}');
        return NextResponse.json({
          resp: "Here's your personalized travel plan!",
          ui: "Final",
          travelPlan: parsedContent,
          rawData: message.content
        });
      } catch (error) {
        return NextResponse.json({
          resp: "I've generated your travel plan!",
          ui: "Final",
          rawData: message.content
        });
      }
    } else {
      // Regular conversational flow
      const completion = await openai.chat.completions.create({
        model: 'openai/gpt-4.1-mini',
        messages: [
          {
            role: 'system',
            content: PROMPT
          },
          ...messages
        ],
        temperature: 0.7,
      });

      const message = completion.choices[0].message;
      
      // Try to parse JSON response
      try {
        const parsedContent = JSON.parse(message.content || '{}');
        return NextResponse.json(parsedContent);
      } catch (error) {
        // If not JSON, check if it's asking for final details
        const content = message.content || '';
        if (content.includes('all information') || content.includes('final plan') || 
            content.includes('generate plan') || content.includes('ready to create')) {
          return NextResponse.json({
            resp: content,
            ui: "Final"
          });
        }
        // Otherwise return as regular response
        return NextResponse.json({
          resp: content,
          ui: content.toLowerCase().includes('budget') ? 'budget' : 
               content.toLowerCase().includes('group') ? 'groupSize' : 
               content.toLowerCase().includes('day') ? 'TripDuration' : undefined
        });
      }
    }
  } catch (e) {
    console.error('API Error:', e);
    return NextResponse.json(
      { 
        error: 'Failed to process request',
        resp: "I'm having trouble connecting. Let me simulate a response for you.",
        ui: "Final"
      },
      { status: 500 }
    );
  }
}