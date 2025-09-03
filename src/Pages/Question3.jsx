// src/Pages/DiagnosticQuestionPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react'; // For the checkmark icon

// Import your background image and custom icon
import welcomeBgImage from '../Images/00.png'; // ADJUST PATH AS NEEDED
import customIcon from '../Images/image 24.png'; // Your compass logo

const DiagnosticQuestionPage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const currentStep = 2; // Assuming this is the second step

  const handleNext = () => {
    navigate('/question-two'); // Replace with your desired route
    console.log('Next clicked', inputValue);
  };

  const handleBack = () => {
    navigate('/'); // Replace with your previous page route
    console.log('Back clicked');
  };

  // Colors from image
  const primaryHeaderTextColor = "text-[#233C54]";
  const textShadowStyle = { textShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)" };
  const primaryTextColor = "text-[#233C54]"; // Dark blue for text
  const primaryButtonBg = "bg-[#233C54]";    // Dark blue for Next button & current step
  const primaryButtonHoverBg = "hover:bg-[#1a2c3f]"; // Darker blue for hover
  const secondaryButtonBg = "bg-white";
  const secondaryButtonHoverBg = "hover:bg-gray-100";
  const secondaryButtonTextColor = "text-[#233C54]"; // Dark blue text for Back button
  const stepInactiveBg = "bg-[#D1D5DB]"; // A medium gray for inactive steps
  const stepCompletedBg = "bg-[#233C54]"; // Dark blue for completed step
  const inputPlaceholderColor = "placeholder-gray-400"; // Lighter gray for placeholder
  const inputTextColor = "text-gray-700";
  const inputBgColor = "bg-white/70"; // Semi-transparent white

  const steps = [1, 2, 3,];

  return (
    <div
      className="h-screen w-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${welcomeBgImage})`,
        fontFamily: "'Manrope', sans-serif"
      }}
    >
      {/* Header Section */}
      <header className="w-full px-6 md:px-10 py-6 flex items-center justify-between">
        {/* Left: Logo and "Clarity Os" text */}
        <div className="flex items-center space-x-3">
          <img
            src={customIcon}
            alt="Clarity Os Logo"
            className="h-24 w-24 object-contain"
          />
        </div>

        {/* Right: Empty div for balance */}
        <div className="w-20"></div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col items-center justify-center px-4 pb-14">
        {/* Progress Steps */}

        {/* Brain Emoji */}
        <div className="mb-8">
          <div className="text-5xl"></div>
        </div>

        {/* Question Text */}
        <div className="text-center mb-12 max-w-2xl">
          <h2  className={`text-2xl sm:text-3xl md:text-4xl font-semibold ${primaryHeaderTextColor} font-sans mb-2 sm:mb-3`}
           style={textShadowStyle}
            >
            What's the most urgent thing <br /> on your mind right now?
          </h2>
        </div>

        {/* Input Textarea */}
        <div className="w-full max-w-2xl mb-8 mx-auto px-4">
          <div className="bg-white border border-gray-400/50 rounded-2xl shadow-xl p-6 transition-all duration-300">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What's on your mind..."
              rows={4}
              className={`w-full bg-transparent text-black placeholder-black/60 text-base resize-none 
                  focus:outline-none `}
              style={{ fontFamily: "'Manrope', sans-serif" }}
            />
          </div>
        </div>

        {/* Buttons Section - Positioned at the right end of search bar */}
        <div className="w-full max-w-2xl px-4 flex items-center justify-end space-x-4">
          <button
            onClick={handleBack}
            className={`px-8 py-3 ${secondaryButtonTextColor} font-semibold text-base 
                       ${secondaryButtonBg} ${secondaryButtonHoverBg} 
                       rounded-lg shadow-md transition-colors duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-400`}
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className={`px-8 py-3 text-white font-semibold text-base 
                        ${primaryButtonBg} ${primaryButtonHoverBg} 
                        rounded-lg shadow-md transition-colors duration-150 ease-in-out
                        focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1a2c3f]`}
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
};

export default DiagnosticQuestionPage;