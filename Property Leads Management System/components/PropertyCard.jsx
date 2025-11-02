
// import React from 'react';
// import Icon from './Icon';

// const PropertyCard = ({ property, isSelected, onClick }) => {
//   const { name, type, address, image, year, beds, baths, price, realty, size, status } = property;

//   return (
//     <div 
//       className={`p-6 transition-all duration-300 cursor-pointer border-b-2 border-black ${
//         isSelected 
//           ? 'bg-purple-600 text-white' 
//           : 'bg-light-card dark:bg-dark-card'
//       }`}
//       onClick={onClick}
//     >
//       <div className="flex space-x-4">
//         <div className="relative shrink-0">
//           <img 
//             src={image} 
//             alt={name} 
//             className={`w-10 h-10 object-cover transition-all duration-300 ${
//               isSelected ? 'border-2 border-white' : ''
//             }`}
//             onError={(e) => {
//               console.log('Image failed to load:', image);
//               e.target.style.display = 'none';
//             }}
//           />
//           {!image && (
//             <div className={`w-10 h-10 flex items-center justify-center ${
//               isSelected ? 'bg-purple-500 border-2 border-white' : 'bg-gray-200 dark:bg-slate-700'
//             }`}>
//               <Icon name="home" className={`w-4 h-4 ${
//                 isSelected ? 'text-white' : 'text-gray-500'
//               }`} />
//             </div>
//           )}
          
//           {/* Selected Checkmark */}
//           {isSelected && (
//             <div className="absolute -top-1 -right-1 bg-white text-purple-600 rounded-full p-1 shadow-lg">
//               <Icon name="check" className="w-2 h-2" />
//             </div>
//           )}
//         </div>
        
//         <div className="flex-1 min-w-0 space-y-2">
//           <p className={`text-sm font-semibold truncate ${
//             isSelected ? 'text-purple-200' : 'text-primary'
//           }`}>
//             {realty}
//           </p>
//           <h3 className={`font-bold text-lg truncate ${
//             isSelected ? 'text-white' : 'text-light-text dark:text-dark-text'
//           }`}>
//             {name}
//           </h3>
//           <p className={`text-sm truncate ${
//             isSelected ? 'text-purple-200' : 'text-light-subtext dark:text-dark-subtext'
//           }`}>
//             {type}
//           </p>
//           <p className={`text-sm truncate ${
//             isSelected ? 'text-purple-200' : 'text-light-subtext dark:text-dark-subtext'
//           }`}>
//             {address}
//           </p>
//         </div>
//       </div>
      
//       {/* Price, Year, Beds, Baths in oval boxes */}
//       <div className="flex justify-between items-center mt-4">
//         <div className="flex flex-wrap gap-2 text-xs">
//           {/* Year Box */}
//           <span className={`flex items-center px-3 py-1 rounded-full font-semibold border border-black ${
//             isSelected 
//               ? 'bg-white text-purple-600' 
//               : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
//           }`}>
//             {year}
//           </span>
          
//           {/* Beds Box */}
//           <span className={`flex items-center px-3 py-1 rounded-full font-semibold border border-black ${
//             isSelected 
//               ? 'bg-white text-purple-600' 
//               : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
//           }`}>
//             <Icon name="bed" className={`w-3 h-3 mr-1 ${isSelected ? 'text-purple-600' : ''}`}/> 
//             {beds}
//           </span>
          
//           {/* Baths Box */}
//           <span className={`flex items-center px-3 py-1 rounded-full font-semibold border border-black ${
//             isSelected 
//               ? 'bg-white text-purple-600' 
//               : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
//           }`}>
//             <Icon name="bath" className={`w-3 h-3 mr-1 ${isSelected ? 'text-purple-600' : ''}`}/> 
//             {baths}
//           </span>
//         </div>
        
//         {/* Price Box */}
//         <span className={`px-3 py-1 rounded-full font-bold text-sm border border-black ${
//           isSelected 
//             ? 'bg-white text-purple-600' 
//             : 'bg-gray-100 dark:bg-slate-800 text-light-text dark:text-dark-text'
//         }`}>
//           ${price.toLocaleString()}
//         </span>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;






