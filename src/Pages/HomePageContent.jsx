
// src/Pages/HomePageContent.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar, SidebarToggle } from "../components/sidebarr.jsx"; // Updated import
import mainContentBgImage from "../Images/00.png";

const HomePageContent = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Add sidebar state

  const primaryDarkBlueText = "text-[#233C54]";
  const primaryDarkBlueButtonBg = "bg-[#233C54]";
  const primaryDarkBlueButtonHoverBg = "hover:bg-[#1a2c3f]";

  // Toggle sidebar function
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleStartWithMind = () => {
    navigate("/chat");
    console.log("Start with what's on my mind");
  };

  const handlePromptMe = () => {
    navigate("/chat?prompt=true");
    console.log("Prompt me with a starting point");
  };

  return (
    <div className="h-screen w-screen flex bg-[#E0E7FF] relative">
      {/* Mobile Toggle Button */}
      <SidebarToggle onClick={toggleSidebar} isOpen={isSidebarOpen} />
      
      {/* Sidebar with toggle functionality */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
      
      {/* Main content area with background image */}
      <div
        className={`flex-1 flex flex-col items-center justify-center text-center px-8 py-16 relative bg-cover bg-center transition-all duration-300 ${
          isSidebarOpen ? 'lg:ml-0' : ''
        }`}
        style={{
          backgroundImage: `url(${mainContentBgImage})`
        }}
      >
        {/* Main heading - Black text with JT Douro-Serif */}
        <div className="mb-6 max-w-4xl">
          <h1 
            className="text-black text-center"
            style={{
              fontSize: 'clamp(28px, 5vw, 45px)', // Responsive font size
              fontWeight: '400',
              lineHeight: '1.4',
              letterSpacing: '2.5px',
              fontFamily: "'JT Douro-Serif', serif"
            }}
          >
            Whenever you're ready, being with<br />
            whatever feels natural to say...
          </h1>
        </div>

        {/* Subtitle - Blue text with Manrope */}
        <div className="mb-12">
          <p 
            className={`${primaryDarkBlueText} text-center`}
            style={{
              fontSize: 'clamp(22px, 4vw, 38px)', // Responsive font size
              fontWeight: '500',
              lineHeight: '1.4',
              letterSpacing: '2px',
              fontFamily: "'Manrope', sans-serif"
            }}
          >
            Or I Can help you find your stating point.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex  items-center gap-4">
          <button
            onClick={handleStartWithMind}
            className={`px-6 py-4 text-white rounded-lg shadow-md
                      ${primaryDarkBlueButtonBg} ${primaryDarkBlueButtonHoverBg}
                      transition-all duration-200 w-full sm:w-auto`}
            style={{
              fontSize: '16px',
              fontWeight: '500',
              fontFamily: "'Manrope', sans-serif",
              minWidth: '200px'
            }}
          >
            Start with what's on<br />my mind
          </button>
          
          <button
            onClick={handlePromptMe}
            className={`px-6 py-4 ${primaryDarkBlueText} bg-white rounded-lg shadow-md
                      hover:bg-gray-50 transition-all duration-200 border border-gray-300 w-full sm:w-auto`}
            style={{
              fontSize: '16px',
              fontWeight: '500',
              fontFamily: "'Manrope', sans-serif",
              minWidth: '200px'
            }}
          >
            Prompt me with<br />a starting point
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePageContent;