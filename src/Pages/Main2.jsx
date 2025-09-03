// src/Pages/SecondWelcomePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

// --- IMPORTANT: REPLACE THESE PATHS WITH YOUR ACTUAL IMAGE FILES ---
import pageBackgroundImage from '../Images/00.png'; // e.g., ../Images/mountains-bg.jpg
import clarityOsLogo from '../Images/image 24.png';      // e.g., ../Images/clarity-logo.png

const SecondWelcomePage = () => {
  const navigate = useNavigate();

  const handleBegin = () => {
    // Navigate to the next page
    navigate('/start-session'); // Replace with your desired route
    console.log('Start My Session clicked');
  };

  // Define colors (adjust if needed to perfectly match your image)
  const primaryTextColor = "#2E3A48"; // Dark blue/charcoal for text
  const buttonBackgroundColor = "#2E3A48"; // Same for button background
  const buttonHoverBackgroundColor = "#232C37"; // A darker shade for hover

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative p-4 sm:p-6"
      style={{ 
        backgroundImage: `url(${pageBackgroundImage})`,
        // Base font for subtext and button - overridden for main heading
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" 
      }}
    >
      {/* Clarity OS Logo - Top Left */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 flex flex-col items-center z-20">
        <img 
          src={clarityOsLogo} 
          alt="Clarity OS Logo" 
          className="h-12 w-auto md:h-25 mb-1" // Adjusted for potentially non-square logo, w-auto maintains aspect ratio
        />
     
      </div>

      {/* Main Content - Centered */}
      <main className="relative z-10 flex flex-col items-center text-center max-w-xl lg:max-w-2xl mx-auto">
        {/* Main Welcome Heading */}
        <h1
          className="mb-6 md:mb-8 leading-tight"
          style={{
            fontFamily: "'Georgia', 'Times New Roman', Times, serif", // Prominent serif font
            fontSize: 'clamp(3.2rem, 9vw, 5rem)', // Responsive: ~51px to 80px
            fontWeight: '600', // Semi-bold or bold
            color: primaryTextColor,
          }}
        >
          Welcome in.
        </h1>

        {/* Sub-headings */}
        <div 
            className="mb-10 md:mb-12 space-y-3 px-2"
            style={{ color: primaryTextColor }} // Apply text color to the container
        >
          <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed">
            You're almost ready to begin your first session.
          </p>
          <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed">
            These next 3 questions will calibrate your chat to match your current focus.
          </p>
        </div>

        {/* Start My Session Button */}
        <button
          onClick={handleBegin}
          style={{ backgroundColor: buttonBackgroundColor }}
          className={`px-8 py-3 sm:px-10 sm:py-3.5 text-white font-medium text-sm sm:text-base md:text-lg
                      rounded-md shadow-lg transition-all duration-200 ease-in-out
                      transform hover:scale-105 focus:outline-none 
                      focus:ring-2 focus:ring-offset-2 focus:ring-[${buttonHoverBackgroundColor}]`}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = buttonHoverBackgroundColor}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = buttonBackgroundColor}
        >
          Start My Session
        </button>
      </main>
    </div>
  );
};

export default SecondWelcomePage;