import React from 'react';
import Icon from './Icon';

const PropertyCard = ({ property, isSelected, onClick }) => {
  const { name, type, address, image, year, beds, baths, price, realty, size, status } = property;

  return (
    <div 
      className={`p-4 md:p-6 transition-all duration-300 cursor-pointer border-b-2 border-black ${
        isSelected 
          ? 'bg-purple-600 text-white' 
          : 'bg-light-card dark:bg-dark-card'
      }`}
      onClick={onClick}
    >
      <div className="flex space-x-3 md:space-x-4">
        <div className="relative shrink-0">
          <img 
            src={image} 
            alt={name} 
            className={`w-8 h-8 md:w-10 md:h-10 object-cover transition-all duration-300 ${
              isSelected ? 'border-2 border-white' : ''
            }`}
            onError={(e) => {
              console.log('Image failed to load:', image);
              e.target.style.display = 'none';
            }}
          />
          {!image && (
            <div className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center ${
              isSelected ? 'bg-purple-500 border-2 border-white' : 'bg-gray-200 dark:bg-slate-700'
            }`}>
              <Icon name="home" className={`w-3 h-3 md:w-4 md:h-4 ${
                isSelected ? 'text-white' : 'text-gray-500'
              }`} />
            </div>
          )}
          
          {/* Selected Checkmark */}
          {isSelected && (
            <div className="absolute -top-1 -right-1 bg-white text-purple-600 rounded-full p-1 shadow-lg">
              <Icon name="check" className="w-1.5 h-1.5 md:w-2 md:h-2" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0 space-y-1 md:space-y-2">
          <p className={`text-xs md:text-sm font-semibold truncate ${
            isSelected ? 'text-purple-200' : 'text-primary'
          }`}>
            {realty}
          </p>
          <h3 className={`font-bold text-base md:text-lg truncate ${
            isSelected ? 'text-white' : 'text-light-text dark:text-dark-text'
          }`}>
            {name}
          </h3>
          <p className={`text-xs md:text-sm truncate ${
            isSelected ? 'text-purple-200' : 'text-light-subtext dark:text-dark-subtext'
          }`}>
            {type}
          </p>
          <p className={`text-xs md:text-sm truncate ${
            isSelected ? 'text-purple-200' : 'text-light-subtext dark:text-dark-subtext'
          }`}>
            {address}
          </p>
        </div>
      </div>
      
      {/* Price, Year, Beds, Baths in oval boxes */}
      <div className="flex justify-between items-center mt-3 md:mt-4">
        <div className="flex flex-wrap gap-1 md:gap-2 text-xs">
          {/* Year Box */}
          <span className={`flex items-center px-2 md:px-3 py-1 rounded-full font-semibold border border-black ${
            isSelected 
              ? 'bg-white text-purple-600' 
              : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
          }`}>
            {year}
          </span>
          
          {/* Beds Box */}
          <span className={`flex items-center px-2 md:px-3 py-1 rounded-full font-semibold border border-black ${
            isSelected 
              ? 'bg-white text-purple-600' 
              : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
          }`}>
            <Icon name="bed" className={`w-2.5 h-2.5 md:w-3 md:h-3 mr-1 ${isSelected ? 'text-purple-600' : ''}`}/> 
            {beds}
          </span>
          
          {/* Baths Box */}
          <span className={`flex items-center px-2 md:px-3 py-1 rounded-full font-semibold border border-black ${
            isSelected 
              ? 'bg-white text-purple-600' 
              : 'bg-gray-100 dark:bg-slate-800 text-light-subtext dark:text-dark-subtext'
          }`}>
            <Icon name="bath" className={`w-2.5 h-2.5 md:w-3 md:h-3 mr-1 ${isSelected ? 'text-purple-600' : ''}`}/> 
            {baths}
          </span>
        </div>
        
        {/* Price Box */}
        <span className={`px-2 md:px-3 py-1 rounded-full font-bold text-xs md:text-sm border border-black ${
          isSelected 
            ? 'bg-white text-purple-600' 
            : 'bg-gray-100 dark:bg-slate-800 text-light-text dark:text-dark-text'
        }`}>
          ${price.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default PropertyCard;