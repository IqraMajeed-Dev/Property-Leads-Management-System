
// import React, { useState } from 'react';
// import { Page } from '../types';

// const Agents = ({ agents, setCurrentPage, onEditAgent, onDeleteAgent }) => {
//   const [agentToDelete, setAgentToDelete] = useState(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [showOptionsMenu, setShowOptionsMenu] = useState(null);

//   const handleAddAgent = () => {
//     setCurrentPage(Page.AddAgent);
//   };

//   const handleEdit = (agent) => {
//     onEditAgent(agent);
//     setShowOptionsMenu(null);
//   };

//   const handleDeleteClick = (agent) => {
//     setAgentToDelete(agent);
//     setShowDeleteModal(true);
//     setShowOptionsMenu(null);
//   };

//   const handleConfirmDelete = () => {
//     if (agentToDelete) {
//       onDeleteAgent(agentToDelete.id);
//       setShowDeleteModal(false);
//       setAgentToDelete(null);
//     }
//   };

//   const handleCancelDelete = () => {
//     setShowDeleteModal(false);
//     setAgentToDelete(null);
//   };

//   const toggleOptionsMenu = (agentId) => {
//     setShowOptionsMenu(showOptionsMenu === agentId ? null : agentId);
//   };

//   const getStatusBadge = (status) => {
//     if (status === 'Active') {
//       return (
//         <div className="flex items-center gap-2">
//           <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
//             <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//             </svg>
//           </div>
//           <span className="text-green-800 dark:text-green-200 font-medium text-base">Active</span>
//         </div>
//       );
//     }
//     return (
//       <div className="flex items-center gap-2">
//         <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//         <span className="text-red-800 dark:text-red-200 font-medium text-base">Inactive</span>
//       </div>
//     );
//   };

//   return (
//     <div className="p-6 bg-gray-50 dark:bg-dark-background min-h-screen">
//       {/* Header with Add Agent button */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Agents</h1>
//         </div>
//         <button
//           onClick={handleAddAgent}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-16 py-5 rounded-xl font-bold transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg text-xl"
//         >
//           Add Agent
//         </button>
//       </div>

//       {/* Table Container */}
//       <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
//         {/* Table Header */}
//         <div className="grid grid-cols-12 gap-8 p-8 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 font-bold text-gray-700 dark:text-gray-300 text-base uppercase tracking-wide">
//           <div className="col-span-3 lg:col-span-2">NAME</div>
//           <div className="col-span-3 lg:col-span-3">EMAIL</div>
//           <div className="col-span-2 lg:col-span-2">CONTACT</div>
//           <div className="col-span-2 lg:col-span-2 text-center">CAMPAIGNS</div>
//           <div className="col-span-1 lg:col-span-1 text-center">STATUS</div>
//           <div className="col-span-1 lg:col-span-2 text-center">OPTIONS</div>
//         </div>

//         {/* Table Body - Scrollable with more space */}
//         <div className="overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden max-h-[600px]">
//           {agents.map((agent, index) => (
//             <div
//               key={agent.id}
//               className={`grid grid-cols-12 gap-8 p-8 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 ${
//                 index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
//               }`}
//             >
//               <div className="col-span-3 lg:col-span-2">
//                 <div className="flex items-center">
//                   <div className="text-gray-600 dark:text-gray-300 text-base font-medium">
//                     {agent.name}
//                   </div>
//                 </div>
//               </div>
              
//               <div className="col-span-3 lg:col-span-3">
//                 <div className="text-gray-600 dark:text-gray-300 text-base font-medium">
//                   {agent.email}
//                 </div>
//               </div>
              
//               <div className="col-span-2 lg:col-span-2">
//                 <div className="text-gray-600 dark:text-gray-300 text-base font-medium">
//                   {agent.contact}
//                 </div>
//               </div>
              
//               <div className="col-span-2 lg:col-span-2">
//                 <div className="text-center">
//                   <span className="text-gray-600 dark:text-gray-300 text-base font-medium">
//                     {agent.campaigns}
//                   </span>
//                 </div>
//               </div>
              
//               <div className="col-span-1 lg:col-span-1">
//                 <div className="flex justify-center">
//                   {getStatusBadge(agent.status)}
//                 </div>
//               </div>
              
//               <div className="col-span-1 lg:col-span-2">
//                 <div className="flex justify-center">
//                   <div className="relative">
//                     <button 
//                       onClick={() => toggleOptionsMenu(agent.id)}
//                       className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700"
//                       title="Options"
//                     >
//                       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
//                         <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
//                       </svg>
//                     </button>

