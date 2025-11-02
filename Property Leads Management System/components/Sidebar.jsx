

// import React from 'react';
// import { Page } from '../types';
// import Icon from './Icon';
// import TopLogo from '../components/Top Logo.jpg'; // Import your logo image

// // Import all navigation icons
// import DashboardIcon from './Dashboard.png';
// import PropertiesIcon from './Properties.png';
// import AnalyticsIcon from './Sales Analytics.png';
// import AgentsIcon from './Agents.png';
// import LeadsIcon from './Leads.png';
// import AccountsIcon from './Accounts.png';
// import CustomersIcon from './Customers.png'; // Import Customers icon

// const NavItem = ({ page, iconSrc, currentPage, onClick }) => (
//   <li
//     className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${
//       currentPage === page
//         ? 'bg-purple-600 text-white shadow-sm'
//         : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-100 dark:hover:bg-slate-700'
//     }`}
//     onClick={onClick}
//   >
//     <img 
//       src={iconSrc} 
//       alt={page} 
//       className="w-6 h-6 mr-3 object-contain"
//     />
//     <span className="font-medium text-sm">{page}</span>
//   </li>
// );

// const Sidebar = ({ currentPage, setCurrentPage, theme, setTheme, isOpen, setIsOpen }) => {
//   const navItems = [
//     { page: Page.Dashboard, icon: DashboardIcon },
//     { page: Page.Properties, icon: PropertiesIcon },
//     { page: Page.SalesAnalytics, icon: AnalyticsIcon },
//     { page: Page.Agents, icon: AgentsIcon },
//     { page: Page.Leads, icon: LeadsIcon },
//     { page: Page.Customers, icon: CustomersIcon }, // Added Customers
//     { page: Page.Accounts, icon: AccountsIcon },
//   ];

//   const handleNavClick = (page) => {
//     setCurrentPage(page);
//     if (window.innerWidth < 768) {
//       setIsOpen(false);
//     }
//   };

//   return (
//     <>
//       {/* Mobile Overlay */}
//       <div
//         className={`fixed inset-0 z-30 bg-black/50 transition-opacity md:hidden ${
//           isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
//         }`}
//         onClick={() => setIsOpen(false)}
//       ></div>

//       {/* Sidebar */}
//       <aside
//         className={`flex flex-col w-56 bg-white dark:bg-dark-card p-3 transition-transform duration-300 ease-in-out fixed md:static h-full z-40 border-r border-gray-200 dark:border-slate-700 ${
//           isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
//         }`}
//       >
//         {/* Logo Section - Larger logo with proper spacing */}
//         <div className="flex flex-col items-center mb-8 py-6 space-y-4">
//           <img
//             src={TopLogo}
//             alt="WaState Logo"
//             className="w-35 h-35object-contain" // Increased logo size
//           />
//           <button 
//             onClick={() => setIsOpen(false)} 
//             className="md:hidden text-gray-500 dark:text-dark-subtext absolute top-4 right-4"
//           >
//             <Icon name="close" className="w-5 h-5"/>
//           </button>
//         </div>
        
//         {/* Navigation with better spacing */}
//         <nav className="flex-1">
//           <ul className="space-y-2">
//             {navItems.map((item, index) => (
//               <div key={item.page}>
//                 <NavItem
//                   page={item.page}
//                   iconSrc={item.icon}
//                   currentPage={currentPage}
//                   onClick={() => handleNavClick(item.page)}
//                 />
//                 {/* Add extra space after Dashboard */}
//                 {item.page === Page.Dashboard && (
//                   <div className="my-3"></div> // Extra space after Dashboard
//                 )}
//                 {/* Add space after Properties */}
//                 {item.page === Page.Properties && (
//                   <div className="my-2"></div> // Space after Properties
//                 )}
//                 {/* Add space after SalesAnalytics */}
//                 {item.page === Page.SalesAnalytics && (
//                   <div className="my-2"></div> // Space after SalesAnalytics
//                 )}
//                 {/* Add space after Agents */}
//                 {item.page === Page.Agents && (
//                   <div className="my-2"></div> // Space after Agents
//                 )}
//                 {/* Add space after Leads */}
//                 {item.page === Page.Leads && (
//                   <div className="my-2"></div> // Space after Leads
//                 )}
//                 {/* Add space after Customers */}
//                 {item.page === Page.Customers && (
//                   <div className="my-2"></div> // Space after Customers
//                 )}
//               </div>
//             ))}
//           </ul>
//         </nav>
        
//         {/* Settings & Theme Switch */}
//         <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-600">
//           <a
//             href="#"
//             className="flex items-center p-2 my-1 rounded-lg cursor-pointer text-gray-600 dark:text-dark-subtext hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
//           >
//             <Icon name="settings" className="w-5 h-5 mr-3" />
//             <span className="font-medium text-sm">Settings</span>
//             <Icon name="chevronRight" className="w-4 h-4 ml-auto" />
//           </a>
          
