
import React from 'react';

const StatCard = ({ title, value, percentage, icon, iconColor = "#A280FF", percentageColor = "green" }) => {
  const getPercentageColor = () => {
    if (percentageColor === "red") return "text-red-500";
    if (percentageColor === "orange") return "text-orange-500";
    return "text-green-500";
  };

  const getPercentageIcon = () => {
    if (percentage > 0) return "↑";
    if (percentage < 0) return "↓";
    return "";
  };

  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${iconColor}20` }}
          >
            <img 
              src={icon} 
              alt={title}
              className="w-5 h-5"
              style={{ 
                filter: `invert(39%) sepia(58%) saturate(747%) hue-rotate(225deg) brightness(95%) contrast(105%)` 
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                parent.innerHTML = `
                  <div class="w-5 h-5 rounded-full" style="background-color: ${iconColor}"></div>
                `;
              }}
            />
          </div>
          <h3 className="text-light-subtext dark:text-dark-subtext text-sm font-medium">{title}</h3>
        </div>
        <div className={`text-sm font-medium ${getPercentageColor()}`}>
          {getPercentageIcon()} {Math.abs(16)}%
        </div>
      </div>
      <p className="text-2xl font-bold text-light-text dark:text-dark-text">{value}</p>
    </div>
  );
};

export default StatCard;