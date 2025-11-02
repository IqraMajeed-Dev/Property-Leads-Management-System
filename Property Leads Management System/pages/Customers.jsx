
// import React, { useState } from 'react';
// import { Page } from '../types';
// import CustomerDetails from '../components/CustomerDetails';
// import img1 from '../components/img1.jpg';
// import img2 from '../components/img2.jpg';
// import img3 from '../components/img3.jpg';
// import img4 from '../components/img4.jpg';
// import img5 from '../components/img5.jpg';
// import img6 from '../components/img6.jpg';
// import img7 from '../components/img7.jpg';
// import img8 from '../components/img8.jpg';

// const Customers = ({ setCurrentPage }) => {
//   const [selectedCustomer, setSelectedCustomer] = useState(null);
//   const [showCustomerDetails, setShowCustomerDetails] = useState(false);
//   const imageMap = {
//     'img1.jpg': img1,
//     'img2.jpg': img2,
//     'img3.jpg': img3,
//     'img4.jpg': img4,
//     'img5.jpg': img5,
//     'img6.jpg': img6,
//     'img7.jpg': img7,
//     'img8.jpg': img8
//   };

//   const [customers, setCustomers] = useState([
//     {
//       id: 1,
//       name: 'John Smith',
//       email: 'john.smith@email.com',
//       code: 'CUST001',
//       phone: '+1 (555) 123-4567',
//       country: 'United States',
//       profilePic: 'img1.jpg',
//       company: 'Aucity Infotech FZCO',
//       contactEmail: 'info@aucity.ae',
//       contactPhone: '+9199999999',
//       address: 'Dubai Silicon Oasis, Dubai, United Arab Emirates, 123 456',
//       campaigns: [
//         { name: 'ABC Campaign', status: 'In Progress', date: '12 Jan - 30 Jan 2021' },
//         { name: 'ABC Campaign 2', status: 'In Progress', date: '01 Mar - 15 Mar 2021' },
//         { name: 'Test Campagin', status: 'In Progress', date: '01 Jun - 30 Jun 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1 (555) 123-4567' },
//         { id: 2, name: 'Sarah Wilson', email: 'sarah.w@email.com', phone: '+1 (555) 987-6543' },
//         { id: 3, name: 'Mike Johnson', email: 'mike.j@email.com', phone: '+1 (555) 456-7890' },
//         { id: 4, name: 'Emma Davis', email: 'emma.d@email.com', phone: '+1 (555) 234-5678' },
//         { id: 5, name: 'Robert Brown', email: 'robert.b@email.com', phone: '+1 (555) 876-5432' },
//         { id: 6, name: 'Lisa Garcia', email: 'lisa.g@email.com', phone: '+1 (555) 345-6789' }
//       ]
//     },
//     {
//       id: 2,
//       name: 'Sarah Johnson',
//       email: 'sarah.j@email.com',
//       code: 'CUST002',
//       phone: '+1 (555) 987-6543',
//       country: 'Canada',
//       profilePic: 'img2.jpg',
//       company: 'Tech Solutions Inc.',
//       contactEmail: 'contact@techsolutions.com',
//       contactPhone: '+1 (555) 987-6543',
//       address: 'Toronto, Ontario, Canada',
//       campaigns: [
//         { name: 'Q1 Marketing', status: 'Completed', date: '01 Jan - 31 Mar 2021' },
//         { name: 'Product Launch', status: 'In Progress', date: '15 Apr - 30 Jun 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 987-6543' },
//         { id: 2, name: 'David Chen', email: 'david.c@techsolutions.com', phone: '+1 (555) 111-2222' }
//       ]
//     },
//     {
//       id: 3,
//       name: 'Michael Brown',
//       email: 'm.brown@email.com',
//       code: 'CUST003',
//       phone: '+44 20 7946 0958',
//       country: 'United Kingdom',
//       profilePic: 'img3.jpg',
//       company: 'Global Enterprises Ltd',
//       contactEmail: 'info@global.com',
//       contactPhone: '+44 20 7946 0958',
//       address: 'London, United Kingdom',
//       campaigns: [
//         { name: 'UK Expansion', status: 'Planning', date: '01 Feb - 30 Apr 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Michael Brown', email: 'm.brown@email.com', phone: '+44 20 7946 0958' }
//       ]
//     },
//     {
//       id: 4,
//       name: 'Emma Wilson',
//       email: 'emma.wilson@email.com',
//       code: 'CUST004',
//       phone: '+61 2 9876 5432',
//       country: 'Australia',
//       profilePic: 'img4.jpg',
//       company: 'Aussie Tech',
//       contactEmail: 'contact@aussietech.com',
//       contactPhone: '+61 2 9876 5432',
//       address: 'Sydney, Australia',
//       campaigns: [
//         { name: 'APAC Campaign', status: 'In Progress', date: '01 Mar - 30 Jun 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Emma Wilson', email: 'emma.wilson@email.com', phone: '+61 2 9876 5432' }
//       ]
//     },
//     {
//       id: 5,
//       name: 'Carlos Rodriguez',
//       email: 'c.rodriguez@email.com',
//       code: 'CUST005',
//       phone: '+34 91 123 4567',
//       country: 'Spain',
//       profilePic: 'img5.jpg',
//       company: 'Spanish Innovations',
//       contactEmail: 'info@spanishinnovations.com',
//       contactPhone: '+34 91 123 4567',
//       address: 'Madrid, Spain',
//       campaigns: [
//         { name: 'European Market', status: 'Completed', date: '01 Jan - 28 Feb 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Carlos Rodriguez', email: 'c.rodriguez@email.com', phone: '+34 91 123 4567' }
//       ]
//     },
//     {
//       id: 6,
//       name: 'Lisa Chen',
//       email: 'lisa.chen@email.com',
//       code: 'CUST006',
//       phone: '+86 10 8765 4321',
//       country: 'China',
//       profilePic: 'img6.jpg',
//       company: 'Asia Pacific Corp',
//       contactEmail: 'lisa@asiapacific.com',
//       contactPhone: '+86 10 8765 4321',
//       address: 'Beijing, China',
//       campaigns: [
//         { name: 'China Market', status: 'In Progress', date: '15 Jan - 15 Jul 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Lisa Chen', email: 'lisa.chen@email.com', phone: '+86 10 8765 4321' }
//       ]
//     },
//     {
//       id: 7,
//       name: 'David Miller',
//       email: 'd.miller@email.com',
//       code: 'CUST007',
//       phone: '+1 (555) 456-7890',
//       country: 'United States',
//       profilePic: 'img7.jpg',
//       company: 'American Solutions',
//       contactEmail: 'info@americansolutions.com',
//       contactPhone: '+1 (555) 456-7890',
//       address: 'New York, USA',
//       campaigns: [
//         { name: 'US Campaign', status: 'Completed', date: '01 Dec 2020 - 28 Feb 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'David Miller', email: 'd.miller@email.com', phone: '+1 (555) 456-7890' }
//       ]
//     },
//     {
//       id: 8,
//       name: 'Sophie Martin',
//       email: 's.martin@email.com',
//       code: 'CUST008',
//       phone: '+33 1 2345 6789',
//       country: 'France',
//       profilePic: 'img8.jpg',
//       company: 'French Technologies',
//       contactEmail: 'contact@frenchtech.com',
//       contactPhone: '+33 1 2345 6789',
//       address: 'Paris, France',
//       campaigns: [
//         { name: 'EU Digital', status: 'Planning', date: '01 May - 31 Aug 2021' }
//       ],
//       contacts: [
//         { id: 1, name: 'Sophie Martin', email: 's.martin@email.com', phone: '+33 1 2345 6789' }
//       ]
//     }
//   ]);

