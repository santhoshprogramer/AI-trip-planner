import React, { useState } from 'react';
import PlannerForm from './components/PlannerForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import { generateItinerary } from './services/geminiService';
import { UserPreferences, TripItinerary } from './types';
import { Plane } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'input' | 'loading' | 'results'>('input');
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (prefs: UserPreferences) => {
    setView('loading');
    setError(null);
    try {
      const data = await generateItinerary(prefs);
      setItinerary(data);
      setView('results');
    } catch (err) {
      console.error(err);
      setError("Failed to generate itinerary. Please try again later or adjust your request.");
      setView('input');
    }
  };

  const handleReset = () => {
    setView('input');
    setItinerary(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 bg-opacity-80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">WanderAI</span>
            </div>
            {view === 'results' && (
               <button onClick={handleReset} className="self-center text-sm font-medium text-slate-500 hover:text-indigo-600">
                 New Trip
               </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center justify-center">
            {error}
          </div>
        )}

        {view === 'input' && (
          <div className="animate-in fade-in duration-500">
             <PlannerForm onSubmit={handleFormSubmit} isLoading={false} />
          </div>
        )}

        {view === 'loading' && (
           <div className="flex flex-col items-center justify-center h-[60vh] animate-in fade-in duration-500">
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-indigo-600 w-8 h-8 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Crafting your perfect journey...</h2>
              <p className="text-slate-500 mt-2 max-w-md text-center">Our AI is analyzing thousands of data points to build your personalized day-by-day plan.</p>
           </div>
        )}

        {view === 'results' && itinerary && (
          <ItineraryDisplay itinerary={itinerary} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;
