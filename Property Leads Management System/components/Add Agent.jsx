
// import React, { useState, useEffect } from 'react';
// import { Page } from '../types';
// import AgentProfileImg from '../components/agent-img.jpg';

// const AddAgent = ({ setCurrentPage, currentAgent, onSaveAgent }) => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     username: '',
//     email: '',
//     phoneNumber: '',
//     profilePicture: null
//   });

//   const [previewImage, setPreviewImage] = useState(AgentProfileImg);

//   useEffect(() => {
//     if (currentAgent) {
//       // If editing, pre-fill the form with agent data
//       setFormData({
//         firstName: currentAgent.firstName || currentAgent.name.split(' ')[0] || '',
//         lastName: currentAgent.lastName || currentAgent.name.split(' ')[1] || '',
//         username: currentAgent.username || '',
//         email: currentAgent.email || '',
//         phoneNumber: currentAgent.phoneNumber || currentAgent.contact || '',
//         profilePicture: null
//       });
//     }
//   }, [currentAgent]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData(prev => ({
//         ...prev,
//         profilePicture: file
//       }));
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreviewImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     const agentData = {
//       ...formData,
//       id: currentAgent ? currentAgent.id : Date.now(),
//       name: `${formData.firstName} ${formData.lastName}`,
//       contact: formData.phoneNumber,
//       campaigns: currentAgent ? currentAgent.campaigns : Math.floor(Math.random() * 20) + 1,
//       status: currentAgent ? currentAgent.status : 'Active'
//     };

//     if (currentAgent) {
//       onSaveAgent(agentData, 'edit');
//     } else {
//       onSaveAgent(agentData, 'add');
//     }
//   };

//   const handleBack = () => {
//     setCurrentPage(Page.Agents);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-dark-background">
//       {/* Header Section */}
//       <div className="bg-white dark:bg-dark-card shadow-sm border-b border-gray-200 dark:border-slate-700">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center py-6">
//             <div className="flex items-center">
//               <button
//                 onClick={handleBack}
//                 className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors mr-6"
//               >
//               </button>
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//                 {currentAgent ? 'Edit Agent' : 'Add New Agent'}
//               </h1>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-4xl mx-auto">
//           {/* Profile Picture Section */}
//           <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6 mb-6">
//             <div className="flex flex-col items-center">
//               <div className="relative">
//                 <img
//                   src={previewImage}
//                   alt="Profile Preview"
//                   className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 dark:border-slate-600"
//                 />
//                 <label htmlFor="profile-upload" className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors">
//                   <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
//                   </svg>
//                   <input
//                     id="profile-upload"
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageChange}
//                     className="hidden"
//                   />
//                 </label>
//               </div>
//               <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 text-center">
//                 Update your avatar by clicking the image beside.
//               </p>
//             </div>
//           </div>

//           {/* Form Section */}
//           <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-card rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* First Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   First Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
//                   placeholder="Enter first name"
//                 />
//               </div>

//               {/* Last Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   Last Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
//                   placeholder="Enter last name"
//                 />
//               </div>

//               {/* Username */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   Username *
//                 </label>
//                 <input
//                   type="text"
//                   name="username"
//                   value={formData.username}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
//                   placeholder="Enter username"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
//                   placeholder="Enter email address"
//                 />
//               </div>

//               {/* Phone Number */}
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                   Phone Number *
//                 </label>
//                 <input
//                   type="tel"
//                   name="phoneNumber"
//                   value={formData.phoneNumber}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
//                   placeholder="Enter phone number"
//                 />
//               </div>
//             </div>

//             {/* Buttons - Updated for better responsiveness */}
//             <div className="mt-8 flex flex-col sm:flex-row gap-4">
//               <button
//                 type="button"
//                 onClick={handleBack}
//                 className="w-full bg-gray-300 hover:bg-gray-400 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-700 dark:text-white px-8 py-4 rounded-lg font-medium transition-colors duration-200 text-base order-2 sm:order-1"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-colors duration-200 text-base order-1 sm:order-2"
//               >
//                 {currentAgent ? 'Update Agent' : 'Add Agent'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddAgent;




import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import AgentProfileImg from '../components/agent-img.jpg';

const AddAgent = ({ setCurrentPage, currentAgent, onSaveAgent }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phoneNumber: '',
    profilePicture: null
  });

  const [previewImage, setPreviewImage] = useState(AgentProfileImg);

  useEffect(() => {
    if (currentAgent) {
      setFormData({
        firstName: currentAgent.firstName || currentAgent.name.split(' ')[0] || '',
        lastName: currentAgent.lastName || currentAgent.name.split(' ')[1] || '',
        username: currentAgent.username || '',
        email: currentAgent.email || '',
        phoneNumber: currentAgent.phoneNumber || currentAgent.contact || '',
        profilePicture: null
      });
    }
  }, [currentAgent]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        profilePicture: file
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const agentData = {
      ...formData,
      id: currentAgent ? currentAgent.id : Date.now(),
      name: `${formData.firstName} ${formData.lastName}`,
      contact: formData.phoneNumber,
      campaigns: currentAgent ? currentAgent.campaigns : Math.floor(Math.random() * 20) + 1,
      status: currentAgent ? currentAgent.status : 'Active'
    };

    if (currentAgent) {
      onSaveAgent(agentData, 'edit');
    } else {
      onSaveAgent(agentData, 'add');
    }
  };

  const handleBack = () => {
    setCurrentPage(Page.Agents);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-background">
      <div className="bg-white dark:bg-dark-card shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 md:py-6">
            <div className="flex items-center">
             
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                {currentAgent ? 'Edit Agent' : 'Add New Agent'}
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-6 md:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-dark-card rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-4 md:p-6 mb-6">
            <div className="flex flex-col items-center">
              <div className="relative">
                <img
                  src={previewImage}
                  alt="Profile Preview"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-gray-200 dark:border-slate-600"
                />
                <label htmlFor="profile-upload" className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="mt-3 md:mt-4 text-xs md:text-sm text-gray-600 dark:text-gray-400 text-center">
                Update your avatar by clicking the image beside.
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-card rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
                  placeholder="Enter last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
                  placeholder="Enter username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
                  placeholder="Enter email address"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-colors"
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4">
              <button
                type="button"
                onClick={handleBack}
                className="w-full bg-gray-300 hover:bg-gray-400 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-700 dark:text-white px-4 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-2 sm:order-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors duration-200 text-sm md:text-base order-1 sm:order-2"
              >
                {currentAgent ? 'Update Agent' : 'Add Agent'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddAgent;