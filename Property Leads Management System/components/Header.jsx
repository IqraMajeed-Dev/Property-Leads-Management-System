
// import React, { useState } from "react";
// import { CiSearch } from "react-icons/ci";
// import { FiMail, FiBell, FiChevronDown } from "react-icons/fi";

// const Header = () => {
//   const [searchQuery, setSearchQuery] = useState("");

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);

//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     console.log("Search query:", searchQuery);
//   };

//   return (
//     <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm w-full">
//       {/* 🔍 Search Bar */}
//       <form
//         onSubmit={handleSearchSubmit}
//         className="flex items-center bg-gray-50 border border-gray-100 rounded-full px-6 py-2 w-[420px] shadow-sm"
//       >
//         {/* Search Icon */}
//         <CiSearch className="text-gray-400 w-5 h-5 mr-5" />

//         {/* Input */}
//         <input
//           type="text"
//           placeholder="Search Product or name"
//           value={searchQuery}
//           onChange={handleSearchChange}
//           className="flex-1 bg-transparent border-none outline-none text-gray-600 placeholder-gray-400 text-sm"
//         />
//       </form>

//       {/* 🔔 Right Section */}
//       <div className="flex items-center space-x-4">
//         <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
//           <FiMail className="text-gray-600 w-5 h-5" />
//         </button>
//         <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
//           <FiBell className="text-gray-600 w-5 h-5" />
//         </button>

//         <div className="h-6 w-px bg-gray-300"></div>

//         <div className="flex items-center space-x-2 cursor-pointer">
//           <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-300 bg-gray-200">
//             <img
//               src="/src/components/Elipse 3.png"
//               alt="Profile"
//               className="w-full h-full object-cover"
//               onError={(e) => {
//                 e.target.style.display = "none";
//                 const parent = e.target.parentElement;
//                 parent.classList.add(
//                   "flex",
//                   "items-center",
//                   "justify-center",
//                   "bg-gray-500"
//                 );
//                 parent.innerHTML =
//                   '<span class="text-white text-xs font-semibold">RA</span>';
//               }}
//             />
//           </div>
//           <p className="hidden sm:block font-semibold text-gray-800 text-sm">
//             Rifqi Arkaanul
//           </p>
//           <FiChevronDown className="text-gray-600 w-4 h-4" />
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;





import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FiMail, FiBell, FiChevronDown } from "react-icons/fi";

const Header = ({ onMenuClick }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 bg-white shadow-sm w-full">
      <button 
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors mr-2"
      >
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <form
        onSubmit={handleSearchSubmit}
        className="flex items-center bg-gray-50 border border-gray-100 rounded-full px-3 md:px-6 py-2 flex-1 max-w-xs md:max-w-md lg:max-w-lg"
      >
        <CiSearch className="text-gray-400 w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
        <input
          type="text"
          placeholder="Search Product or name"
          value={searchQuery}
          onChange={handleSearchChange}
          className="flex-1 bg-transparent border-none outline-none text-gray-600 placeholder-gray-400 text-xs md:text-sm"
        />
      </form>
      <div className="flex items-center space-x-2 md:space-x-4">
        <button className="p-1 md:p-2 rounded-full hover:bg-gray-100 transition-colors">
          <FiMail className="text-gray-600 w-4 h-4 md:w-5 md:h-5" />
        </button>
        <button className="p-1 md:p-2 rounded-full hover:bg-gray-100 transition-colors">
          <FiBell className="text-gray-600 w-4 h-4 md:w-5 md:h-5" />
        </button>

        <div className="h-4 md:h-6 w-px bg-gray-300 hidden sm:block"></div>

        <div className="flex items-center space-x-1 md:space-x-2 cursor-pointer">
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full overflow-hidden border border-gray-300 bg-gray-200">
            <img
              src="/src/components/Elipse 3.png"
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                const parent = e.target.parentElement;
                parent.classList.add(
                  "flex",
                  "items-center",
                  "justify-center",
                  "bg-gray-500"
                );
                parent.innerHTML =
                  '<span class="text-white text-xs font-semibold">RA</span>';
              }}
            />
          </div>
          <p className="hidden sm:block font-semibold text-gray-800 text-xs md:text-sm">
            Rifqi Arkaanul
          </p>
          <FiChevronDown className="text-gray-600 w-3 h-3 md:w-4 md:h-4" />
        </div>
      </div>
    </header>
  );
};

export default Header;