//           <div className="flex items-center justify-center p-1 mt-3 bg-gray-50 dark:bg-slate-800 rounded-lg shadow-sm">
//             <button
//               onClick={() => setTheme('light')}
//               className={`flex items-center justify-center w-1/2 p-1 rounded-md transition-colors text-sm ${
//                 theme === 'light'
//                   ? 'bg-purple-600 text-white shadow-sm'
//                   : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-200 dark:hover:bg-slate-700'
//               }`}
//             >
//               <Icon name="sun" className="w-4 h-4 mr-1" /> Light
//             </button>
//             <button
//               onClick={() => setTheme('dark')}
//               className={`flex items-center justify-center w-1/2 p-1 rounded-md transition-colors text-sm ${
//                 theme === 'dark'
//                   ? 'bg-purple-600 text-white shadow-sm'
//                   : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-200 dark:hover:bg-slate-700'
//               }`}
//             >
//               <Icon name="moon" className="w-4 h-4 mr-1" /> Dark
//             </button>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;






import React from 'react';
import { Page } from '../types';
import Icon from './Icon';
import TopLogo from '../components/Top Logo.jpg';
import DashboardIcon from './Dashboard.png';
import PropertiesIcon from './Properties.png';
import AnalyticsIcon from './Sales Analytics.png';
import AgentsIcon from './Agents.png';
import LeadsIcon from './Leads.png';
import AccountsIcon from './Accounts.png';
import CustomersIcon from './Customers.png'; 

const NavItem = ({ page, iconSrc, currentPage, onClick }) => (
  <li
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${
      currentPage === page
        ? 'bg-purple-600 text-white shadow-sm'
        : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-100 dark:hover:bg-slate-700'
    }`}
    onClick={onClick}
  >
    <img 
      src={iconSrc} 
      alt={page} 
      className="w-5 h-5 md:w-6 md:h-6 mr-3 object-contain"
    />
    <span className="font-medium text-xs md:text-sm">{page}</span>
  </li>
);

const Sidebar = ({ currentPage, setCurrentPage, theme, setTheme, isOpen, setIsOpen }) => {
  const navItems = [
    { page: Page.Dashboard, icon: DashboardIcon },
    { page: Page.Properties, icon: PropertiesIcon },
    { page: Page.SalesAnalytics, icon: AnalyticsIcon },
    { page: Page.Agents, icon: AgentsIcon },
    { page: Page.Leads, icon: LeadsIcon },
    { page: Page.Customers, icon: CustomersIcon },
    { page: Page.Accounts, icon: AccountsIcon },
  ];

  const handleNavClick = (page) => {
    setCurrentPage(page);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>
      <aside
        className={`flex flex-col w-64 md:w-56 bg-white dark:bg-dark-card p-3 transition-transform duration-300 ease-in-out fixed md:static h-full z-40 border-r border-gray-200 dark:border-slate-700 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col items-center mb-6 md:mb-8 py-4 md:py-6 space-y-3 md:space-y-4">
          <img
            src={TopLogo}
            alt="WaState Logo"
            className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <button 
            onClick={() => setIsOpen(false)} 
            className="md:hidden text-gray-500 dark:text-dark-subtext absolute top-4 right-4"
          >
            <Icon name="close" className="w-5 h-5"/>
          </button>
        </div>
        <nav className="flex-1">
          <ul className="space-y-1 md:space-y-2">
            {navItems.map((item, index) => (
              <div key={item.page}>
                <NavItem
                  page={item.page}
                  iconSrc={item.icon}
                  currentPage={currentPage}
                  onClick={() => handleNavClick(item.page)}
                />
                {item.page === Page.Dashboard && (
                  <div className="my-3 md:my-6"></div>
                )}
                {item.page === Page.Properties && (
                  <div className="my-4 md:my-8"></div>
                )}
                {item.page === Page.SalesAnalytics && (
                  <div className="my-4 md:my-8"></div>
                )}
                {item.page === Page.Agents && (
                  <div className="my-4 md:my-8"></div>
                )}
                {item.page === Page.Leads && (
                  <div className="my-4 md:my-8"></div>
                )}
                {item.page === Page.Customers && (
                  <div className="my-4 md:my-8"></div>
                )}
              </div>
            ))}
          </ul>
        </nav>
        <div className="mt-auto pt-3 md:pt-4 border-t border-gray-100 dark:border-slate-600">
          <a
            href="#"
            className="flex items-center p-2 my-1 rounded-lg cursor-pointer text-gray-600 dark:text-dark-subtext hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Icon name="settings" className="w-4 h-4 md:w-5 md:h-5 mr-3" />
            <span className="font-medium text-xs md:text-sm">Settings</span>
            <Icon name="chevronRight" className="w-3 h-3 md:w-4 md:h-4 ml-auto" />
          </a>
          
          <div className="flex items-center justify-center p-1 mt-2 md:mt-3 bg-gray-50 dark:bg-slate-800 rounded-lg shadow-sm">
            <button
              onClick={() => setTheme('light')}
              className={`flex items-center justify-center w-1/2 p-1 rounded-md transition-colors text-xs md:text-sm ${
                theme === 'light'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon name="sun" className="w-3 h-3 md:w-4 md:h-4 mr-1" /> Light
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex items-center justify-center w-1/2 p-1 rounded-md transition-colors text-xs md:text-sm ${
                theme === 'dark'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-dark-subtext hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon name="moon" className="w-3 h-3 md:w-4 md:h-4 mr-1" /> Dark
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;