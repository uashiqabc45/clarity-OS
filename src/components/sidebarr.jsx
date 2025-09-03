import React, { useState, useEffect } from 'react';
import {
Home,
MessageSquareText,
MessageCircleMore,
Star,
SkipBack,
Users,
Settings as SettingsIcon,
Menu,
X,
ChevronLeft,
ChevronRight,
VolumeX,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
// Import the modals
import { SettingsModal } from '../Pages/SettingsModal';
import { ProfileModal } from '../Pages/ProfileModal';
import customIcon from '../Images/image 24.png';
import bgImage from '../Images/00.png';
const sessionsData = [
{ id: 1, title: 'Apply To Leave For Emergency', date: '8, May Sunday', time: '10:30 pm', starred: true, unread: false, path: '/recent-chats/1' },
{ id: 2, title: 'Project Update Meeting', date: '7, May Saturday', time: '02:30 pm', starred: false, unread: true, path: '/recent-chats/2' },
{ id: 3, title: 'Client Onboarding Call', date: '6, May Friday', time: '11:00 am', starred: true, unread: false, path: '/recent-chats/3' },
{ id: 4, title: 'Team Brainstorm Session', date: '5, May Thursday', time: '03:00 pm', starred: false, unread: false, path: '/recent-chats/4' },
];
// SidebarNavItem Component
const SidebarNavItem = ({
iconPath,
text,
path,
isActive,
onClick,
itemType = 'default',
isCollapsed = false,
isModal = false,
customClass = ''
}) => {
let itemClasses = "flex items-center w-full transition-all duration-300 rounded-lg relative group ";
let iconColorClass = 'text-gray-500';
let textColorClass = 'text-gray-700';
let iconStrokeWidth = 1.8;
let iconFill = 'none';
const spacingClass = isCollapsed ? 'justify-center' : 'space-x-3';
const paddingClass = isCollapsed ? 'p-3' : 'px-4';
if (itemType === 'profile') {
iconColorClass = "text-gray-500";
textColorClass = "text-gray-700";
iconStrokeWidth = 1.5;
iconFill = 'currentColor';
} else if (isActive && !isModal) {
itemClasses += `${isCollapsed ? 'py-3' : 'py-2.5'} ${paddingClass} bg-[#374151] text-white shadow-md`;
iconColorClass = 'text-white';
textColorClass = 'text-white';
iconStrokeWidth = 2;
if (text === 'Home') {
iconFill = 'currentColor';
}
} else if (isActive && isModal) {
itemClasses += `${isCollapsed ? 'py-3' : 'py-2.5'} ${paddingClass} bg-[#374151] text-white shadow-md`;
iconColorClass = 'text-white';
textColorClass = 'text-white';
iconStrokeWidth = 2;
if (itemType === 'profile') {
iconFill = 'currentColor';
}
} else {
itemClasses += `${isCollapsed ? 'py-3' : 'py-2.5'} ${paddingClass} text-gray-600 hover:bg-gray-200/70 hover:text-gray-800 hover:scale-[1.02] active:scale-[0.98]`;
}
return (
<div className="relative">
<button
onClick={() => onClick(path, isModal)}
className={`${itemClasses} ${spacingClass} transform transition-all duration-200 ${customClass}`}
style={{ textAlign: 'left' }}
>
<img src={iconPath} alt={text} className={`${iconColorClass} transition-all duration-300 group-hover:scale-110`} />
<span
className={`font-medium text-sm ${textColorClass} text-white transition-all duration-300 ${isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}
>
{text}
</span>
</button>
{isCollapsed && (
<div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
{text}
</div>
)}
</div>
);
};
// SessionItem Component - UPDATED WITH ACTIVE STATE
const SessionItem = ({ title, time, date, starred, unread, isCollapsed, pathLink, isActive = false }) => {
const navigate = useNavigate();
const handleClick = (e) => {
e.preventDefault();
navigate(pathLink);
};
if (isCollapsed) {
return (
<div className="relative group">
<div className={`flex justify-center p-2.5 rounded-md transition-colors ${isActive ? 'bg-[#374151] text-white' : 'hover:bg-gray-200/40'}`}>
{starred ? (
<Star size={13} className={`${isActive ? 'text-yellow-300 fill-yellow-300' : 'text-yellow-400 fill-yellow-400'}`} strokeWidth={1.5} />
) : (
<MessageSquareText size={13} className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-500'}`} strokeWidth={1.5} />
)}
</div>
<div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 max-w-48">
<div className="font-medium">{title}</div>
<div className="text-gray-300 text-xs">{time} - {date}</div>
</div>
</div>
);
}
return (
<a
href={pathLink}
onClick={handleClick}
className={`block p-2.5 rounded-md transition-colors group ${isActive ? 'bg-[#374151] text-white shadow-md' : 'hover:bg-gray-200/40'}`}
>
<div className="flex items-center space-x-2">
{starred ? (
<Star
size={13}
className={`flex-shrink-0 ${isActive ? 'text-yellow-300 fill-yellow-300' : 'text-grey-400 fill-grey'}`}
strokeWidth={1.5}
/>
) : (
<MessageSquareText
size={13}
className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-500'}`}
strokeWidth={1.5}
/>
)}
<div className="flex-1 min-w-0">
<div className="flex justify-between items-center mb-0.5">
<p className={`text-[10px] font-medium ${isActive ? 'text-gray-300' : 'text-gray-500 group-hover:text-gray-600'}`}>
{time}
</p>
<p className={`text-[10px] font-medium ${isActive ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-500'}`}>
{date}
</p>
</div>
<p className={`font-medium truncate text-xs leading-tight ${isActive ? 'text-white' : `text-gray-700 group-hover:text-gray-800 ${unread ? 'font-semibold' : ''}`}`}>
{title}
</p>
</div>
</div>
</a>
);
};
export const Sidebar = ({
sidebarOn = true,
setSidebarOn = () => { },
initialIsCollapsed = false
}) => {
const [activePath, setActivePath] = useState('/');
const [isCollapsed, setIsCollapsed] = useState(initialIsCollapsed);
const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
const navigate = useNavigate();
const location = useLocation();
// Update activePath based on current URL
useEffect(() => {
setActivePath(location.pathname);
}, [location.pathname]);
const handleNavItemClick = (path, isModal = false) => {
if (isModal) {
if (path === 'profile') {
setIsProfileModalOpen(true);
} else if (path === 'settings') {
setIsSettingsModalOpen(true);
}
} else {
navigate(path);
}
};
const handleCollapseToggle = () => {
setIsCollapsed(!isCollapsed);
};
const unreadCount = sessionsData.filter(s => s.unread).length;
return (
<>
{/* Mobile Overlay */}
{sidebarOn && (
<div
className="fixed inset-0 bg-black/50 z-40 lg:hidden"
onClick={() => setSidebarOn(false)}
/>
)}
{/* Sidebar */}
  <aside
    className={`
        fixed lg:relative top-0 left-0 h-full flex flex-col 
        border-r border-white/30 shadow-xl z-50
        transition-all duration-300 ease-in-out
        ${sidebarOn ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        ${isCollapsed ? 'w-20' : 'w-72'}
        bg-white/90 backdrop-blur-lg
    `}
    style={{
      background: 'linear-gradient(180deg, #e9ecef 0%, #f8f9fa 100%)',
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  >
    <div className="p-4 flex flex-col h-full">
      {/* Header with Logo and Toggle */}
      <div className="flex flex-col mb-7 px-1 pt-2">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-4">
            <div className="cursor-pointer" onClick={() => navigate('/')}>
              <img
                src={customIcon}
                alt="Clarity Os Logo"
                className={`transition-all duration-300 ${isCollapsed ? 'h-10 w-10' : 'h-22 w-22'} hover:scale-105`}
              />
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOn((prev) => !prev)}
                className="relative inline-block w-12 h-7 align-middle select-none focus:outline-none"
                aria-label="Toggle sidebar"
              >
                <div className={`block w-12 h-7 rounded-full transition-colors duration-200 ${sidebarOn ? 'bg-slate-800' : 'bg-gray-300'}`}></div>
                <div
                  className={`absolute top-0.5 transition-all duration-200 w-6 h-6 rounded-full bg-white border border-gray-300 ${sidebarOn ? 'left-5' : 'left-1'}`}
                  style={{}}
                ></div>
              </button>
            </div>
          </div>

          <div className="flex items-start">
            <button
              onClick={handleCollapseToggle}
              className="p-2 rounded-lg hover:bg-gray-200/50 transition-colors duration-200 hidden lg:flex"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronRight size={18} className="text-gray-600" />
              ) : (
                <ChevronLeft size={18} className="text-gray-600" />
              )}
            </button>

            <button
              onClick={() => setSidebarOn(false)}
              className="p-2 rounded-lg hover:bg-gray-200/50 transition-colors duration-200 lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col space-y-1.5 text-white">
        <SidebarNavItem
          iconPath={"/home.svg"}
          text="Home"
          path="/new-chat"
          isActive={activePath === '/new-chat'}
          onClick={handleNavItemClick}
          itemType="home"
          isCollapsed={isCollapsed}
          customClass={activePath === '/new-chat' ? "!py-2.5 !px-4 !rounded-lg !text-base !font-medium !bg-[#23272F] !text-white !shadow-lg border border-[#23272F]" : "!py-2.5 !px-4 !rounded-lg !text-base !font-medium !bg-transparent !text-gray-700 !shadow-none hover:!bg-gray-200"}
        />

        {/* Session Section */}
        <div className="pt-5 pb-1">
          <div className={`flex items-center px-1 mb-2.5 transition-all duration-300 ${isCollapsed ? 'justify-center' : 'justify-between'
            }`}>
            <div className={`flex items-center transition-all duration-300 ${isCollapsed ? 'space-x-0' : 'space-x-2'
              }`}>
              <img src={"/message.svg"} alt="Session" className="text-gray-500" strokeWidth={1.5} />
              {!isCollapsed && (
                <h3 className="text-[15px] font-semibold text-gray-600 transition-opacity duration-300 delay-100">
                  Session
                </h3>
              )}
            </div>
            {!isCollapsed && (
              <span className="bg-gray-400/70 text-white text-[11px] font-bold px-[7px] py-[2px] rounded-sm transition-opacity duration-300 delay-100">
                {unreadCount > 0 ? unreadCount : sessionsData.length > 0 ? sessionsData.length : '0'}
              </span>
            )}
          </div>
          <div className={`space-y-0.5 max-h-[calc(100vh-490px)] overflow-y-auto custom-scrollbar-sidebar ${isCollapsed ? 'pr-0' : 'pr-1'
            }`}>
            {sessionsData.map(session => (
              <SessionItem 
                key={session.id} 
                {...session} 
                isCollapsed={isCollapsed} 
                pathLink={session.path}
                isActive={activePath === session.path}
              />
            ))}
          </div>
        </div>

        {/* Reflection Section */}
        <div className="pt-3">
          <SidebarNavItem
            iconPath={"/reflection.svg"}
            text="Reflection"
            path="/reflection"
            isActive={activePath === '/reflection'}
            onClick={handleNavItemClick}
            itemType="default"
            isCollapsed={isCollapsed}
          />
        </div>

        {/* Profile and Settings Section */}
        <div className="mt-auto space-y-2 pt-4">
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => handleNavItemClick('profile', true)}
              className="flex items-center w-full rounded-lg px-4 py-2 text-gray-600 font-medium text-sm hover:bg-white transition-all"
            >
              <img src={"/3-User.svg"} alt="Profile" className="mr-3 text-gray-500" />
              <span className="font-bold">Profile</span>
            </button>
            <button
              onClick={() => handleNavItemClick('settings', true)} 
              className="flex items-center w-full rounded-lg px-4 py-2 text-gray-600 font-medium text-sm hover:bg-white transition-all"
            >
              <img src={"/Setting.svg"} alt="Settings" className="mr-2 text-black" />
              <span className='pl-1'>Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </div>

    <style jsx global>{`
      .custom-scrollbar-sidebar::-webkit-scrollbar {
        width: 4px;
      }
      .custom-scrollbar-sidebar::-webkit-scrollbar-track {
        background: transparent;
      }
      .custom-scrollbar-sidebar::-webkit-scrollbar-thumb {
        background: #bcbcbc;
        border-radius: 10px;
      }
      .custom-scrollbar-sidebar::-webkit-scrollbar-thumb:hover {
        background: #a0a0a0; 
      }
      .custom-scrollbar-sidebar {
        scrollbar-width: thin;
        scrollbar-color: #bcbcbc transparent;
      }
    `}</style>
  </aside>

  {/* Modals */}
  <ProfileModal
    isOpen={isProfileModalOpen}
    onClose={() => setIsProfileModalOpen(false)}
  />
  <SettingsModal
    isOpen={isSettingsModalOpen}
    onClose={() => setIsSettingsModalOpen(false)}
  />
</>

);
};
// Toggle Button Component
export const SidebarToggle = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className={`
        lg:hidden fixed top-4 left-4 z-[60] p-2.5
        bg-white/80 backdrop-blur-sm rounded-lg
        shadow-lg border border-gray-200
        hover:bg-white/90 transition-all duration-200
        transform ${isOpen ? 'translate-x-64' : 'translate-x-0'}
      `}
      aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
    >
      {isOpen ? (
        <X size={20} className="text-gray-700" />
      ) : (
        <Menu size={20} className="text-gray-700" />
      )}
    </button>
  );
};