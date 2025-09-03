// src/Pages/ConfirmationPage.jsx (or your preferred name)
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import your background image and custom icon
import welcomeBgImage from '../Images/00.png'; // ADJUST PATH AS NEEDED
import customIcon from '../Images/image 24.png'; // Your compass logo (same as before)

const ConfirmationPage = () => {
  const navigate = useNavigate();

  const handleStartSession = () => {
    // Navigate to the actual session page
    navigate('/signup'); // Replace with your actual session route
    console.log('Start My Session clicked');
  };

  // Colors from image (consistent with previous pages if #233C54 is the main dark blue)
  const primaryDarkBlueText = "text-[#233C54]";
  const primaryDarkBlueButtonBg = "bg-[#233C54]";
  const primaryDarkBlueButtonHoverBg = "hover:bg-[#1a2c3f]"; // Slightly darker for hover

  const secondaryTextColor = "text-black"; // For "We'll focus..."
  const tertiaryTextColor = "text-[#4A5568]"; // A slate/gray color for the tagline (Tailwind's gray-600 or gray-700 equivalent)
                                           // Or you could use a slightly lighter shade of your primary blue, e.g., text-[#385777]

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative font-sans"
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      {/* Optional: A subtle overlay */}
      {/* <div className="absolute inset-0 bg-black/5"></div> */}

      {/* Header: Logo and "Clarity Os" text (top-left) */}
      <header className="absolute top-0 left-0 w-full px-6 md:px-10 py-6 flex items-center">
        <div className="flex items-center space-x-2">
          <img
            src={customIcon}
            alt="Clarity Os Logo"
            className="h-24 w-24 object-contain"
          />
          
        </div>
      </header>

      {/* Main Content - Centered */}
      <main className="flex flex-col items-center text-center px-4 pt-16 md:pt-20"> {/* Added some top padding */}
        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold ${primaryDarkBlueText} font-serif mb-6 md:mb-8`}>
          Got it.
        </h1>
        <p className={`text-base md:text-1xl lg:text-3xl ${primaryDarkBlueText} font-medium max-w-xl md:max-w-2xl mb-6 md:mb-8 leading-tight`}>
          We'll focus this session around <br />
         clarity in direction.
        </p>
         <p className={`text-base md:text-lg ${tertiaryTextColor} max-w-lg md:max-w-xl mb-10 md:mb-12 leading-relaxed`}
             style={{
               fontFamily: 'Manrope, sans-serif',
               textAlign: 'center'
             }}>
            This isn't about fixing everything. <br  />
            It's about moving forward from where you are - with clarity
          </p>
        <button
          onClick={handleStartSession}
          className={`px-8 py-3 md:px-10 md:py-3.5 text-white  text-sm md:text-base 
                      ${primaryDarkBlueButtonBg} ${primaryDarkBlueButtonHoverBg} 
                      rounded-md shadow-md transition-colors duration-150 ease-in-out
                      transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1a2c3f]`}
        >
          Start My Session
        </button>
      </main>
    </div>
  );
};

export default ConfirmationPage;