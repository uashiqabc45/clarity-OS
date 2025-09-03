// src/App.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Main1 from "./Pages/Main1";
import Main2 from "./Pages/Main2";
import Question3 from "./Pages/Question3";
import ConfirmationPage from "./Pages/Confirmationpage";
import LoginPage from "./Pages/Login";
// Import ONLY your WelcomePage component for now
// This is your WelcomePage.jsx

// Import your global styles
import "./App.css";
import Newchat from "./Pages/Newchat";
import HomePageContent from "./Pages/HomePageContent";
import Mainthree from "./Pages/Mainthree";
import ClarityQuestionPage from "./Pages/Questionpage";
import Questionpagethree from "./Pages/Questionpagethree"
import RecentChats from "./Pages/RecentChats";
import GHLForm from "./Pages/GHLForm";
import Subscription from "./Pages/Subscription";
import SignUpPage from "./components/Signup";
import Filepage from "./Pages/Reflection";
import WelcomeInPage from "./Pages/WelcomeInPage";

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/70">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin shadow-lg"></div>
        </div>
      )}
      <Routes location={location}>
        <Route element={<Main1 />} path="/" />

        <Route element={<Main2 />} path="/welcome-page" />
        <Route element={<HomePageContent />} path="/homePageContent" />
        <Route element={<Question3 />} path="/question-one" />
        <Route element={<ConfirmationPage />} path="/confirmation-page" />
        <Route element={<GHLForm />} path="/ghl-form" />
        <Route element={<Newchat />} path="/new-chat" />
        <Route element={<RecentChats />} path="/recent-chats" />
        <Route path="/recent-chats/:id" element={<RecentChats />} />
        <Route element={<Subscription />} path="/subscription" />
        <Route element={<LoginPage />} path="/login-page" />
        <Route element={<SignUpPage />} path="/signup" />
        <Route element={<Mainthree />} path="/start-session" />
        <Route element={<ClarityQuestionPage />} path="/Question-two" />
        <Route element={<Questionpagethree />} path="/Question-three" />
        <Route element={<Filepage />} path="/reflection" />
        <Route element={<WelcomeInPage />} path="/welcome-in" />

      </Routes>
    </>
  );
}

export default App;
