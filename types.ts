export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Activity {
  name: string;
  time: string;
  location: string;
  coordinates: Coordinates;
  cost: number;
  notes: string;
  type?: 'sightseeing' | 'food' | 'adventure' | 'relax' | 'shopping' | 'other';
}

export interface Hotel {
  name: string;
  price: number;
  rating: number;
  address?: string;
  coordinates: Coordinates;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  priceLevel: 'Low' | 'Medium' | 'High';
  coordinates: Coordinates;
}

export interface DayPlan {
  day: number;
  date?: string;
  theme?: string;
  activities: Activity[];
  hotel: Hotel;
  restaurants: Restaurant[];
  transport: string;
  packing_tips: string[];
}

export interface TripItinerary {
  tripTitle: string;
  summary: string;
  currency: string;
  totalEstimatedCost: number;
  days: DayPlan[];
}

export interface UserPreferences {
  destination: string;
  specificLocations?: string;
  startDate: string;
  endDate: string;
  budget: 'Budget' | 'Moderate' | 'Luxury';
  travelStyle: 'Solo' | 'Couple' | 'Family' | 'Group' | 'Business';
  interests: string[];
  notes?: string;
}

export const INTEREST_OPTIONS = [
  "Adventure", "Nature", "Food & Drink", "History", "Culture", 
  "Art", "Shopping", "Nightlife", "Relaxation", "Photography"
];