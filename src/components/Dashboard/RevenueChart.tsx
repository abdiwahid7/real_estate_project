import React from 'react';

const monthlyData = [
  { month: 'Jul', revenue: 165000 },
  { month: 'Aug', revenue: 172000 },
  { month: 'Sep', revenue: 168000 },
  { month: 'Oct', revenue: 178000 },
  { month: 'Nov', revenue: 182000 },
  { month: 'Dec', revenue: 185000 },
];

export function RevenueChart() {
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900">Monthly Revenue</h3>
        <select className="text-sm border border-slate-300 rounded-lg px-3 py-1">
          <option>Last 6 months</option>
          <option>Last 12 months</option>
        </select>
      </div>
      
      <div className="flex items-end space-x-4 h-64">
        {monthlyData.map((data, index) => {
          const height = (data.revenue / maxRevenue) * 100;
          
          return (
            <div key={data.month} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-700 hover:to-blue-500"
                style={{ height: `${height}%` }}
              />
              <div className="mt-2 text-xs text-slate-600 font-medium">{data.month}</div>
              <div className="text-xs text-slate-500">${(data.revenue / 1000).toFixed(0)}k</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}