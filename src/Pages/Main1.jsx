// src/Pages/Main1.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import your background image and custom icon
import welcomeBgImage from '../Images/00.png';
import customIcon from '../Images/image 24.png';

const Main1 = () => {
  const navigate = useNavigate();

  const handleBeginCalibration = () => {
    // SecondWelcomePage par navigate karein
    navigate('/start-session'); // Yahan path update kiya
    console.log('Begin Calibration clicked, navigating to /welcome-step-2');
  };

  const textColor = "text-[#233C54]";
  const buttonBgColor = "bg-[#233C54]";
  const buttonHoverBgColor = "hover:bg-[#1a2c3f]";

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      <div className="absolute top-0 left-0 p-6 md:p-8 z-10">
        <img 
          src={customIcon} 
          alt="Clarity OS Logo" 
           className="h-10 w-auto md:h-27"
        />
      </div>
      <main className="relative z-10 flex flex-col items-center text-center px-4">
        <p className={`text-lg md:text-xl mb-2 ${textColor} font-sans`}>
          Welcome to
        </p>
        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold ${textColor} font-serif mb-4 md:mb-6`}>
          Clarity OS
        </h1>
        <p className={`text-base md:text-lg max-w-md md:max-w-lg ${textColor} font-sans mb-8 md:mb-12`}>
          Find focus amid the noise. Move forward with clarity.
        </p>
        <button
          onClick={handleBeginCalibration}
          className={`px-8 py-3 md:px-10 md:py-3.5 text-white font-medium text-base md:text-lg 
                      ${buttonBgColor} ${buttonHoverBgColor} 
                      rounded-lg shadow-md transition-colors duration-200 ease-in-out
                      transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a2c3f]`}
        >
          Begin Calibration
        </button>
      </main>
    </div>
  );
};

export default Main1;