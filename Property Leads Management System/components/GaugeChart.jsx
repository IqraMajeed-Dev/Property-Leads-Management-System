
import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';

const GaugeChart = () => {
  const percentage = 50;
  const data = [
    { name: 'Completed', value: percentage },
    { name: 'Remaining', value: 100 - percentage },
  ];
  const COLORS = ['#7C3AED', '#E9D5FF'];

  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center">
      <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-4">Target Leads</h3>
      <div className="relative">
        <PieChart width={250} height={150}>
          <Pie
            data={data}
            cx={125}
            cy={125}
            innerRadius={70}
            outerRadius={90}
            startAngle={180}
            endAngle={0}
            paddingAngle={0}
            dataKey="value"
            cornerRadius={10}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]} 
                stroke="none"
              />
            ))}
          </Pie>
        </PieChart>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="text-3xl font-bold text-light-text dark:text-dark-text">{percentage}%</span>
        </div>
      </div>
      
      <button className="mt-6 px-6 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
        See Details
      </button>
    </div>
  );
};

export default GaugeChart;




