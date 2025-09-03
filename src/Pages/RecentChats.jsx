import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import welcomeBgImage from '../Images/00.png';
import { Sidebar } from '../components/sidebarr';
import customIconLogo from '../Images/image 24.png';

// Mock data (same as before)
const chatData = {
  1: [
    { from: 'user', text: "Need to apply for emergency leave", input: true },
    { from: 'user', text: "I have a family emergency and need <b>immediate leave</b>." },
    { from: 'ai', text: "I understand this is urgent. Have you spoken with your supervisor?" },
    { from: 'user', text: "Yes, I just informed them." },
    { from: 'ai', text: "Alright, I will proceed to submit your emergency leave request." }
  ],
  2: [
    { from: 'user', text: "How many casual leaves do I have left?", input: true },
    { from: 'ai', text: "You currently have <b>4 casual leaves</b> remaining for this year." },
    { from: 'user', text: "Thanks! Can I use 2 for next Monday and Tuesday?" },
    { from: 'ai', text: "Yes, I have scheduled your casual leaves for those dates." }
  ],
  3: [
    { from: 'user', text: "Can I cancel my approved sick leave?", input: true },
    { from: 'ai', text: "Yes, sick leave for <b>June 5th</b> is currently approved. Do you want to cancel it?" },
    { from: 'user', text: "Yes, cancel it please." },
    { from: 'ai', text: "Done. Your sick leave has been cancelled." }
  ],
  4: [
    { from: 'user', text: "How do I apply for paternity leave?", input: true },
    { from: 'ai', text: "To apply for paternity leave, please specify your expected leave dates." },
    { from: 'user', text: "From June 10th to June 20th." },
    { from: 'ai', text: "Thanks. I have submitted your paternity leave request for June 10–20." }
  ]
};

const RecentChats = () => {
  const [inputValue, setInputValue] = useState('');
  const [sidebarOn, setSidebarOn] = useState(true);
  const shouldBeInitiallyCollapsed = false;
  const { id } = useParams();

  const currentChatId = id || '1';
  const messages = chatData[currentChatId] || chatData[1];

  const scrollToTop = () => {
    const chatContainer = document.querySelector('.chat-messages-container');
    if (chatContainer) {
      chatContainer.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    
    <div className="flex h-screen w-screen bg-gray-100 overflow-hidden">
      <Sidebar
        sidebarOn={sidebarOn}
        setSidebarOn={setSidebarOn}
        initialIsCollapsed={shouldBeInitiallyCollapsed}
      />
      {/* Main chat area - its left padding changes based on sidebarOn */}
      <div
        className={`${sidebarOn ? 'pl-72' : 'pl-0'} flex-1 flex flex-col items-center bg-cover bg-center bg-no-repeat relative transition-all duration-300 ease-in-out`}
        style={{ backgroundImage: `url(${welcomeBgImage})` }}
      >
        {/* Mobile Toggle and Scroll Top Container */}
        <div className="absolute top-8 left-8 flex flex-col items-center gap-4 z-10">
          {/* Logo and Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className={`transition-all duration-300 ${
              sidebarOn ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
            aria-label="Scroll to top"
          >
            <img 
              src={customIconLogo} 
              alt="Logo" 
              className="w-24 h-24 object-contain"
            />
          </button>

          {/* Toggle Button - now positioned below the logo */}
          <button
            onClick={() => setSidebarOn((prev) => !prev)}
            className="relative inline-block w-12 h-7 align-middle select-none focus:outline-none"
            aria-label="Toggle sidebar"
          >
            <div className={`block w-12 h-7 rounded-full transition-colors duration-200 ${sidebarOn ? '' : 'bg-gray-300'}`}></div>
            <div
              className={`absolute top-0.5 transition-all duration-200 w-6 h-6 rounded-full bg-white border border-gray-300 ${sidebarOn ? 'left-5' : 'left-1'}`}
            ></div>
          </button>
        </div>

        {/* Chat content wrapper */}
        <div
          className="flex flex-col w-full max-w-3xl mx-auto h-full pt-16 sm:pt-24 pb-6 sm:pb-8"
        >
          <div className="flex-grow w-full flex flex-col gap-3 overflow-y-auto pr-2 chat-messages-container">
            <div className="flex flex-col gap-3">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`
                    max-w-[80%] px-5 py-3 rounded-xl text-base shadow-sm
                    ${msg.from === 'user' ? 'bg-white self-end text-gray-900' : 'bg-[#f7f3ea] self-start text-gray-900'}
                  `}
                  style={{ fontWeight: msg.from === 'user' ? 500 : 400 }}
                  dangerouslySetInnerHTML={msg.input ? undefined : { __html: msg.text }}
                >
                  {msg.input && (
                    <>
                      <span className="text-lg font-medium">{msg.text}</span>
                     
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
          
     
          {/* Input bar at the bottom */}
          <div className="w-full flex items-center bg-white rounded-xl shadow px-4 py-3 mt-4">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="what's on your mind?"
              // Added py-2 here to increase the input field's height
              className="flex-grow bg-transparent text-gray-800 placeholder-gray-500 text-lg focus:outline-none py-2"
            />
            <button 
              className="ml-2 bg-white rounded-full shadow px-2 py-1 hover:scale-110 transition-transform duration-200 ease-in-out"
              aria-label="Send message"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentChats;