import { GoogleGenAI, Type } from "@google/genai";
import { TripItinerary, UserPreferences } from "../types";

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateItinerary = async (prefs: UserPreferences): Promise<TripItinerary> => {
  const prompt = `
    Plan a detailed day-by-day trip itinerary for ${prefs.destination}.
    ${prefs.specificLocations ? `Focus on including these specific locations, towns, villages, or landmarks: ${prefs.specificLocations}.` : ''}
    Dates: ${prefs.startDate} to ${prefs.endDate}.
    Budget Level: ${prefs.budget}.
    Travel Style: ${prefs.travelStyle}.
    Interests: ${prefs.interests.join(", ")}.
    Additional Notes: ${prefs.notes || "None"}.

    Create a realistic schedule. Provide specific hotel and restaurant recommendations that match the budget.
    Include estimated costs for activities and hotels in the local currency or USD (specify in currency field).
    CRITICAL: Provide accurate GPS coordinates (latitude and longitude) for EVERY activity, hotel, and restaurant.
    Ensure the JSON structure is strictly followed.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tripTitle: { type: Type.STRING, description: "A catchy title for the trip" },
          summary: { type: Type.STRING, description: "A brief summary of the trip experience" },
          currency: { type: Type.STRING, description: "Currency code e.g. USD, EUR, JPY" },
          totalEstimatedCost: { type: Type.NUMBER, description: "Total estimated cost per person excluding flights" },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.INTEGER },
                date: { type: Type.STRING, description: "YYYY-MM-DD" },
                theme: { type: Type.STRING, description: "Main theme of the day" },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      time: { type: Type.STRING, description: "e.g., 09:00 - 11:00" },
                      location: { type: Type.STRING },
                      coordinates: {
                        type: Type.OBJECT,
                        properties: {
                          lat: { type: Type.NUMBER },
                          lng: { type: Type.NUMBER }
                        },
                        required: ["lat", "lng"]
                      },
                      cost: { type: Type.NUMBER, description: "Cost per person" },
                      notes: { type: Type.STRING },
                      type: { type: Type.STRING, description: "One of: sightseeing, food, adventure, relax, shopping, other" }
                    },
                    required: ["name", "time", "location", "cost", "coordinates"]
                  }
                },
                hotel: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    price: { type: Type.NUMBER, description: "Price per night" },
                    rating: { type: Type.NUMBER, description: "Star rating 1-5" },
                    address: { type: Type.STRING },
                    coordinates: {
                      type: Type.OBJECT,
                      properties: {
                        lat: { type: Type.NUMBER },
                        lng: { type: Type.NUMBER }
                      },
                      required: ["lat", "lng"]
                    },
                  },
                  required: ["name", "price", "rating", "coordinates"]
                },
                restaurants: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      cuisine: { type: Type.STRING },
                      priceLevel: { type: Type.STRING, description: "Low, Medium, or High" },
                      coordinates: {
                        type: Type.OBJECT,
                        properties: {
                          lat: { type: Type.NUMBER },
                          lng: { type: Type.NUMBER }
                        },
                        required: ["lat", "lng"]
                      },
                    },
                    required: ["name", "cuisine", "priceLevel", "coordinates"]
                  }
                },
                transport: { type: Type.STRING, description: "Recommended transport for the day" },
                packing_tips: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "Specific packing items relevant to the day's weather or activities"
                }
              },
              required: ["day", "activities", "hotel", "restaurants", "transport", "packing_tips"]
            }
          }
        },
        required: ["tripTitle", "summary", "currency", "totalEstimatedCost", "days"]
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as TripItinerary;
  } else {
    throw new Error("Failed to generate itinerary");
  }
};