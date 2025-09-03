import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; // <-- Add this import

// Consistent imports from your project
import welcomeBgImage from "../Images/00.png";
import customIcon from "../Images/image 24.png";

const QuestionPagethree = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();

  // Theme Colors (consistent with Clarity OS)
  const headerTextColor = "text-slate-800"; // Dark text for titles on background
  const subHeaderTextColor = "text-slate-700"; // Slightly lighter for subtitles on background

  const cardOptionTextColor = "text-slate-700"; // Text color for options within the card

  const primaryButtonBgColor = "bg-[#233C54]"; // Your main theme blue
  const primaryButtonHoverBgColor = "hover:bg-[#1a2c3f]";

  const secondaryButtonBgColor = "bg-white"; // Back button
  const secondaryButtonTextColor = "text-slate-700";
  const secondaryButtonBorderColor = "border-slate-300";
  const secondaryButtonHoverBgColor = "hover:bg-slate-50";
  



const buttonPrimaryBgColor = "bg-[#233C54]";
  const buttonPrimaryHoverBgColor = "hover:bg-[#1a2c3f]";
  const cardSecondaryTextColor = "text-[#4A5E70]";



  const radioAccentColor = "accent-[#233C54]";
  const radioRingColor = "focus:ring-[#1a2c3f]"; // Focus ring for accessibility

  const selectedOptionBorderColor = "border-[#233C54]"; // Border for selected option
  const selectedOptionRingColor = "ring-[#233C54]"; // Optional ring for selected
  const selectedOptionBgColor = "bg-[#f0f5fa]"; // A very light blue/gray for selected option bg

  // New options based on the provided image
  const options = [
    { id: "outgrown_it", text: "It's working, but I've outgrown it" },
    { id: "cant_explain", text: "I can't explain it clearly" },
    { id: "heavy_alone", text: "It's heavy—like I'm carrying it alone" },
    { id: "not_converting", text: "I'm confident, but it's not converting" },
  ];

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };
  const primaryHeaderTextColor = "text-[#233C54]";
  const handleSubmit = (event) => {
    event.preventDefault();
    if (selectedOption) {
      console.log("Selected option:", selectedOption);
      navigate("/confirmation-page"); // Define your next route
    } else {
      toast.error("Please pick an option.");
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Text shadow for better readability on image
  const textShadowStyle = { textShadow: "0px 1px 2px rgba(0, 0, 0, 0.1)" };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      {/* Logo */}
      <div className="absolute top-0 left-0 p-6 md:p-8 z-20">
        <img
          src={customIcon}
          alt="Clarity OS Logo"
          className="h-10 w-auto md:h-27" // Adjusted logo size based on new image
        />
      </div>

      {/* Page Title and Subtitle (Directly on Background) */}
      <div className="text-center mb-6 md:mb-8 z-10 max-w-lg md:max-w-xl lg:max-w-2xl px-2">
        <h1
           className={`text-2xl sm:text-3xl md:text-4xl font-semibold ${primaryHeaderTextColor} font-sans mb-2 sm:mb-3`}
           style={textShadowStyle}
        >
          How do you feel about your current business or focus?
        </h1>
        <p
          className={`text-4xl sm:text-base ${subHeaderTextColor} font-sans max-w-md mx-auto`} // max-w for subtitle line length
          style={textShadowStyle}
        >
          Pick the one that reflects where you actually are—not where you're
          supposed to be.
        </p>
      </div>

      {/* Card for Options and Buttons */}
      <main className="relative z-10   rounded-xl   max-w-md md:max-w-lg w-full text-center">
        <form onSubmit={handleSubmit}>
          <div className="space-y-3 text-left">
            {options.map((option) => (
              <label
                key={option.id}
                htmlFor={option.id}
                className={`flex items-center bg-white border p-3.5 sm:p-4 rounded-lg cursor-pointer transition-all duration-200 hover:border-slate-400 
                                    ${
                                      selectedOption === option.id
                                        ? `${selectedOptionBorderColor} ring-1 ${selectedOptionRingColor} ${selectedOptionBgColor}` // Subtle ring
                                        : "border-slate-200 hover:bg-slate-50" // Lighter default border
                                    }`}
              >
                <input
                  type="radio"
                  id={option.id}
                  name="feelingOption"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={handleOptionChange}
                  className={`h-4 w-4 sm:h-5 sm:w-5 ${radioAccentColor} border-slate-300 ${radioRingColor} mr-3`}
                />
                <span
                  className={`text-sm sm:text-base ${cardOptionTextColor} font-medium`}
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

export default QuestionPagethree;
