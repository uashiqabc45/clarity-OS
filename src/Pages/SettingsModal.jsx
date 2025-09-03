// src/components/SettingsModal.jsx
import React, { useState } from 'react';
import { X, Clock, Users, HelpCircle, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingsModal = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('timezone');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const settingsItems = [
    {
      id: 'timezone',
      icon: Clock,
      title: 'Timezone & Date Format',
      subtitle: 'For accurate reflection entries',
    },
    {
      id: 'tier',
      icon: Users,
      title: 'Tier Overview',
      subtitle: 'Mirror ',
      action: 'Upgrade',
    },
    {
      id: 'faq',
      icon: HelpCircle,
      title: 'FAQ',
      subtitle: 'Frequently asked questions',
    },
    {
      id: 'support',
      icon: MessageSquare,
      title: 'Support',
      subtitle: 'Get help and contact us',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-md transform transition-all duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <X size={20} className="text-gray-800" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-3">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between p-4 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg transition-colors duration-200 text-left ${
                    activeSection === item.id ? 'ring-2 ring-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon size={20} className="text-blue-500" />
                    <div>
                      <h3 className="font-medium text-gray-800">{item.title}</h3>
                      <p  onClick={() => navigate('/subscription')} className="text-sm text-gray-500">{item.subtitle}  </p>
                    </div>
                  </div>
                  {item.action && (
                    <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded" >
                      {item.action}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export { SettingsModal };