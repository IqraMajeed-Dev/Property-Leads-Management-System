
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from './Icon';

const data = [
  { name: 'Sun', sales: 120 },
  { name: 'Mon', sales: 210 },
  { name: 'Tue', sales: 175 },
  { name: 'Wed', sales: 420 },
  { name: 'Thu', sales: 320 },
  { name: 'Fri', sales: 280 },
  { name: 'Sat', sales: 350 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white p-3 rounded-lg shadow-xl border border-slate-700">
        <p className="font-bold text-sm">{`$${payload[0].value}K`}</p>
      </div>
    );
  }
  return null;
};

const SalesChart = () => {
  return (
    <div className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-sm flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="mb-4 sm:mb-0">
          <h3 className="text-xl font-bold text-light-text dark:text-dark-text">Total Sales</h3>
          <p className="text-2xl font-bold text-light-text dark:text-dark-text mt-1">
            $1,124,000 <span className="text-sm text-green-500 font-semibold ml-2">16% ↑</span>
          </p>
        </div>
        <button className="flex items-center px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-sm bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
          Weekly <Icon name="chevronDown" className="w-4 h-4 ml-2" />
        </button>
      </div>
      <div className="w-full flex justify-center">
        <AreaChart 
          data={data}
          width={700}
          height={300}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            stroke="#e2e8f0"
            strokeOpacity={0.6}
          />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
            tickMargin={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `$${value}K`}
            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
            tickMargin={10}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="sales" 
            stroke="#7C3AED" 
            strokeWidth={3}
            fill="url(#colorSales)" 
            fillOpacity={1}
            dot={{ fill: '#7C3AED', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#7C3AED', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </div>
    </div>
  );
};

export default SalesChart;




