// src/Pages/WelcomeInPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import your background image and custom icon (ensure paths are correct)
import welcomeBgImage from '../Images/00.png'; // Assuming same background
import customIcon from '../Images/image 24.png';   // Assuming same icon

const WelcomeInPage = () => {
  const navigate = useNavigate();

  const handleStartSession = () => {
    // Navigate to the next page, which is assumed to be the page
    // created in the previous step (ThirdWelcomePage.jsx).
    // Adjust the route '/third-welcome-page' as per your actual routing setup.
    navigate('/question-one'); 
  };

  return (
    <div 
      className='relative h-screen w-screen bg-cover bg-center bg-no-repeat font-sans' 
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      {/* Top left icon */}
      <img
        src={customIcon}
        alt="Site Icon"
        className="h-20 w-20 absolute top-8 left-8"
      />
      
      <div className="h-screen w-screen flex flex-col items-center justify-center text-center px-4">
        {/* Content container with max-width to control text wrapping */}
        <main className="relative z-10 flex flex-col items-center max-w-md md:max-w-lg"> {/* Adjusted max-width */}
          
          {/* Main heading */}
          <h1 className="font-serif text-6xl md:text-7xl font-bold text-[#233C54] mb-6">
            Welcome in.
          </h1>
          
          {/* Sub-heading 1 */}
          <p className="text-xl md:text-2xl text-[#233C54] font-normal mb-3"> {/* font-normal explicitly */}
            You're almost ready to begin your first session.
          </p>
          
          {/* Sub-heading 2 */}
          <p className="text-1xl md:text-2xl text-[#233C54] font-bold mb-10">
            These next 3 questions will align your session
            with what matters most right now.
          </p>
          
          {/* Start button */}
          <button
            onClick={handleStartSession}
            className="bg-[#233C54] hover:bg-[#1a2c3f] text-white text-lg font-semibold py-3 px-8 rounded-md shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#233C54] focus:ring-opacity-50"
          >
            Start My Session
          </button>
        </main>
      </div>
    </div>
  );
};

export default WelcomeInPage;