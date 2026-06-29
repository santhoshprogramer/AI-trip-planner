import React from 'react';
import { TripItinerary } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface BudgetOverviewProps {
  itinerary: TripItinerary;
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ itinerary }) => {
  const data = itinerary.days.map(day => {
    const activityCost = day.activities.reduce((sum, act) => sum + act.cost, 0);
    const hotelCost = day.hotel.price; // assuming price per night
    // Estimation for food since API returns priceLevel not exact cost
    const foodCost = day.restaurants.reduce((sum, rest) => {
        return sum + (rest.priceLevel === 'High' ? 80 : rest.priceLevel === 'Medium' ? 40 : 15);
    }, 0);

    return {
      name: `Day ${day.day}`,
      Activities: activityCost,
      Hotel: hotelCost,
      Food: foodCost,
      total: activityCost + hotelCost + foodCost
    };
  });

  const totalCost = data.reduce((sum, d) => sum + d.total, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h3 className="text-xl font-bold text-slate-800 mb-2">Estimated Cost Breakdown</h3>
      <p className="text-slate-500 text-sm mb-6">
        Total estimated trip cost: <span className="font-bold text-indigo-600 text-lg">{itinerary.currency} {totalCost.toLocaleString()}</span> (excluding flights)
      </p>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `${itinerary.currency}${value}`} />
            <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="Hotel" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} />
            <Bar dataKey="Food" stackId="a" fill="#818cf8" />
            <Bar dataKey="Activities" stackId="a" fill="#c7d2fe" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            <span className="text-sm text-slate-600">Hotel</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-400"></div>
            <span className="text-sm text-slate-600">Food</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-200"></div>
            <span className="text-sm text-slate-600">Activities</span>
        </div>
      </div>
    </div>
  );
};

export default BudgetOverview;
