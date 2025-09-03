import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // For navigation

// Import images from your WelcomePage for consistency
import welcomeBgImage from "../Images/00.png"; // Assuming same background
import customIcon from "../Images/image 24.png"; // Assuming same logo
import toast from "react-hot-toast"; // <-- Add this import

const ClarityQuestionPage = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();

  // Color theme from WelcomePage
  const primaryHeaderTextColor = "text-[#233C54]"; // For main text on BG
  const secondaryHeaderTextColor = "text-[#3a5068]"; // Slightly adjusted for sub-text on BG

  // Card specific text colors (can be same or different)
  const cardPrimaryTextColor = "text-[#233C54]";
  const cardSecondaryTextColor = "text-[#4A5E70]";

  const buttonPrimaryBgColor = "bg-[#233C54]";
  const buttonPrimaryHoverBgColor = "hover:bg-[#1a2c3f]";
  const radioAccentColor = "accent-[#233C54]";
  const radioRingColor = "focus:ring-[#1a2c3f]";
  const selectedOptionBorderColor = "border-[#233C54]";
  const selectedOptionRingColor = "ring-[#233C54]";
  const selectedOptionBgColor = "bg-[#e9eef2]";

  const options = [
    { id: "clear_focused", text: "Clear and focused" },
    { id: "less_pressure", text: "Less pressure" },
    { id: "validated_direction", text: "Validated in my direction" },
    { id: "reconnected_matters", text: "Reconnected to what matters" },
    { id: "more_decisive", text: "More decisive" },
  ];

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (selectedOption) {
      console.log("Selected feeling:", selectedOption);

      navigate("/Question-three"); // Replace with your actual next route
    } else {
      toast.error("Please select an option."); // <-- Use toast here
    }
  };

  const handleBack = () => {
    navigate(-1); // Go back to the previous page
  };

  // Custom style for text shadow to improve readability on background image
  const textShadowStyle = { textShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)" };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative" // Added relative for z-indexing of logo
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      {/* Logo in the top-left corner (like WelcomePage) */}
      <div className="absolute top-0 left-0 p-6 md:p-8 z-20">
        {" "}
        {/* Increased z-index for logo */}
        <img
          src={customIcon}
          alt="Clarity OS Logo"
          className="h-10 w-auto md:h-27"
        />
      </div>

      {/* Page Title and Subtitle (Outside the card) */}
      <div className="text-center mb-6 md:mb-8 z-10 max-w-lg md:max-w-xl px-2">
        {" "}
        {/* Added z-index, max-width and horizontal padding */}
        <h1
          className={`text-2xl sm:text-3xl md:text-4xl font-semibold ${primaryHeaderTextColor} font-sans mb-2 sm:mb-3`}
          style={textShadowStyle}
        >
          What do you want to feel after using Clarity OS today?
        </h1>
        <p
          className={`text-4xl sm:text-base ${secondaryHeaderTextColor} font-sans max-w-md mx-auto`}
          style={textShadowStyle}
        >
          This isn't a goal. It's a felt state. What would feel better on the
          other side of this.
        </p>
      </div>

      {/* Content Card for options and buttons */}
      <main className="relative z-10   rounded-xl   max-w-md md:max-w-lg w-full text-center">
        <form onSubmit={handleSubmit}>
          <div className="space-y-3 text-left">
            {options.map((option) => (
              <label
                key={option.id}
                htmlFor={option.id}
                className={`flex items-center bg-white border p-3 sm:p-3.5 rounded-lg cursor-pointer transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 
                                    ${
                                      selectedOption === option.id
                                        ? `${selectedOptionBorderColor} ring-2 ${selectedOptionRingColor} ${selectedOptionBgColor}`
                                        : "border-slate-300" // Default border
                                    }`}
              >
                <input
                  type="radio"
                  id={option.id}
                  name="feelingOption"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={handleOptionChange}
                  className={`h-4 w-4 sm:h-5 sm:w-5 ${radioAccentColor} border-slate-400 ${radioRingColor} mr-3`}
                />
                <span
                  className={`text-sm sm:text-base ${cardPrimaryTextColor} font-medium`}
                >
                  {option.text}
                </span>
              </label>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 flex flex-row justify-center gap-3 sm:gap-4">
  <button
    type="button"
    onClick={handleBack}
    className={`min-w-28 bg-slate-200 ${cardSecondaryTextColor} font-medium py-1.5 px-4 sm:py-2 sm:px-6 rounded-md border border-slate-300 hover:bg-slate-300 transition-colors duration-200`}
  >
    Back
  </button>
  <button
    type="submit"
    className={`min-w-28 ${buttonPrimaryBgColor} text-white font-medium py-1.5 px-4 sm:py-2 sm:px-6 rounded-md ${buttonPrimaryHoverBgColor} transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a2c3f]`}
  >
    Next
  </button>
</div>
        </form>
      </main>
    </div>
  );
};

export default ClarityQuestionPage;
