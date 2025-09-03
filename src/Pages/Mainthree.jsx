// src/Pages/thirdWelcomePage.jsx (Updated to match exact UI from image)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import your background image and custom icon
// Make sure these paths are correct and the images match the visual description.
// welcomeBgImage: hazy mountain landscape
// customIcon: circular geometric logo
import welcomeBgImage from '../Images/00.png'; 
import customIcon from '../Images/image 24.png';

const ThirdWelcomePage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  
  const handleNext = () => {
    // Logic to handle the input value can be added here (e.g., save to state/context)
    navigate('/welcome-in'); // Navigate to the next page
  };
  
  return (
    <div className='relative h-screen w-screen bg-cover bg-center bg-no-repeat font-sans' style={{
      backgroundImage: `url(${welcomeBgImage})`,
    }}>
      {/* Top left icon */}
      <img
        src={customIcon}
        alt="Site Icon"
        className="h-20 w-20 absolute top-8 left-8"
      />
      
      <div className="h-screen w-screen flex flex-col items-center justify-center px-4">
        <main className="relative z-10 flex flex-col items-center text-center max-w-lg w-full"> {/* max-w-lg from original code */}
          
          {/* Main heading */}
          <div className="mb-9 w-3xl  ">
            <h1 className="text-2xl font-medium text-[#233C54] leading-tight mb-1"> {/* text-3xl matches general style */}
              You're not behind. You're not late.
            </h1>
            <h2 className="text-3xl font-medium text-[#233C54] leading-tight">
              You're exactly where you're meant to be.
            </h2>
          </div>
          
          {/* Subtext */}
          <div className="mb-10">
            <p className="text-lg text-[#666B78] font-normal leading-relaxed"> {/* text-[#666B78] is close to image's rgb(102,107,120) */}
              Answer 3 quick questions so I can reflect back where you are. {/* Changed from 3 to 5 */}
            </p>
          </div>
          
          {/* Card container */}
          <div className="bg-white rounded-lg shadow-xl w-full overflow-hidden"> {/* rounded-lg for slightly less roundness than -2xl, overflow-hidden for button bar */}
            
            {/* Content area (white part) */}
            <div className="px-8 pt-8 pb-5"> {/* Padding adjusted: less bottom padding to keep helper text closer to the button bar */}
              <label htmlFor="loudInput" className="block text-left text-[#233C54] text-lg font-medium mb-3"> {/* mb-3 for spacing, text-lg font-medium matches image */}
                What feels loud in your life right now? <span className="text-red-500">*</span>
              </label>
              
              <input
                id="loudInput"
                type="text" /* Changed from textarea to input for single line */
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#233C54] focus:border-[#233C54] text-gray-700 text-base mb-2"
                // Standard input styling, py-3 for height, rounded-md, mb-2 for spacing before helper text
              />
              
              <p className="text-xs text-gray-500 text-left"> {/* text-xs for small helper text, text-gray-500 for light color */}
                Loud* could be good, hard, or unclear. There's no wrong answer.
              </p>
            </div>
            
            {/* Next button bar (dark part) */}
            <div className="bg-[#233C54] hover:bg-[#1a2c3f] transition-colors duration-200">
              <button
                onClick={handleNext}
                className="w-full py-3.5 text-base font-semibold text-white flex items-center justify-center" // py-3.5 for button height, text-base for font size
              >
                NEXT 
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  {/* Standard right arrow SVG, similar to → */}
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ThirdWelcomePage;;