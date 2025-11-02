

import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard.jsx';
import Icon from '../components/Icon.jsx';
import img1 from '../components/img1.png';
import img2 from '../components/img2.png';
import img3 from '../components/img3.png';

const PropertiesPage = ({ properties, onAddPropertyClick }) => {
  const [selectedProperty, setSelectedProperty] = useState(1);

  const sampleProperties = [
    {
      id: 1,
      name: "Keller Williams Elite Town Center",
      type: "2-floor unit",
      address: "2464 Royal Ln. Mesa,New jersey 45463",
      price: 750000,
      image: img1,
      year: 2017,
      beds: 4,
      baths: 3,
    },
    {
      id: 2,
      name: "FIT Realty",
      type: "2-floor unit",
      address: "4517 washing Ave. Manchester, Kentucky...",
      price: 450000,
      image: img2,
      size: "1,200 sq ft",
      year: 2021,
      beds: 2,
      baths: 2,
    },
    {
      id: 3,
      name: "All Pros Real Estate",
      type: "2-floor unit",
      address: "789 Ocean Drive, Malibu, CA",
      price: 1200000,
      image: img3,
      size: "3,200 sq ft",
      year: 2023,
      beds: 5,
      baths: 4,
    },
    {
      id: 4,
      name: "Beach Pros Realty Inc.",
      type: "2-floor unit",
      address: "101 Forest Road, Aspen, CO",
      price: 650000,
      image: img1,
      size: "1,800 sq ft",
      year: 2020,
      beds: 3,
      baths: 2,
    },
    {
      id: 5,
      name: "Beach Pros Realty Inc.",
      type: "2-floor unit",
      address: "101 Forest Road, Aspen, CO",
      price: 650000,
      image: img1,
      size: "1,800 sq ft",
      year: 2020,
      beds: 3,
      baths: 2,
    },
    {
      id: 6,
       name: "Beach Pros Realty Inc.",
      type: "2-floor unit",
      address: "101 Forest Road, Aspen, CO",
      price: 650000,
      image: img1,
      size: "1,800 sq ft",
      year: 2020,
      beds: 3,
      baths: 2,
    },
    {
      id: 7,
       name: "All Pros Real Estate",
      type: "2-floor unit",
      address: "789 Ocean Drive, Malibu, CA",
      price: 1200000,
      image: img3,
      size: "3,200 sq ft",
      year: 2023,
      beds: 5,
      baths: 4,
    },
    {
      id: 8,
       name: "All Pros Real Estate",
      type: "2-floor unit",
      address: "789 Ocean Drive, Malibu, CA",
      price: 1200000,
      image: img3,
      size: "3,200 sq ft",
      year: 2023,
      beds: 5,
      baths: 4,
    },
    {
      id: 9,
      name: "All Pros Real Estate",
      type: "2-floor unit",
      address: "789 Ocean Drive, Malibu, CA",
      price: 1200000,
      image: img3,
      size: "3,200 sq ft",
      year: 2023,
      beds: 5,
      baths: 4,
    },
    {
      id: 10,
      name: "Exit Reality",
      type: "2-floor unit",
      address: "707 Harbor View, Seattle, WA",
      price: 2200000,
      image: img1,
      size: "4,500 sq ft",
      year: 2021,
      beds: 6,
      baths: 5,
    },
    {
      id: 11,
     name: "Exit Reality",
      type: "2-floor unit",
      address: "707 Harbor View, Seattle, WA",
      price: 2200000,
      image: img1,
      size: "4,500 sq ft",
      year: 2021,
      beds: 6,
      baths: 5,
    },
    {
      id: 12,
      name: "Exit Reality",
      type: "2-floor unit",
      address: "707 Harbor View, Seattle, WA",
      price: 2200000,
      image: img1,
      size: "4,500 sq ft",
      year: 2021,
      beds: 6,
      baths: 5,
    },
    {
      id: 13,
    name: "FIT Realty",
      type: "2-floor unit",
      address: "4517 washing Ave. Manchester, Kentucky...",
      price: 450000,
      image: img2,
      size: "1,200 sq ft",
      year: 2021,
      beds: 2,
      baths: 2,
    },
    {
      id: 14,
    name: "FIT Realty",
      type: "2-floor unit",
      address: "4517 washing Ave. Manchester, Kentucky...",
      price: 450000,
      image: img2,
      size: "1,200 sq ft",
      year: 2021,
      beds: 2,
      baths: 2,
    },
    {
      id: 15,
     name: "FIT Realty",
      type: "2-floor unit",
      address: "4517 washing Ave. Manchester, Kentucky...",
      price: 450000,
      image: img2,
      size: "1,200 sq ft",
      year: 2021,
      beds: 2,
      baths: 2,
    },
    {
      id: 16,
      name: "Bold Realty",
      type: "2-floor unit",
      address: "1313 Highrise Blvd, Houston, TX",
      price: 720000,
      image: img1,
      size: "1,600 sq ft",
      year: 2023,
      beds: 2,
      baths: 2,
    },
    {
      id: 17,
      name: "Bold Realty",
      type: "2-floor unit",
      address: "1313 Highrise Blvd, Houston, TX",
      price: 720000,
      image: img1,
      size: "1,600 sq ft",
      year: 2023,
      beds: 2,
      baths: 2,
    },
    {
      id: 18,
       name: "Bold Realty",
      type: "2-floor unit",
      address: "1313 Highrise Blvd, Houston, TX",
      price: 720000,
      image: img1,
      size: "1,600 sq ft",
      year: 2023,
      beds: 2,
      baths: 2,
    }
  ];

  const handlePropertyClick = (propertyId) => {
    setSelectedProperty(propertyId);
  };

  return (
    <div className="space-y-6 h-full overflow-y-auto no-scrollbar p-6 bg-white">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="w-full lg:w-auto">
          <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 min-w-[250px]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Icon name="search" className="w-5 h-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search properties..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200 placeholder-gray-500"
            />
          </div>
          <div className="relative flex-1 sm:flex-none min-w-[170px]">
            <select className="appearance-none w-full pl-3 pr-8 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
              <option>All Properties</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>Beach House</option>
              <option>Cabin</option>
              <option>Loft</option>
              <option>Family Home</option>
              <option>Penthouse</option>
              <option>Cottage</option>
              <option>Condominium</option>
              <option>Estate</option>
              <option>Townhouse</option>
              <option>Duplex</option>
              <option>Retreat</option>
              <option>Studio</option>
              <option>Farmhouse</option>
              <option>Townhome</option>
            </select>
            <Icon name="chevronDown" className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <button 
            onClick={onAddPropertyClick} 
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow-md"
          >
            Add Property
          </button>
        </div>
      </div>
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {sampleProperties.map((prop) => (
            <PropertyCard 
              key={prop.id} 
              property={prop} 
              isSelected={prop.id === selectedProperty}
              onClick={() => handlePropertyClick(prop.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertiesPage;





// import React, { useState } from 'react';
// import PropertyCard from '../components/PropertyCard.jsx';
// import Icon from '../components/Icon.jsx';
// import img1 from '../components/img1.png';
// import img2 from '../components/img2.png';
// import img3 from '../components/img3.png';

// const PropertiesPage = ({ properties, onAddPropertyClick }) => {
//   const [selectedProperty, setSelectedProperty] = useState(1);

//   const sampleProperties = [
//     {
//       id: 1,
//       name: "Keller Williams Elite Town Center",
//       type: "2-floor unit",
//       address: "2464 Royal Ln. Mesa,New jersey 45463",
//       price: 750000,
//       image: img1,
//       year: 2017,
//       beds: 4,
//       baths: 3,
//     },
//     {
//       id: 2,
//       name: "FIT Realty",
//       type: "2-floor unit",
//       address: "4517 washing Ave. Manchester, Kentucky...",
//       price: 450000,
//       image: img2,
//       size: "1,200 sq ft",
//       year: 2021,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 3,
//       name: "All Pros Real Estate",
//       type: "2-floor unit",
//       address: "789 Ocean Drive, Malibu, CA",
//       price: 1200000,
//       image: img3,
//       size: "3,200 sq ft",
//       year: 2023,
//       beds: 5,
//       baths: 4,
//     },
//     {
//       id: 4,
//       name: "Beach Pros Realty Inc.",
//       type: "2-floor unit",
//       address: "101 Forest Road, Aspen, CO",
//       price: 650000,
//       image: img1,
//       size: "1,800 sq ft",
//       year: 2020,
//       beds: 3,
//       baths: 2,
//     },
//     {
//       id: 5,
//       name: "Beach Pros Realty Inc.",
//       type: "2-floor unit",
//       address: "101 Forest Road, Aspen, CO",
//       price: 650000,
//       image: img1,
//       size: "1,800 sq ft",
//       year: 2020,
//       beds: 3,
//       baths: 2,
//     },
//     {
//       id: 6,
//        name: "Beach Pros Realty Inc.",
//       type: "2-floor unit",
//       address: "101 Forest Road, Aspen, CO",
//       price: 650000,
//       image: img1,
//       size: "1,800 sq ft",
//       year: 2020,
//       beds: 3,
//       baths: 2,
//     },
//     {
//       id: 7,
//        name: "All Pros Real Estate",
//       type: "2-floor unit",
//       address: "789 Ocean Drive, Malibu, CA",
//       price: 1200000,
//       image: img3,
//       size: "3,200 sq ft",
//       year: 2023,
//       beds: 5,
//       baths: 4,
//     },
//     {
//       id: 8,
//        name: "All Pros Real Estate",
//       type: "2-floor unit",
//       address: "789 Ocean Drive, Malibu, CA",
//       price: 1200000,
//       image: img3,
//       size: "3,200 sq ft",
//       year: 2023,
//       beds: 5,
//       baths: 4,
//     },
//     {
//       id: 9,
//       name: "All Pros Real Estate",
//       type: "2-floor unit",
//       address: "789 Ocean Drive, Malibu, CA",
//       price: 1200000,
//       image: img3,
//       size: "3,200 sq ft",
//       year: 2023,
//       beds: 5,
//       baths: 4,
//     },
//     {
//       id: 10,
//       name: "Exit Reality",
//       type: "2-floor unit",
//       address: "707 Harbor View, Seattle, WA",
//       price: 2200000,
//       image: img1,
//       size: "4,500 sq ft",
//       year: 2021,
//       beds: 6,
//       baths: 5,
//     },
//     {
//       id: 11,
//      name: "Exit Reality",
//       type: "2-floor unit",
//       address: "707 Harbor View, Seattle, WA",
//       price: 2200000,
//       image: img1,
//       size: "4,500 sq ft",
//       year: 2021,
//       beds: 6,
//       baths: 5,
//     },
//     {
//       id: 12,
//       name: "Exit Reality",
//       type: "2-floor unit",
//       address: "707 Harbor View, Seattle, WA",
//       price: 2200000,
//       image: img1,
//       size: "4,500 sq ft",
//       year: 2021,
//       beds: 6,
//       baths: 5,
//     },
//     {
//       id: 13,
//     name: "FIT Realty",
//       type: "2-floor unit",
//       address: "4517 washing Ave. Manchester, Kentucky...",
//       price: 450000,
//       image: img2,
//       size: "1,200 sq ft",
//       year: 2021,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 14,
//     name: "FIT Realty",
//       type: "2-floor unit",
//       address: "4517 washing Ave. Manchester, Kentucky...",
//       price: 450000,
//       image: img2,
//       size: "1,200 sq ft",
//       year: 2021,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 15,
//      name: "FIT Realty",
//       type: "2-floor unit",
//       address: "4517 washing Ave. Manchester, Kentucky...",
//       price: 450000,
//       image: img2,
//       size: "1,200 sq ft",
//       year: 2021,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 16,
//       name: "Bold Realty",
//       type: "2-floor unit",
//       address: "1313 Highrise Blvd, Houston, TX",
//       price: 720000,
//       image: img1,
//       size: "1,600 sq ft",
//       year: 2023,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 17,
//       name: "Bold Realty",
//       type: "2-floor unit",
//       address: "1313 Highrise Blvd, Houston, TX",
//       price: 720000,
//       image: img1,
//       size: "1,600 sq ft",
//       year: 2023,
//       beds: 2,
//       baths: 2,
//     },
//     {
//       id: 18,
//        name: "Bold Realty",
//       type: "2-floor unit",
//       address: "1313 Highrise Blvd, Houston, TX",
//       price: 720000,
//       image: img1,
//       size: "1,600 sq ft",
//       year: 2023,
//       beds: 2,
//       baths: 2,
//     }
//   ];

//   const handlePropertyClick = (propertyId) => {
//     setSelectedProperty(propertyId);
//   };

//   return (
//     <div className="space-y-4 md:space-y-6 h-full overflow-y-auto no-scrollbar p-4 md:p-6 bg-white">
//       {/* Single Row Header with Search and Controls */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 md:gap-4 mb-4 md:mb-6">
//         {/* Page Title */}
//         <div className="w-full lg:w-auto">
//           <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Properties</h1>
//         </div>
        
//         {/* Search, Filter and Add Property in one row */}
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
//           {/* Search Bar */}
//           <div className="relative flex-1 min-w-[200px]">
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//               <Icon name="search" className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
//             </div>
//             <input 
//               type="text" 
//               placeholder="Search properties..." 
//               className="w-full pl-9 pr-4 py-2 md:py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs md:text-sm transition-all duration-200 placeholder-gray-500"
//             />
//           </div>
          
//           {/* Filter Dropdown */}
//           <div className="relative flex-1 sm:flex-none min-w-[150px]">
//             <select className="appearance-none w-full pl-3 pr-8 py-2 md:py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs md:text-sm">
//               <option>All Properties</option>
//               <option>Villa</option>
//               <option>Apartment</option>
//               <option>Beach House</option>
//               <option>Cabin</option>
//               <option>Loft</option>
//               <option>Family Home</option>
//               <option>Penthouse</option>
//               <option>Cottage</option>
//               <option>Condominium</option>
//               <option>Estate</option>
//               <option>Townhouse</option>
//               <option>Duplex</option>
//               <option>Retreat</option>
//               <option>Studio</option>
//               <option>Farmhouse</option>
//               <option>Townhome</option>
//             </select>
//             <Icon name="chevronDown" className="w-3 h-3 md:w-4 md:h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           </div>
          
//           {/* Add Property Button */}
//           <button 
//             onClick={onAddPropertyClick} 
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-medium text-xs md:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow-md"
//           >
//             Add Property
//           </button>
//         </div>
//       </div>

//       {/* Properties Grid Section */}
//       <div className="mb-6 md:mb-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6">
//           {sampleProperties.map((prop) => (
//             <PropertyCard 
//               key={prop.id} 
//               property={prop} 
//               isSelected={prop.id === selectedProperty}
//               onClick={() => handlePropertyClick(prop.id)}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertiesPage;