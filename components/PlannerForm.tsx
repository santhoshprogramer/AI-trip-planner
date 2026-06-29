import React, { useState } from 'react';
import { UserPreferences, INTEREST_OPTIONS } from '../types';
import { MapPin, Calendar, Wallet, Users, Heart, PenTool, Sparkles, Navigation } from 'lucide-react';

interface PlannerFormProps {
  onSubmit: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

const PlannerForm: React.FC<PlannerFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserPreferences>({
    destination: '',
    specificLocations: '',
    startDate: '',
    endDate: '',
    budget: 'Moderate',
    travelStyle: 'Couple',
    interests: [],
    notes: ''
  });

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-indigo-600" />
          Plan Your Dream Trip
        </h2>
        <p className="text-slate-500 mt-2">Tell us where you want to go, and our AI will handle the rest.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Destination Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-500" /> Primary Destination
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 placeholder-slate-400"
              placeholder="e.g., Kyoto, Japan or Amalfi Coast, Italy"
              value={formData.destination}
              onChange={e => setFormData({ ...formData, destination: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-indigo-500" /> Specific Places to Include (Optional)
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 placeholder-slate-400"
              placeholder="e.g., Shirakawa-go, specific temples, small villages, or landmarks"
              value={formData.specificLocations || ''}
              onChange={e => setFormData({ ...formData, specificLocations: e.target.value })}
            />
            <p className="text-xs text-slate-400 ml-1">Add any small towns, villages, or specific sights you don't want to miss.</p>
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" /> Start Date
            </label>
            <input
              type="date"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700"
              value={formData.startDate}
              onChange={e => setFormData({ ...formData, startDate: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" /> End Date
            </label>
            <input
              type="date"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700"
              value={formData.endDate}
              onChange={e => setFormData({ ...formData, endDate: e.target.value })}
            />
          </div>
        </div>

        {/* Style & Budget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-indigo-500" /> Budget
            </label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 bg-white"
              value={formData.budget}
              onChange={e => setFormData({ ...formData, budget: e.target.value as any })}
            >
              <option value="Budget">Budget Friendly ($)</option>
              <option value="Moderate">Moderate ($$)</option>
              <option value="Luxury">Luxury ($$$)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-500" /> Travel Style
            </label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 bg-white"
              value={formData.travelStyle}
              onChange={e => setFormData({ ...formData, travelStyle: e.target.value as any })}
            >
              <option value="Solo">Solo Traveler</option>
              <option value="Couple">Couple / Romantic</option>
              <option value="Family">Family with Kids</option>
              <option value="Group">Group of Friends</option>
              <option value="Business">Business</option>
            </select>
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Heart className="w-4 h-4 text-indigo-500" /> Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map(interest => (
              <button
                type="button"
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  formData.interests.includes(interest)
                    ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
            <PenTool className="w-4 h-4 text-indigo-500" /> Additional Notes
          </label>
          <textarea
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 placeholder-slate-400"
            rows={3}
            placeholder="Accessibility needs, dietary restrictions, pace of travel..."
            value={formData.notes}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2
            ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'}
          `}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Itinerary...
            </>
          ) : (
            <>
              Generate My Trip
              <Sparkles className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PlannerForm;