import React from 'react';
import { X, Edit3, LogOut } from 'lucide-react';

const ProfileModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-transparent backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-md transform transition-all duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-xl font-semibold text-white">Profile</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Picture & Name */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400/80 to-purple-500/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
              <span className="text-white text-2xl font-semibold">JH</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2">
                <h3 className="text-lg font-medium text-white">Jessica Harmon</h3>
                <button className="p-1 rounded hover:bg-white/10 transition-colors">
                  <Edit3 size={14} className="text-white/70" />
                </button>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <label className="text-sm font-medium text-white/70">Email</label>
              <p className="text-white mt-1">jessica@email.com</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-white/70">Timezone</label>
                <p className="text-white mt-1">GMT-7</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg"></div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <label className="text-sm font-medium text-white/70">Active Tier</label>
              <p className="text-white mt-1 font-medium">Architect</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <label className="text-sm font-medium text-white/70">Started</label>
              <p className="text-white mt-1">Aug 16, 2023</p>
            </div>
          </div>

          {/* Logout Button */}
          <button className="w-full py-3 bg-red-500/20 text-red-300 font-medium rounded-lg hover:bg-red-500/30 hover:text-red-200 transition-all duration-200 backdrop-blur-sm border border-red-500/30">
            <LogOut size={18} /> Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal; 