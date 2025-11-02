import React from 'react';

const Icon = ({ name, ...props }) => {
  const icons = {
    
    settings: <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.008 1.11-1.212l.09-.034a1.125 1.125 0 011.32.962l.073.493a1.125 1.125 0 001.62.962l.37-.213a1.125 1.125 0 011.45.69l.09.349a1.125 1.125 0 001.08.69l.493-.073a1.125 1.125 0 011.32.962l.034.09a1.125 1.125 0 01-1.212 1.11l-.493-.074a1.125 1.125 0 00-.962 1.62l.213.37c.414.72.16 1.6-.69 1.45l-.349-.09a1.125 1.125 0 00-.69 1.08l.073.493a1.125 1.125 0 01-.962 1.32l-.09.034a1.125 1.125 0 01-1.11-1.212l-.074-.493a1.125 1.125 0 00-1.62-.962l-.37.213a1.125 1.125 0 01-1.45-.69l-.09-.349a1.125 1.125 0 00-1.08-.69l-.493.073a1.125 1.125 0 01-1.32-.962l-.034-.09a1.125 1.125 0 011.212-1.11l.493.074a1.125 1.125 0 00.962-1.62l-.213-.37a1.125 1.125 0 01.69-1.45l.349-.09a1.125 1.125 0 00.69-1.08l-.073-.493a1.125 1.125 0 01.962-1.32zM12 15a3 3 0 100-6 3 3 0 000 6z" />,
    sun: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-6.364-.386l1.591-1.591M3 12h2.25m.386-6.364l1.591 1.591" />,
    moon: <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />,
    chevronRight: <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />,
    chevronUp: <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />,
    chevronDown: <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />,

    bed: <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />,
    bath: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12c0-2.848 2.302-5.15 5.148-5.15s5.147 2.302 5.147 5.15c0 2.848-2.302 5.15-5.148 5.15S2.25 14.848 2.25 12zM12.75 12c0 2.848 2.302 5.15 5.148 5.15s5.148-2.302 5.148-5.15c0-2.848-2.302-5.15-5.148-5.15S12.75 9.152 12.75 12z" />,
    menu: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />,
    close: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  };

  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      {icons[name] || <circle cx="12" cy="12" r="10" />}
    </svg>
  );
};

export default Icon;