//   const [customerToDelete, setCustomerToDelete] = useState(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   const handleAddNew = () => {
//     console.log('Add new customer');
//   };

//   const handleEdit = (customer) => {
//     console.log('Edit customer:', customer);
//   };

//   const handleDeleteClick = (customer) => {
//     setCustomerToDelete(customer);
//     setShowDeleteModal(true);
//   };

//   const handleConfirmDelete = () => {
//     if (customerToDelete) {
//       setCustomers(customers.filter(c => c.id !== customerToDelete.id));
//       setShowDeleteModal(false);
//       setCustomerToDelete(null);
//     }
//   };

//   const handleCancelDelete = () => {
//     setShowDeleteModal(false);
//     setCustomerToDelete(null);
//   };

//   const handleRowClick = (customer) => {
//     setSelectedCustomer(customer);
//     setShowCustomerDetails(true);
//   };

//   const handleBackToList = () => {
//     setShowCustomerDetails(false);
//     setSelectedCustomer(null);
//   };

//   const getStatusBadge = (status) => {
//     if (status === 'Active') {
//       return (
//         <div className="flex items-center gap-1 md:gap-2">
//           <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full flex items-center justify-center shrink-0">
//             <svg className="w-1.5 h-1.5 md:w-2 md:h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//             </svg>
//           </div>
//           <span className="text-green-800 dark:text-green-200 font-medium text-xs md:text-base whitespace-nowrap">Active</span>
//         </div>
//       );
//     }
//     return (
//       <div className="flex items-center gap-1 md:gap-2">
//         <div className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full shrink-0"></div>
//         <span className="text-red-800 dark:text-red-200 font-medium text-xs md:text-base whitespace-nowrap">Inactive</span>
//       </div>
//     );
//   };
//   if (showCustomerDetails && selectedCustomer) {
//     return <CustomerDetails customer={selectedCustomer} onBack={handleBackToList} />;
//   }

