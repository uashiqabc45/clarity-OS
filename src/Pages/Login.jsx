// src/Pages/LoginPage.jsx (or Frame.jsx)
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Link for "Forgot Password" and "Create Account"

// Import your background image and custom icon
import welcomeBgImage from '../Images/00.png';   // ADJUST PATH AS NEEDED
import customIcon from '../Images/image 24.png'; // Your compass logo

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent default form submission
    // Implement your actual login logic here
    console.log('Login attempt with:', { email, password });
    // Example navigation after successful login:
    // navigate('/home'); // Or to the main app page
    navigate('/new-chat');
  };

  // --- Color & Style Definitions ---
  const clarityOsLogoTextColor = "text-[#233C54]";
  const mainHeadingColor = "text-[#233C54]";
  const formTitleColor = "text-black"; // "Login" title
  const inputPlaceholderColor = "placeholder-gray-400";
  const inputTextColor = "text-gray-700";
  const inputBgColor = "bg-white/80"; // Slightly opaque white for inputs
  const forgotPasswordColor = "text-gray-600 hover:text-blue-600";
  const createAccountColor = "text-gray-600 hover:text-[#233C54]";
  const loginButtonBg = "bg-[#233C54]";
  const loginButtonHoverBg = "hover:bg-[#1a2c3f]";

  // Frosted glass effect for the form card
  const formCardClasses = "bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-10";

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative font-[Manrope,sans-serif]" // Using Manrope again, ensure it's set up
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      {/* Header: Logo and "Clarity Os" text (top-left) */}
      <header className="absolute top-0 left-0 w-full px-6 md:px-10 py-6 md:py-8 flex items-center z-10">
        <div className="flex flex-col items-center text-center">
          <img
            src={customIcon}
            alt="Clarity Os Logo"
            className="h-9 w-9 md:h-20 md:w-24 object-contain mb-1"
          />

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col items-center justify-center w-full px-4 z-10">
        {/* "Clarity OS" Main Title */}
        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold ${mainHeadingColor} font-serif mb-10 md:mb-12 text-center`}>
          Clarity OS
        </h1>

        {/* Login Form Card */}
        <div className={`w-full max-w-md ${formCardClasses}`}>
          <h1 className={`text-lg font-bold  mb-6 text-left `}>
            Login
          </h1>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              {/* <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label> */}
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className={`w-full px-4 py-3 ${inputBgColor} border border-gray-300/50 rounded-lg 
                           ${inputTextColor} ${inputPlaceholderColor} text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#233C54]/60 focus:border-[#233C54]/80 
                           shadow-sm`}
              />
            </div>
            <div>
              {/* <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label> */}
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className={`w-full px-4 py-3 ${inputBgColor} border border-gray-300/50 rounded-lg 
                           ${inputTextColor} ${inputPlaceholderColor} text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#233C54]/60 focus:border-[#233C54]/80 
                           shadow-sm`}
              />
            </div>
            <div className="text-left">
              <Link
                to="/forgot-password" // Replace with your actual forgot password route
                className={`text-xs font-medium ${forgotPasswordColor} transition-colors`}
              >
                Forgot Password
              </Link>
            </div>
            <button
              type="submit"
              className={`w-full px-6 py-3 text-white font-semibold text-base 
                          ${loginButtonBg} ${loginButtonHoverBg} 
                          rounded-lg shadow-md transition-colors duration-150 ease-in-out
                          focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1a2c3f]`}
            >
              Log in
            </button>
          </form>

          {/* Create Account Link */}
          <div className="mt-4 text-center">
            <Link
              to="/signup" // Replace with your actual signup route
              className={`text-sm font-medium ${createAccountColor} transition-colors`}
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;