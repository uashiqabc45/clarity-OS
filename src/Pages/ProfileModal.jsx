// src/components/ProfileModal.jsx
import React from "react";
import { X, Edit } from "lucide-react";

import { useNavigate } from "react-router-dom";

const ProfileModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const navigate = useNavigate();

  const handleLogout = () => {
    // Example: clear user session
    localStorage.removeItem("token");
    // Navigate to login or home
    navigate("/login-page");
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-md transform transition-all duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Profile</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <X size={20} className="text-gray-800" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Picture & Name */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400/80 to-purple-500/80 rounded-full flex items-center justify-center border border-white/30">
              <span className="text-white text-2xl font-semibold">JH</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2">
                <h3 className="text-lg font-medium text-gray-800">
                  Jessica Harmon
                </h3>
                <button className="p-1 rounded hover:bg-gray-100 transition-colors">
                  <Edit size={14} className="text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-800 mt-1">jessica@email.com</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200 flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Timezone
                </label>
                <p className="text-gray-800 mt-1">GMT-7</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg"></div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <label className="text-sm font-medium text-gray-500">
                Active Tier
              </label>
              <p className="text-gray-800 mt-1 font-medium">Architect</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <label className="text-sm font-medium text-gray-500">
                Started
              </label>
              <p className="text-gray-800 mt-1">Aug 16, 2023</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-red-500/10 text-red-500 font-medium rounded-lg hover:bg-red-500/20 hover:text-red-600 transition-all duration-200 border border-red-500/20"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export { ProfileModal };