//   return (
//     <div className="p-4 sm:p-6 bg-gray-50 dark:bg-dark-background min-h-screen w-full overflow-x-hidden">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Customers</h1>
//         </div>
//         <button
//           onClick={handleAddNew}
//           className="bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-3 rounded-xl md:rounded-2xl font-bold transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto justify-center shadow-xl text-sm sm:text-base"
//         >
//           <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//           </svg>
//           Add New
//         </button>
//       </div>
//       <div className="bg-white dark:bg-dark-card rounded-xl md:rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative">
//           <div className="min-w-5xl w-full">
//             <div className="grid grid-cols-12 gap-4 md:gap-6 p-4 md:p-6 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 font-bold text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide">
//               <div className="col-span-4 lg:col-span-4">CLIENT DETAILS</div>
//               <div className="col-span-2 lg:col-span-2">CODE</div>
//               <div className="col-span-3 lg:col-span-3">PHONE</div>
//               <div className="col-span-2 lg:col-span-2">COUNTRY</div>
//               <div className="col-span-1 lg:col-span-1 text-center">ACTIONS</div>
//             </div>
//             <div className="hidden md:block">
//               {customers.slice(0, 8).map((customer, index) => (
//                 <div
//                   key={customer.id}
//                   className={`grid grid-cols-12 gap-4 md:gap-6 p-4 md:p-6 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer ${
//                     index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
//                   }`}
//                   onClick={() => handleRowClick(customer)}
//                 >
//                   <div className="col-span-4 lg:col-span-4">
//                     <div className="flex items-center gap-3 md:gap-4">
//                       <div className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-gray-200 dark:border-slate-600">
//                         <img 
//                           src={imageMap[customer.profilePic]} 
//                           alt={customer.name}
//                           className="w-full h-full object-cover"
//                           onError={(e) => {
//                             e.target.style.display = 'none';
//                             e.target.nextSibling.style.display = 'flex';
//                           }}
//                         />
//                         <div 
//                           className="w-full h-full  from-blue-400 to-purple-500 rounded-full  items-center justify-center text-white font-bold text-sm hidden"
//                         >
//                           {customer.name.split(' ').map(n => n[0]).join('')}
//                         </div>
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="text-gray-900 dark:text-white text-base font-semibold truncate">
//                           {customer.name}
//                         </div>
//                         <div className="text-gray-500 dark:text-gray-400 text-sm truncate">
//                           {customer.email}
//                         </div>
//                         <div className="mt-1">
//                           {getStatusBadge(customer.status)}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-span-2 lg:col-span-2 flex items-center">
//                     <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
//                       {customer.code}
//                     </div>
//                   </div>
//                   <div className="col-span-3 lg:col-span-3 flex items-center">
//                     <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
//                       {customer.phone}
//                     </div>
//                   </div>
//                   <div className="col-span-2 lg:col-span-2 flex items-center">
//                     <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
//                       {customer.country}
//                     </div>
//                   </div>
//                   <div className="col-span-1 lg:col-span-1 flex items-center justify-center">
//                     <div className="flex justify-center items-center gap-2" onClick={(e) => e.stopPropagation()}>
//                       <button 
//                         onClick={() => handleEdit(customer)}
//                         className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
//                         title="Edit Customer"
//                       >
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
//                         </svg>
//                       </button>
//                       <button 
//                         onClick={() => handleDeleteClick(customer)}
//                         className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
//                         title="Delete Customer"
//                       >
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="md:hidden space-y-4 p-4">
//           {customers.slice(0, 8).map((customer, index) => (
//             <div
//               key={customer.id}
//               className={`p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer ${
//                 index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
//               }`}
//               onClick={() => handleRowClick(customer)}
//             >
//               <div className="flex justify-between items-start gap-3">
//                 <div className="flex items-center gap-3 flex-1 min-w-0">
//                   <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-gray-200 dark:border-slate-600">
//                     <img 
//                       src={imageMap[customer.profilePic]} 
//                       alt={customer.name}
//                       className="w-full h-full object-cover"
//                       onError={(e) => {
//                         e.target.style.display = 'none';
//                         e.target.nextSibling.style.display = 'flex';
//                       }}
//                     />
//                     <div 
//                       className="w-full h-full  from-blue-400 to-purple-500 rounded-full  items-center justify-center text-white font-bold text-xs hidden"
//                     >
//                       {customer.name.split(' ').map(n => n[0]).join('')}
//                     </div>
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <div className="text-gray-900 dark:text-white text-base font-semibold truncate">
//                       {customer.name}
//                     </div>
//                     <div className="text-gray-500 dark:text-gray-400 text-sm truncate">
//                       {customer.email}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col items-end space-y-1 shrink-0">
//                   {getStatusBadge(customer.status)}
//                   <div className="text-gray-600 dark:text-gray-300 text-xs">
//                     {customer.code}
//                   </div>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-2 gap-3 text-sm mt-3">
//                 <div className="space-y-1">
//                   <div className="flex items-center gap-1">
//                     <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//                     </svg>
//                     <span className="text-gray-500 dark:text-gray-400 text-xs">Phone:</span>
//                   </div>
//                   <div className="text-gray-700 dark:text-gray-300 text-sm truncate">{customer.phone}</div>
//                 </div>
//                 <div className="space-y-1">
//                   <div className="flex items-center gap-1">
//                     <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                     <span className="text-gray-500 dark:text-gray-400 text-xs">Country:</span>
//                   </div>
//                   <div className="text-gray-700 dark:text-gray-300 text-sm truncate">{customer.country}</div>
//                 </div>
//               </div>
              
