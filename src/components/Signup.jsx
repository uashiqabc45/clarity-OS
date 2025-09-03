// src/Pages/SignUpPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// Import your background image and custom icon
import welcomeBgImage from '../Images/00.png';   // ADJUST PATH AS NEEDED
import customIcon from '../Images/image 24.png'; // Your compass logo

const SignUpPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = (e) => {
    e.preventDefault(); // Prevent default form submission
    // Implement your actual signup logic here
    console.log('SignUp attempt with:', { name, email, password });
    // Example navigation after successful signup:
    navigate('/new-chat'); // Or to the main app page
  };

  const handleGoogleSignIn = () => {
    // Implement Google Sign-In logic here
    console.log('Google Sign-In clicked');
  };

  // --- Color & Style Definitions ---
  const clarityOsLogoTextColor = "text-[#233C54]";
  const mainHeadingColor = "text-[#233C54]";
  const formTitleColor = "text-black"; // "Sign Up" title
  const inputPlaceholderColor = "placeholder-gray-400";
  const inputTextColor = "text-gray-700";
  const inputBgColor = "bg-white/80"; // Slightly opaque white for inputs
  const signupButtonBg = "bg-[#233C54]";
  const signupButtonHoverBg = "hover:bg-[#1a2c3f]";
  const googleButtonBg = "bg-white/90";
  const googleButtonHoverBg = "hover:bg-white";
  const loginLinkColor = "text-gray-600 hover:text-[#233C54]";

  // Frosted glass effect for the form card
  const formCardClasses = "bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8 md:p-10";

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative font-[Manrope,sans-serif]"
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

        {/* SignUp Form Card */}
        <div className={`w-full max-w-md ${formCardClasses}`}>
          <h2 className={`text-2xl font-bold ${formTitleColor} mb-6 text-left font-serif`}>
            Sign Up
          </h2>
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                required
                className={`w-full px-4 py-3 ${inputBgColor} border border-gray-300/50 rounded-lg 
                           ${inputTextColor} ${inputPlaceholderColor} text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#233C54]/60 focus:border-[#233C54]/80 
                           shadow-sm`}
              />
            </div>
            <div>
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
            <button
              type="submit"
              className={`w-full px-6 py-3 text-white font-semibold text-base 
                          ${signupButtonBg} ${signupButtonHoverBg} 
                          rounded-lg shadow-md transition-colors duration-150 ease-in-out
                          focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1a2c3f]`}
            >
              Sign Up
            </button>
          </form>

          {/* OR Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-300/50"></div>
            <span className="px-4 text-sm text-gray-600 bg-transparent">OR</span>
            <div className="flex-1 border-t border-gray-300/50"></div>
          </div>

          {/* Google Sign-In Button */}
          <button
            onClick={handleGoogleSignIn}
            className={`w-full px-6 py-3 ${googleButtonBg} ${googleButtonHoverBg} 
                        border border-gray-300/50 rounded-lg shadow-md transition-colors duration-150 ease-in-out
                        focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-300
                        flex items-center justify-center space-x-3`}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-gray-700 font-medium">Sign in with Gmail</span>
          </button>
          
          {/* Login Link */}
          <div className="mt-4 text-center">
            
            <Link
              to="/login-page" // Replace with your actual login route
              className={`text-sm font-medium ${loginLinkColor} transition-colors`}
            >
            Already a user?   Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignUpPage;