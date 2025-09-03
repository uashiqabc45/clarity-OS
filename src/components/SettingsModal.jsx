import React from 'react';
import { X } from 'lucide-react';

const SettingsPanelItem = ({ title, description, action }) => (
  <div>
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-md font-medium text-gray-800">{title}</h3>
        {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
      </div>
      {action && <div className="ml-4">{action}</div>}
    </div>
  </div>
);

const SettingsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]"> {/* Higher z-index */}
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-lg m-4 relative transform transition-all duration-300 ease-out scale-100 opacity-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Close settings"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Settings</h2>

        <div className="space-y-5">
          <SettingsPanelItem
            title="Timezone & Date Format"
            description="For accurate reflection entries"
          />
          <hr className="border-gray-200" />
          <SettingsPanelItem
            title="Tier Overview"
            description={ // This structure for description allows complex content
              <div className="mt-3 p-4 border border-gray-200 rounded-lg bg-gray-50/50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-700">Mirror</p>
                    <p className="text-xs text-gray-500">No login required</p>
                  </div>
                  <button className="bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-gray-700 transition-colors">
                    Upgrade
                  </button>
                </div>
              </div>
            }
          />
          <hr className="border-gray-200" />
          <SettingsPanelItem title="FAQ" />
          <hr className="border-gray-200" />
          <SettingsPanelItem title="Support" />
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;