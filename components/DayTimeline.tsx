import React, { useEffect, useRef } from 'react';
import { DayPlan, Activity } from '../types';
import { Clock, MapPin, DollarSign, Bed, Utensils, Bus, ShoppingBag } from 'lucide-react';

interface DayTimelineProps {
  dayPlan: DayPlan;
  currency: string;
  highlightedId?: string | null;
  onItemClick?: (id: string) => void;
}

const ActivityItem: React.FC<{ 
  activity: Activity; 
  currency: string;
  id: string;
  isActive: boolean;
  onClick?: (id: string) => void;
}> = ({ activity, currency, id, isActive, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isActive]);

  return (
    <div 
      ref={ref}
      onClick={() => onClick && onClick(id)}
      className={`relative pl-8 pb-8 border-l-2 last:pb-0 last:border-l-0 transition-colors duration-300 ${
        isActive ? 'border-indigo-400' : 'border-indigo-100'
      }`}
    >
      <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ring-4 ring-white transition-colors duration-300 ${
        isActive ? 'bg-indigo-600 ring-indigo-100' : 'bg-indigo-400'
      }`} />
      
      <div className={`rounded-xl p-5 shadow-sm border transition-all duration-300 cursor-pointer ${
        isActive 
          ? 'bg-indigo-50 border-indigo-300 shadow-md transform scale-[1.01]' 
          : 'bg-white border-slate-100 hover:shadow-md hover:border-indigo-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h4 className={`text-lg font-bold ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>
            {activity.name}
          </h4>
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center text-indigo-600 font-medium bg-white/50 px-2 py-1 rounded">
              <Clock className="w-3 h-3 mr-1" /> {activity.time}
            </span>
            <span className="flex items-center text-slate-500 bg-slate-100 px-2 py-1 rounded">
              <DollarSign className="w-3 h-3 mr-1" /> {currency}{activity.cost}
            </span>
          </div>
        </div>
        
        <div className="flex items-start gap-2 text-slate-600 mb-3 text-sm">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" />
          <span className="truncate">{activity.location}</span>
        </div>

        {activity.notes && (
          <p className="text-slate-500 text-sm italic border-l-2 border-slate-200 pl-3">
            "{activity.notes}"
          </p>
        )}
      </div>
    </div>
  );
};

const DayTimeline: React.FC<DayTimelineProps> = ({ dayPlan, currency, highlightedId, onItemClick }) => {
  // Helpers for Refs (Hotel and Restaurants)
  const hotelRef = useRef<HTMLDivElement>(null);
  const restaurantRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Scroll logic for non-activity items
  useEffect(() => {
    if (highlightedId === 'hotel' && hotelRef.current) {
        hotelRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (highlightedId?.startsWith('restaurant-')) {
        const el = restaurantRefs.current.get(highlightedId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightedId]);

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <span className="bg-indigo-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg shadow-sm">
                {dayPlan.day}
              </span>
              {dayPlan.date ? new Date(dayPlan.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : `Day ${dayPlan.day}`}
            </h3>
            {dayPlan.theme && <p className="text-indigo-600 font-medium mt-1 ml-10">{dayPlan.theme}</p>}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-white/50 px-4 py-2 rounded-lg">
             <Bus className="w-4 h-4 text-indigo-500" />
             <span>{dayPlan.transport}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="ml-4 space-y-1">
          {dayPlan.activities.map((activity, idx) => (
            <ActivityItem 
              key={idx} 
              id={`activity-${idx}`}
              activity={activity} 
              currency={currency} 
              isActive={highlightedId === `activity-${idx}`}
              onClick={onItemClick}
            />
          ))}
        </div>
      </div>

      {/* Day Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hotel Card */}
        <div 
            ref={hotelRef}
            onClick={() => onItemClick && onItemClick('hotel')}
            className={`rounded-xl p-6 shadow-sm border transition-all cursor-pointer ${
                highlightedId === 'hotel' 
                ? 'bg-violet-50 border-violet-400 ring-2 ring-violet-100 shadow-md' 
                : 'bg-white border-slate-100 hover:shadow-md hover:border-violet-200'
            }`}
        >
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Bed className="w-4 h-4" /> Where to Stay
            </h4>
            <div className="flex justify-between items-start">
                <div>
                    <h5 className="font-bold text-slate-800 text-lg">{dayPlan.hotel.name}</h5>
                    <div className="flex items-center gap-1 mt-1 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <svg key={i} className={`w-4 h-4 ${i < Math.round(dayPlan.hotel.rating) ? 'fill-current' : 'text-slate-200 fill-current'}`} viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                </div>
                <span className="bg-slate-100 text-slate-700 font-semibold px-3 py-1 rounded-lg text-sm">
                    {currency}{dayPlan.hotel.price}/night
                </span>
            </div>
            {dayPlan.hotel.address && (
                 <p className="text-sm text-slate-500 mt-2">{dayPlan.hotel.address}</p>
            )}
        </div>

        {/* Food */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Utensils className="w-4 h-4" /> Recommended Eats
            </h4>
            <div className="space-y-3">
                {dayPlan.restaurants.map((rest, i) => {
                    const id = `restaurant-${i}`;
                    const isRestActive = highlightedId === id;
                    return (
                        <div 
                            key={i} 
                            ref={(el) => { if(el) restaurantRefs.current.set(id, el) }}
                            onClick={() => onItemClick && onItemClick(id)}
                            className={`flex justify-between items-center border-b last:border-0 pb-2 last:pb-0 cursor-pointer p-2 rounded-lg transition-all ${
                                isRestActive 
                                ? 'bg-amber-50 border-amber-200 border shadow-sm' 
                                : 'border-slate-50 hover:bg-slate-50'
                            }`}
                        >
                            <div>
                                <span className="font-semibold text-slate-800 block">{rest.name}</span>
                                <span className="text-xs text-slate-500 uppercase">{rest.cuisine}</span>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded 
                                ${rest.priceLevel === 'High' ? 'bg-red-50 text-red-600' : 
                                rest.priceLevel === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                                'bg-green-50 text-green-600'}`}>
                                {rest.priceLevel}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>

      {/* Packing Tips */}
      {dayPlan.packing_tips.length > 0 && (
         <div className="bg-teal-50 rounded-xl p-5 border border-teal-100">
            <h4 className="text-sm font-bold text-teal-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Daily Essentials
            </h4>
            <div className="flex flex-wrap gap-2">
                {dayPlan.packing_tips.map((tip, i) => (
                    <span key={i} className="bg-white text-teal-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm border border-teal-100">
                        {tip}
                    </span>
                ))}
            </div>
         </div>
      )}
    </div>
  );
};

export default DayTimeline;