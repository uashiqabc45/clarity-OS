// src/components/MainLayout.jsx
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom'; // To render child routes
import { Sidebar, SidebarToggle } from './sidebarr';
import ProfileModal from './ProfileModal';
import SettingsModal from './SettingsModal';

const MainLayout = () => {
  const [sidebarOn, setSidebarOn] = useState(true);
  const [activeModal, setActiveModal] = useState(null); // 'profile', 'settings', or null

  const openModal = (modalType) => {
    setActiveModal(modalType);
    if (sidebarOn) setSidebarOn(false);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar
        sidebarOn={sidebarOn}
        setSidebarOn={setSidebarOn}
        onOpenProfile={() => openModal('profile')}
        onOpenSettings={() => openModal('settings')}
        activeModalType={activeModal}
      />
      
      <SidebarToggle onClick={() => setSidebarOn(!sidebarOn)} isOpen={sidebarOn} />

      <main 
        className={`
          flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto
          transition-all duration-300 ease-in-out
          ${sidebarOn ? 'lg:ml-72' : ''}
        `}
      >
        <Outlet /> {/* This is where your routed page components will render */}
      </main>

      {/* Modals rendered at this layout level */}
      <ProfileModal isOpen={activeModal === 'profile'} onClose={closeModal} />
      <SettingsModal isOpen={activeModal === 'settings'} onClose={closeModal} />
    </div>
  );
};

export default MainLayout;