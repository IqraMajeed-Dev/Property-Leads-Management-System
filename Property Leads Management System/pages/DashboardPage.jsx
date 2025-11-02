
// import React from 'react';
// import StatCard from '../components/StatCard';
// import SalesChart from '../components/SalesChart';
// import GaugeChart from '../components/GaugeChart';
// import Icon from '../components/Icon';

// const LeadSourceItem = ({ name, percentage, color }) => (
//   <div className="mb-4">
//     <div className="flex justify-between items-center mb-2">
//       <span className="text-light-subtext dark:text-dark-subtext text-sm font-medium">{name}</span>
//       <span className="font-semibold text-light-text dark:text-dark-text text-sm">{percentage}%</span>
//     </div>
//     <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
//       <div 
//         className="h-2 rounded-full" 
//         style={{ 
//           width: `${percentage}%`, 
//           backgroundColor: color 
//         }}
//       ></div>
//     </div>
//   </div>
// );

// const DashboardPage = () => {
//   const primaryColor = "#A280FF";

//   return (
//     <div className="space-y-6">
      
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
//         <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Dashboard</h1>
//         <button className="mt-2 sm:mt-0 flex items-center px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-sm bg-light-card dark:bg-dark-card">
//           Filter by Date
//           <Icon name="chevronDown" className="w-4 h-4 ml-2" />
//         </button>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//         {/* Main Stats */}
//         <div className="lg:col-span-2 xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <StatCard 
//             title="Total Leads" 
//             value="2,512" 
//             percentage={16} 
//             icon="/src/components/total leads.png"
//             iconColor={primaryColor}
//             percentageColor="red"
//           />
//           <StatCard 
//             title="Contacted" 
//             value="1,503" 
//             percentage={16} 
//             icon="/src/components/contacted.png"
//             iconColor={primaryColor}
//             percentageColor="orange"
//           />
//           <StatCard 
//             title="Closes" 
//             value="124" 
//             percentage={16} 
//             icon="/src/components/closes.png"
//             iconColor={primaryColor}
//             percentageColor="red"
//           />
//           <StatCard 
//             title="Pending" 
//             value="2" 
//             percentage={16} 
//             icon="/src/components/pending.png"
//             iconColor={primaryColor}
//             percentageColor="orange"
//           />
//         </div>
        
//         {/* Gauge Chart */}
//         <div className="lg:col-span-2 xl:col-span-2">
//           <GaugeChart />
//         </div>

//         {/* Sales Chart */}
//         <div className="md:col-span-2 lg:col-span-4 xl:col-span-3 h-[300px] md:h-[400px]">
//           <SalesChart />
//         </div>

//         {/* Lead Source */}
//         <div className="md:col-span-2 lg:col-span-4 xl:col-span-2 bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-sm">
//           <div className="flex justify-between items-center mb-6">
//             <h3 className="text-lg font-bold text-light-text dark:text-dark-text">Lead Source</h3>
//             <button 
//               className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 transition-colors"
//             >
//               Add Leads
//             </button>
//           </div>
//           <div className="space-y-4">
//             <LeadSourceItem name="CSV" percentage={16} color={primaryColor} />
//             <LeadSourceItem name="Facebook" percentage={16} color={primaryColor} />
//             <LeadSourceItem name="X" percentage={16} color={primaryColor} />
//             <LeadSourceItem name="Website" percentage={16} color={primaryColor} />
//           </div>
//           <button 
//             className="w-full mt-6 py-3 rounded-lg text-sm font-medium border transition-colors"
//             style={{ 
//               borderColor: primaryColor,
//               color: primaryColor,
//               backgroundColor: `${primaryColor}10`
//             }}
//           >
//             See More
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;



import React from 'react';
import StatCard from '../components/StatCard';
import SalesChart from '../components/SalesChart';
import GaugeChart from '../components/GaugeChart';
import Icon from '../components/Icon';

const LeadSourceItem = ({ name, percentage, color }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-2">
      <span className="text-light-subtext dark:text-dark-subtext text-xs md:text-sm font-medium">{name}</span>
      <span className="font-semibold text-light-text dark:text-dark-text text-xs md:text-sm">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-1.5 md:h-2">
      <div 
        className="h-1.5 md:h-2 rounded-full" 
        style={{ 
          width: `${percentage}%`, 
          backgroundColor: color 
        }}
      ></div>
    </div>
  </div>
);

const DashboardPage = () => {
  const primaryColor = "#A280FF";

  return (
    <div className="space-y-4 md:space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text">Dashboard</h1>
        <button className="flex items-center px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-xs md:text-sm bg-light-card dark:bg-dark-card">
          Filter by Date
          <Icon name="chevronDown" className="w-3 h-3 md:w-4 md:h-4 ml-2" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        <div className="lg:col-span-2 xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <StatCard 
            title="Total Leads" 
            value="2,512" 
            percentage={16} 
            icon="/src/components/total leads.png"
            iconColor={primaryColor}
            percentageColor="red"
          />
          <StatCard 
            title="Contacted" 
            value="1,503" 
            percentage={16} 
            icon="/src/components/contacted.png"
            iconColor={primaryColor}
            percentageColor="orange"
          />
          <StatCard 
            title="Closes" 
            value="124" 
            percentage={16} 
            icon="/src/components/closes.png"
            iconColor={primaryColor}
            percentageColor="red"
          />
          <StatCard 
            title="Pending" 
            value="2" 
            percentage={16} 
            icon="/src/components/pending.png"
            iconColor={primaryColor}
            percentageColor="orange"
          />
        </div>
        <div className="lg:col-span-2 xl:col-span-2">
          <GaugeChart />
        </div>
        <div className="sm:col-span-2 lg:col-span-4 xl:col-span-3 h-[250px] md:h-[300px] lg:h-[400px]">
          <SalesChart />
        </div>
        <div className="sm:col-span-2 lg:col-span-4 xl:col-span-2 bg-light-card dark:bg-dark-card p-4 md:p-6 rounded-xl md:rounded-2xl shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-2">
            <h3 className="text-lg md:text-xl font-bold text-light-text dark:text-dark-text">Lead Source</h3>
            <button 
              className="px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 transition-colors"
            >
              Add Leads
            </button>
          </div>
          <div className="space-y-3 md:space-y-4">
            <LeadSourceItem name="CSV" percentage={16} color={primaryColor} />
            <LeadSourceItem name="Facebook" percentage={16} color={primaryColor} />
            <LeadSourceItem name="X" percentage={16} color={primaryColor} />
            <LeadSourceItem name="Website" percentage={16} color={primaryColor} />
          </div>
          <button 
            className="w-full mt-4 md:mt-6 py-2 md:py-3 rounded-lg text-xs md:text-sm font-medium border transition-colors"
            style={{ 
              borderColor: primaryColor,
              color: primaryColor,
              backgroundColor: `${primaryColor}10`
            }}
          >
            See More
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;