//               <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200 dark:border-slate-600">
//                 <span className="text-gray-500 dark:text-gray-400 text-xs">ID: {customer.id}</span>
//                 <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
//                   <button 
//                     onClick={() => handleEdit(customer)}
//                     className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
//                     title="Edit Customer"
//                   >
//                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
//                     </svg>
//                   </button>
//                   <button 
//                     onClick={() => handleDeleteClick(customer)}
//                     className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
//                     title="Delete Customer"
//                   >
//                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="bg-gray-50 dark:bg-slate-800 px-4 md:px-6 py-3 md:py-4 border-t border-gray-200 dark:border-slate-700">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             {/* <div className="text-gray-600 dark:text-gray-400 text-sm md:text-base text-center sm:text-left">
//               Showing 8 of {customers.length} customers
//             </div> */}
//             <div className="flex items-center gap-2 text-sm text-gray-500">
//               <span className="hidden sm:inline">Scroll horizontally for more</span>
//               <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </div>
//       {showDeleteModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-black/50" onClick={handleCancelDelete}></div>
//           <div className="relative w-full max-w-md mx-auto z-10">
//             <div className="bg-white dark:bg-dark-card rounded-xl md:rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-600 overflow-hidden max-h-[90vh] overflow-y-auto">
//               <div className="bg-red-50 dark:bg-red-900/20 px-4 md:px-6 py-4 md:py-5 border-b border-red-100 dark:border-red-800/30">
//                 <div className="flex items-center gap-3 md:gap-4">
//                   <div className="w-10 h-10 md:w-12 md:h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center shrink-0">
//                     <svg className="w-5 h-5 md:w-6 md:h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
//                       Delete Customer
//                     </h3>
//                   </div>
//                 </div>
//               </div>

//               <div className="px-4 md:px-6 py-4 md:py-6">
//                 <div className="text-center mb-4">
//                   <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 font-medium mb-2">
//                     Are you sure you want to delete
//                   </p>
//                   <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 wrap-break-words">
//                     {customerToDelete?.name}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
//                     This action cannot be undone and all customer data will be permanently removed.
//                   </p>
//                 </div>
//                 <div className="flex flex-col sm:flex-row gap-3 mt-6">
//                   <button
//                     onClick={handleCancelDelete}
//                     className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-800 dark:text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-2 sm:order-1 touch-button"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleConfirmDelete}
//                     className="w-full bg-red-600 hover:bg-red-700 text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-1 sm:order-2 touch-button"
//                   >
//                     Delete Customer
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