//                     {/* Dropdown Menu */}
//                     {showOptionsMenu === agent.id && (
//                       <div className="absolute right-0 mt-3 w-52 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 z-10">
//                         <div className="py-2">
//                           <button
//                             onClick={() => handleEdit(agent)}
//                             className="flex items-center gap-4 w-full px-5 py-3 text-base text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
//                           >
//                             <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
//                             </svg>
//                             Edit Agent
//                           </button>
//                           <button
//                             onClick={() => handleDeleteClick(agent)}
//                             className="flex items-center gap-4 w-full px-5 py-3 text-base text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
//                           >
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                             </svg>
//                             Delete Agent
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Table Footer */}
//         <div className="bg-gray-50 dark:bg-slate-800 px-8 py-6 border-t border-gray-200 dark:border-slate-700">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//           </div>
//         </div>
//       </div>

//       {/* Delete Confirmation Modal - Medium size card */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div className="relative w-full max-w-md mx-4">
//             <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-600 overflow-hidden">
//               {/* Header with warning icon */}
//               <div className="bg-red-50 dark:bg-red-900/20 px-6 py-5 border-b border-red-100 dark:border-red-800/30">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
//                     <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-900 dark:text-white">
//                       Remove Agent
//                     </h3>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Content */}
//               <div className="px-6 py-6">
//                 <div className="text-center mb-4">
//                   <p className="text-lg text-gray-700 dark:text-gray-300 font-medium mb-2">
//                     Are you sure you want to remove
//                   </p>
//                   <p className="text-xl font-bold text-gray-900 dark:text-white mb-3">
//                     {agentToDelete?.name}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-400">
//                     from the campaigns? 
//                   </p>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-3 mt-6">
//                   <button
//                     onClick={handleCancelDelete}
//                     className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-800 dark:text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-base order-2 sm:order-1"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleConfirmDelete}
//                     className="w-full bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-base order-1 sm:order-2"
//                   >
//                     Confirm Removal
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Agents;





import React, { useState } from 'react';
import { Page } from '../types';

