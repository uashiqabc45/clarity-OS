// src/Pages/Newchat.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import welcomeBgImage from '../Images/00.png';
import customIconLogo from '../Images/image 24.png';
import { Sidebar } from '../components/sidebarr';

const Newchat = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [inputValue, setInputValue] = useState('');
  const [sidebarOn, setSidebarOn] = useState(true);

  const shouldBeInitiallyCollapsed = location.pathname === '/settings';

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = () => {
    if (inputValue.trim() === '') return;
    navigate(``);
    console.log('Submitted:', inputValue);
  };

  const handleSuggestionClick = (suggestionText) => {
    setInputValue(suggestionText);
  };

  return (
    <div className="flex h-screen bg-gray-100 ">
      <Sidebar
        sidebarOn={sidebarOn}
        setSidebarOn={setSidebarOn}
        initialIsCollapsed={shouldBeInitiallyCollapsed}
      />

      {/* Parent container for the main content area */}
      <div
        // CHANGED: justify-center to justify-start
        className="flex-1 h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative overflow-y-auto "
        style={{ backgroundImage: `url(${welcomeBgImage})` }}
      >
        {/* Absolute positioned header elements */}
        <div className="absolute top-8 left-8 flex flex-col items-center gap-4 z-10">
        
          <button
            onClick={() => setSidebarOn((prev) => !prev)}
            className="relative inline-block w-12 h-7 align-middle select-none focus:outline-none"
            aria-label="Toggle sidebar"
          >
            <div className={`block w-12 h-7 rounded-full transition-colors duration-200 ${sidebarOn ? '' : 'bg-gray-500'}`}></div>
            <div
              className={`absolute top-0.5 transition-all duration-200 w-6 h-6 rounded-full bg-white border border-gray-300 ${sidebarOn ? 'left-5' : 'left-1'}`}
            ></div>
          </button>
        </div>

        {/* Main content block */}
        <main 
          // CHANGED: pt-24 md:pt-28 to pt-16 md:pt-20 (or adjust as needed)
          className={`flex flex-col items-center text-center px-4 pt-16 md:pt-20 w-full max-w-2xl z-10 ${sidebarOn ? 'ml-72' : 'ml-0'} transition-all duration-300`}
        >
          <h1
            className="font-sans font-semibold text-[32px] sm:text-[36px] leading-tight text-[#23272F] mb-10 md:mb-12 text-center"
          >
            Start wherever you are - I'm here.
          </h1>

          <div className="relative w-full flex items-center bg-white rounded-xl mb-7 shadow-none border-none">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="what's on your mind?"
              className="w-full flex-grow pl-6 pr-16 py-6 bg-transparent text-gray-800 placeholder-gray-500 text-lg focus:outline-none rounded-xl tracking-tight font-normal"
            />
            <button
              onClick={handleSubmit}
              disabled={!inputValue.trim()}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center p-2 text-black disabled:opacity-30 transition-all duration-200 ease-in-out cursor-pointer hover:scale-110 focus:outline-none"
              aria-label="Send message"
              style={{ cursor: 'pointer' }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
                className="transition-all c duration-200 ease-in-out"
              >
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
              </svg>
            </button>
          </div>

          <div className="flex flex-row sm:flex-row justify-center items-center gap-3 w-full px-4 sm:px-0">
            <button
              onClick={() => handleSuggestionClick("what's on your mind today?")}
              className="w-full sm:flex-1 px-4 py-3 bg-[#F4E6DA] text-gray-800 font-medium text-sm sm:text-base rounded-lg shadow-sm border border-[#DDCBBF] hover:bg-[#EADBCF] transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-200 text-center mb-1 sm:mb-0"
            >
              what's on your mind today?
            </button>
            <button
              onClick={() => handleSuggestionClick("Is anything feeling confusing?")}
              className="w-full sm:flex-1 px-4 py-3 bg-[#F4E6DA] text-gray-800 font-medium text-sm sm:text-base rounded-lg shadow-sm border border-[#DDCBBF] hover:bg-[#EADBCF] transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-200 text-center mb-1 sm:mb-0"
            >
              Is anything feeling confusing?
            </button>
            <button
              onClick={() => handleSuggestionClick("Is anything feeling challenging?")}
              className="w-full sm:flex-1 px-4 py-3 bg-[#F4E6DA] text-gray-800 font-medium text-sm sm:text-base rounded-lg shadow-sm border border-[#DDCBBF] hover:bg-[#EADBCF] transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-200 text-center"
            >
              Is anything feeling challenging? 
            </button>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Newchat;