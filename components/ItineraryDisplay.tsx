import React, { useState } from 'react';
import { TripItinerary } from '../types';
import DayTimeline from './DayTimeline';
import BudgetOverview from './BudgetOverview';
import TripMap from './TripMap';
import { Map, PieChart, Download, ArrowLeft, Calendar, MapPin } from 'lucide-react';

interface ItineraryDisplayProps {
  itinerary: TripItinerary;
  onReset: () => void;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary, onReset }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'map' | 'budget'>('timeline');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const currentDayPlan = itinerary.days.find(d => d.day === selectedDay) || itinerary.days[0];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <button 
          onClick={onReset}
          className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full backdrop-blur-sm transition-all"
          title="Plan new trip"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h1 className="text-3xl md:text-5xl font-bold mb-4 relative z-10">{itinerary.tripTitle}</h1>
        <p className="text-indigo-100 text-lg md:text-xl max-w-2xl relative z-10 font-light leading-relaxed">
          {itinerary.summary}
        </p>
        
        <div className="flex flex-wrap gap-4 mt-8 relative z-10">
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium border border-white/20">
            {itinerary.days.length} Days
          </div>
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium border border-white/20">
             Est. {itinerary.currency} {itinerary.totalEstimatedCost}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm border border-slate-100 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'timeline' 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-4 h-4 mr-2" /> Timeline
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'map' 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <MapPin className="w-4 h-4 mr-2" /> Map View
          </button>
          <button
            onClick={() => setActiveTab('budget')}
            className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'budget' 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <PieChart className="w-4 h-4 mr-2" /> Budget
          </button>
        </div>

        <button 
          onClick={handlePrint}
          className="hidden sm:flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors gap-2"
        >
          <Download className="w-4 h-4" /> Save PDF
        </button>
      </div>

      {/* Day Selector (Only for Map and Timeline) */}
      {(activeTab === 'map') && (
        <div className="flex overflow-x-auto pb-4 mb-2 gap-2 scrollbar-hide">
          {itinerary.days.map((day) => (
            <button
              key={day.day}
              onClick={() => {
                setSelectedDay(day.day);
                setHighlightedId(null);
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedDay === day.day
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Day {day.day}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="min-h-[500px]">
        {activeTab === 'timeline' ? (
          <div className="space-y-8 max-w-4xl mx-auto">
            {itinerary.days.map((day) => (
              <DayTimeline key={day.day} dayPlan={day} currency={itinerary.currency} />
            ))}
          </div>
        ) : activeTab === 'map' ? (
           <div className="animate-in fade-in duration-300 h-[calc(100vh-300px)] min-h-[600px] rounded-2xl overflow-hidden shadow-sm border border-slate-200 relative bg-white">
              <TripMap 
                  dayPlan={currentDayPlan} 
                  highlightedId={highlightedId}
                  onMarkerClick={setHighlightedId}
              />
           </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <BudgetOverview itinerary={itinerary} />
          </div>
        )}
      </div>
      
      <div className="text-center mt-12 mb-8 text-slate-400 text-sm">
        <p>AI-generated itinerary. Prices and availability are subject to change.</p>
      </div>
    </div>
  );
};

export default ItineraryDisplay;