// export default Customers;




import React, { useState } from 'react';
import { Page } from '../types';
import CustomerDetails from '../components/CustomerDetails';
import img1 from '../components/img1.jpg';
import img2 from '../components/img2.jpg';
import img3 from '../components/img3.jpg';
import img4 from '../components/img4.jpg';
import img5 from '../components/img5.jpg';
import img6 from '../components/img6.jpg';
import img7 from '../components/img7.jpg';
import img8 from '../components/img8.jpg';

const Customers = ({ setCurrentPage }) => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerDetails, setShowCustomerDetails] = useState(false);
  const imageMap = {
    'img1.jpg': img1,
    'img2.jpg': img2,
    'img3.jpg': img3,
    'img4.jpg': img4,
    'img5.jpg': img5,
    'img6.jpg': img6,
    'img7.jpg': img7,
    'img8.jpg': img8
  };

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      code: 'CUST001',
      phone: '+1 (555) 123-4567',
      country: 'United States',
      profilePic: 'img1.jpg',
      company: 'Aucity Infotech FZCO',
      contactEmail: 'info@aucity.ae',
      contactPhone: '+9199999999',
      address: 'Dubai Silicon Oasis, Dubai, United Arab Emirates, 123 456',
      campaigns: [
        { name: 'ABC Campaign', status: 'In Progress', date: '12 Jan - 30 Jan 2021' },
        { name: 'ABC Campaign 2', status: 'In Progress', date: '01 Mar - 15 Mar 2021' },
        { name: 'Test Campagin', status: 'In Progress', date: '01 Jun - 30 Jun 2021' }
      ],
      contacts: [
        { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1 (555) 123-4567' },
        { id: 2, name: 'Sarah Wilson', email: 'sarah.w@email.com', phone: '+1 (555) 987-6543' },
        { id: 3, name: 'Mike Johnson', email: 'mike.j@email.com', phone: '+1 (555) 456-7890' },
        { id: 4, name: 'Emma Davis', email: 'emma.d@email.com', phone: '+1 (555) 234-5678' },
        { id: 5, name: 'Robert Brown', email: 'robert.b@email.com', phone: '+1 (555) 876-5432' },
        { id: 6, name: 'Lisa Garcia', email: 'lisa.g@email.com', phone: '+1 (555) 345-6789' }
      ]
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      code: 'CUST002',
      phone: '+1 (555) 987-6543',
      country: 'Canada',
      profilePic: 'img2.jpg',
      company: 'Tech Solutions Inc.',
      contactEmail: 'contact@techsolutions.com',
      contactPhone: '+1 (555) 987-6543',
      address: 'Toronto, Ontario, Canada',
      campaigns: [
        { name: 'Q1 Marketing', status: 'Completed', date: '01 Jan - 31 Mar 2021' },
        { name: 'Product Launch', status: 'In Progress', date: '15 Apr - 30 Jun 2021' }
      ],
      contacts: [
        { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 987-6543' },
        { id: 2, name: 'David Chen', email: 'david.c@techsolutions.com', phone: '+1 (555) 111-2222' }
      ]
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'm.brown@email.com',
      code: 'CUST003',
      phone: '+44 20 7946 0958',
      country: 'United Kingdom',
      profilePic: 'img3.jpg',
      company: 'Global Enterprises Ltd',
      contactEmail: 'info@global.com',
      contactPhone: '+44 20 7946 0958',
      address: 'London, United Kingdom',
      campaigns: [
        { name: 'UK Expansion', status: 'Planning', date: '01 Feb - 30 Apr 2021' }
      ],
      contacts: [
        { id: 1, name: 'Michael Brown', email: 'm.brown@email.com', phone: '+44 20 7946 0958' }
      ]
    },
    {
      id: 4,
      name: 'Emma Wilson',
      email: 'emma.wilson@email.com',
      code: 'CUST004',
      phone: '+61 2 9876 5432',
      country: 'Australia',
      profilePic: 'img4.jpg',
      company: 'Aussie Tech',
      contactEmail: 'contact@aussietech.com',
      contactPhone: '+61 2 9876 5432',
      address: 'Sydney, Australia',
      campaigns: [
        { name: 'APAC Campaign', status: 'In Progress', date: '01 Mar - 30 Jun 2021' }
      ],
      contacts: [
        { id: 1, name: 'Emma Wilson', email: 'emma.wilson@email.com', phone: '+61 2 9876 5432' }
      ]
    },
    {
      id: 5,
      name: 'Carlos Rodriguez',
      email: 'c.rodriguez@email.com',
      code: 'CUST005',
      phone: '+34 91 123 4567',
      country: 'Spain',
      profilePic: 'img5.jpg',
      company: 'Spanish Innovations',
      contactEmail: 'info@spanishinnovations.com',
      contactPhone: '+34 91 123 4567',
      address: 'Madrid, Spain',
      campaigns: [
        { name: 'European Market', status: 'Completed', date: '01 Jan - 28 Feb 2021' }
      ],
      contacts: [
        { id: 1, name: 'Carlos Rodriguez', email: 'c.rodriguez@email.com', phone: '+34 91 123 4567' }
      ]
    },
    {
      id: 6,
      name: 'Lisa Chen',
      email: 'lisa.chen@email.com',
      code: 'CUST006',
      phone: '+86 10 8765 4321',
      country: 'China',
      profilePic: 'img6.jpg',
      company: 'Asia Pacific Corp',
      contactEmail: 'lisa@asiapacific.com',
      contactPhone: '+86 10 8765 4321',
      address: 'Beijing, China',
      campaigns: [
        { name: 'China Market', status: 'In Progress', date: '15 Jan - 15 Jul 2021' }
      ],
      contacts: [
        { id: 1, name: 'Lisa Chen', email: 'lisa.chen@email.com', phone: '+86 10 8765 4321' }
      ]
    },
    {
      id: 7,
      name: 'David Miller',
      email: 'd.miller@email.com',
      code: 'CUST007',
      phone: '+1 (555) 456-7890',
      country: 'United States',
      profilePic: 'img7.jpg',
      company: 'American Solutions',
      contactEmail: 'info@americansolutions.com',
      contactPhone: '+1 (555) 456-7890',
      address: 'New York, USA',
      campaigns: [
        { name: 'US Campaign', status: 'Completed', date: '01 Dec 2020 - 28 Feb 2021' }
      ],
      contacts: [
        { id: 1, name: 'David Miller', email: 'd.miller@email.com', phone: '+1 (555) 456-7890' }
      ]
    },
    {
      id: 8,
      name: 'Sophie Martin',
      email: 's.martin@email.com',
      code: 'CUST008',
      phone: '+33 1 2345 6789',
      country: 'France',
      profilePic: 'img8.jpg',
      company: 'French Technologies',
      contactEmail: 'contact@frenchtech.com',
      contactPhone: '+33 1 2345 6789',
      address: 'Paris, France',
      campaigns: [
        { name: 'EU Digital', status: 'Planning', date: '01 May - 31 Aug 2021' }
      ],
      contacts: [
        { id: 1, name: 'Sophie Martin', email: 's.martin@email.com', phone: '+33 1 2345 6789' }
      ]
    }
  ]);

  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleAddNew = () => {
    console.log('Add new customer');
  };

  const handleEdit = (customer) => {
    console.log('Edit customer:', customer);
  };

  const handleDeleteClick = (customer) => {
    setCustomerToDelete(customer);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (customerToDelete) {
      setCustomers(customers.filter(c => c.id !== customerToDelete.id));
      setShowDeleteModal(false);
      setCustomerToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setCustomerToDelete(null);
  };

  const handleRowClick = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerDetails(true);
  };

  const handleBackToList = () => {
    setShowCustomerDetails(false);
    setSelectedCustomer(null);
  };


  if (showCustomerDetails && selectedCustomer) {
    return <CustomerDetails customer={selectedCustomer} onBack={handleBackToList} />;
  }

  return (
    <div className="p-4 sm:p-6 bg-gray-50 dark:bg-dark-background min-h-screen w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Customers</h1>
        </div>
        <button
          onClick={handleAddNew}
          className="bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-3 rounded-xl md:rounded-2xl font-bold transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto justify-center shadow-xl text-sm sm:text-base"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New
        </button>
      </div>
      <div className="bg-white dark:bg-dark-card rounded-xl md:rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative">
          <div className="min-w-5xl w-full">
            <div className="grid grid-cols-12 gap-4 md:gap-6 p-4 md:p-6 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 font-bold text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide">
              <div className="col-span-4 lg:col-span-4">CLIENT DETAILS</div>
              <div className="col-span-2 lg:col-span-2">CODE</div>
              <div className="col-span-3 lg:col-span-3">PHONE</div>
              <div className="col-span-2 lg:col-span-2">COUNTRY</div>
              <div className="col-span-1 lg:col-span-1 text-center">ACTIONS</div>
            </div>
            <div className="hidden md:block">
              {customers.slice(0, 8).map((customer, index) => (
                <div
                  key={customer.id}
                  className={`grid grid-cols-12 gap-4 md:gap-6 p-4 md:p-6 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer ${
                    index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
                  }`}
                  onClick={() => handleRowClick(customer)}
                >
                  <div className="col-span-4 lg:col-span-4">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-gray-200 dark:border-slate-600">
                        <img 
                          src={imageMap[customer.profilePic]} 
                          alt={customer.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div 
                          className="w-full h-full from-blue-400 to-purple-500 rounded-full  items-center justify-center text-white font-bold text-sm hidden"
                        >
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-gray-900 dark:text-white text-base font-semibold truncate">
                          {customer.name}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400 text-sm truncate">
                          {customer.email}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 lg:col-span-2 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
                      {customer.code}
                    </div>
                  </div>
                  <div className="col-span-3 lg:col-span-3 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
                      {customer.phone}
                    </div>
                  </div>
                  <div className="col-span-2 lg:col-span-2 flex items-center">
                    <div className="text-gray-600 dark:text-gray-300 text-base font-medium truncate">
                      {customer.country}
                    </div>
                  </div>
                  <div className="col-span-1 lg:col-span-1 flex items-center justify-center">
                    <div className="flex justify-center items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => handleEdit(customer)}
                        className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
                        title="Edit Customer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(customer)}
                        className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
                        title="Delete Customer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden space-y-4 p-4">
          {customers.slice(0, 8).map((customer, index) => (
            <div
              key={customer.id}
              className={`p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer ${
                index % 2 === 0 ? 'bg-white dark:bg-dark-card' : 'bg-gray-50/50 dark:bg-slate-800/50'
              }`}
              onClick={() => handleRowClick(customer)}
            >
              <div className="flex justify-between items-start gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-2 border-gray-200 dark:border-slate-600">
                    <img 
                      src={imageMap[customer.profilePic]} 
                      alt={customer.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div 
                      className="w-full h-full  from-blue-400 to-purple-500 rounded-full items-center justify-center text-white font-bold text-xs hidden"
                    >
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-900 dark:text-white text-base font-semibold truncate">
                      {customer.name}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm truncate">
                      {customer.email}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1 shrink-0">
        
                  <div className="text-gray-600 dark:text-gray-300 text-xs">
                    {customer.code}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm mt-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">Phone:</span>
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 text-sm truncate">{customer.phone}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">Country:</span>
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 text-sm truncate">{customer.country}</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200 dark:border-slate-600">
                <span className="text-gray-500 dark:text-gray-400 text-xs">ID: {customer.id}</span>
                <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <button 
                    onClick={() => handleEdit(customer)}
                    className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
                    title="Edit Customer"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => handleDeleteClick(customer)}
                    className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm touch-button"
                    title="Delete Customer"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 dark:bg-slate-800 px-4 md:px-6 py-3 md:py-4 border-t border-gray-200 dark:border-slate-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="hidden sm:inline">Scroll horizontally for more</span>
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
                      Delete Customer
                    </h3>
                  </div>
                </div>
              </div>

              <div className="px-4 md:px-6 py-4 md:py-6">
                <div className="text-center mb-4">
                  <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 font-medium mb-2">
                    Are you sure you want to delete
                  </p>
                  <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 wrap-break-words">
                    {customerToDelete?.name}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                    This action cannot be undone and all customer data will be permanently removed.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <button
                    onClick={handleCancelDelete}
                    className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-800 dark:text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-2 sm:order-1 touch-button"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmDelete}
                    className="w-full bg-red-600 hover:bg-red-700 text-white px-4 md:px-6 py-3 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-1 sm:order-2 touch-button"
                  >
                    Delete Customer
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

export default Customers;