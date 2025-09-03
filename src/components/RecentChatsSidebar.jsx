import React from 'react';

const RecentChatsSidebar = ({ chats, selectedChatId, onSelect }) => {
  return (
    <aside className="w-64 bg-white/70 h-full border-r border-gray-200 flex flex-col p-4">
      <h2 className="text-lg font-bold mb-4 text-gray-700">Recent Chats</h2>
      <div className="flex-1 overflow-y-auto space-y-2">
        {chats.map(chat => (
          <button
            key={chat.id}
            onClick={() => onSelect(chat.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-150 font-medium text-gray-800 hover:bg-gray-100 focus:outline-none ${selectedChatId === chat.id ? 'bg-gray-200 font-bold' : ''}`}
          >
            <div className="truncate">{chat.preview}</div>
            {chat.time && <div className="text-xs text-gray-400 mt-1">{chat.time}</div>}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default RecentChatsSidebar; 