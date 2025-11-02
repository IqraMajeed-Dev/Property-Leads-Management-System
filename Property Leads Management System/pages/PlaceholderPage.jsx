import React from 'react';

const PlaceholderPage = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl font-bold text-light-text dark:text-dark-text mb-4">{title}</h1>
      <p className="text-lg text-light-subtext dark:text-dark-subtext">This page is under construction.</p>
    </div>
  );
};

export default PlaceholderPage;