const Agents = ({ agents, setCurrentPage, onEditAgent, onDeleteAgent }) => {
  const [agentToDelete, setAgentToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showOptionsMenu, setShowOptionsMenu] = useState(null);

  const handleAddAgent = () => {
    setCurrentPage(Page.AddAgent);
  };

  const handleEdit = (agent) => {
    onEditAgent(agent);
    setShowOptionsMenu(null);
  };

  const handleDeleteClick = (agent) => {
    setAgentToDelete(agent);
    setShowDeleteModal(true);
    setShowOptionsMenu(null);
  };

  const handleConfirmDelete = () => {
    if (agentToDelete) {
      onDeleteAgent(agentToDelete.id);
      setShowDeleteModal(false);
      setAgentToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setAgentToDelete(null);
  };

  const toggleOptionsMenu = (agentId) => {
    setShowOptionsMenu(showOptionsMenu === agentId ? null : agentId);
  };

  const getStatusBadge = (status) => {
    if (status === 'Active') {
      return (
        <div className="flex items-center gap-1 md:gap-2">
          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-1.5 h-1.5 md:w-2 md:h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-green-800 dark:text-green-200 font-medium text-xs md:text-base whitespace-nowrap">Active</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 md:gap-2">
        <div className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full shrink-0"></div>
        <span className="text-red-800 dark:text-red-200 font-medium text-xs md:text-base whitespace-nowrap">Inactive</span>
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 dark:bg-dark-background min-h-screen w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Agents</h1>
        </div>
        <button
          onClick={handleAddAgent}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-8 md:px-16 py-3 sm:py-4 md:py-5 rounded-xl md:rounded-2xl font-bold transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg text-sm sm:text-base md:text-xl"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Agent
        </button>
      </div>
      <div className="bg-white dark:bg-dark-card rounded-xl md:rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative">
          <div className="min-w-[900px] w-full">
            <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 p-4 md:p-6 lg:p-8 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 font-bold text-gray-700 dark:text-gray-300 text-xs sm:text-sm md:text-base uppercase tracking-wide">
              <div className="col-span-3 lg:col-span-2">NAME</div>
              <div className="col-span-3 lg:col-span-3">EMAIL</div>
              <div className="col-span-2 lg:col-span-2">CONTACT</div>
              <div className="col-span-2 lg:col-span-2 text-center">CAMPAIGNS</div>
              <div className="col-span-1 lg:col-span-1 text-center">STATUS</div>
              <div className="col-span-1 lg:col-span-2 text-center">OPTIONS</div>
            </div>
            <div className="hidden md:block max-h-[60vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {agents.map((agent, index) => (
                <div
                  key={agent.id}
                  className={`grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 p-4 md:p-6 lg:p-8 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 ${
                    index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
                  }`}
                >
                  <div className="col-span-3 lg:col-span-2 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base font-medium truncate">
                      {agent.name}
                    </div>
                  </div>
                  <div className="col-span-3 lg:col-span-3 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base font-medium truncate">
                      {agent.email}
                    </div>
                  </div>
                  <div className="col-span-2 lg:col-span-2 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base font-medium truncate">
                      {agent.contact}
                    </div>
                  </div>
                  <div className="col-span-2 lg:col-span-2 flex items-center justify-center">
                    <span className="text-gray-600 dark:text-gray-300 text-sm md:text-base font-medium">
                      {agent.campaigns}
                    </span>
                  </div>
                  <div className="col-span-1 lg:col-span-1 flex items-center justify-center">
                    {getStatusBadge(agent.status)}
                  </div>
                  <div className="col-span-1 lg:col-span-2 flex items-center justify-center">
                    <div className="relative">
                      <button 
                        onClick={() => toggleOptionsMenu(agent.id)}
                        className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors rounded-lg md:rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700"
                        title="Options"
                      >
                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                        </svg>
                      </button>
                      {showOptionsMenu === agent.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 z-10">
                          <div className="py-2">
                            <button
                              onClick={() => handleEdit(agent)}
                              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <svg className="w-4 h-4 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                              Edit Agent
                            </button>
                            <button
                              onClick={() => handleDeleteClick(agent)}
                              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              Delete Agent
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden h-[70vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="p-4 space-y-4">
            {agents.map((agent, index) => (
              <div
                key={agent.id}
                className={`p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 ${
                  index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-900 dark:text-white text-base font-semibold truncate">
                      {agent.name}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm truncate mt-1">
                      {agent.email}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {getStatusBadge(agent.status)}
                    <div className="relative">
                      <button 
                        onClick={() => toggleOptionsMenu(agent.id)}
                        className="flex items-center justify-center w-8 h-8 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
                        title="Options"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                        </svg>
                      </button>
                      {showOptionsMenu === agent.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 z-10">
                          <div className="py-2">
                            <button
                              onClick={() => handleEdit(agent)}
                              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <svg className="w-4 h-4 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                              Edit Agent
                            </button>
                            <button
                              onClick={() => handleDeleteClick(agent)}
                              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              Delete Agent
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <svg className="w-3 h-3 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">Contact:</span>
                    </div>
                    <div className="text-gray-700 dark:text-gray-300 text-sm truncate">{agent.contact}</div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <svg className="w-3 h-3 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">Campaigns:</span>
                    </div>
                    <div className="text-gray-700 dark:text-gray-300 text-sm">{agent.campaigns}</div>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200 dark:border-slate-600">
                  <span className="text-gray-500 dark:text-gray-400 text-xs">ID: {agent.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-slate-800 px-4 md:px-6 lg:px-8 py-4 md:py-6 border-t border-gray-200 dark:border-slate-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="hidden sm:inline">Scroll for more</span>
              <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={handleCancelDelete}></div>
          <div className="relative w-full max-w-md mx-auto z-10">
            <div className="bg-white dark:bg-dark-card rounded-xl md:rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-600 overflow-hidden max-h-[90vh] overflow-y-auto">
              <div className="bg-red-50 dark:bg-red-900/20 px-4 md:px-6 py-4 md:py-5 border-b border-red-100 dark:border-red-800/30">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                      Remove Agent
                    </h3>
                  </div>
                </div>
              </div>
              <div className="px-4 md:px-6 py-4 md:py-6">
                <div className="text-center mb-4">
                  <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 font-medium mb-2">
                    Are you sure you want to remove
                  </p>
                  <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 wrap-break-words">
                    {agentToDelete?.name}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                    from the campaigns? 
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <button
                    onClick={handleCancelDelete}
                    className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-800 dark:text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-2 sm:order-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmDelete}
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-1 sm:order-2"
                  >
                    Confirm 
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Agents;