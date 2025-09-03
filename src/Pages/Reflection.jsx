import React, { useState } from 'react';
import { Search, Upload, MoreVertical } from 'lucide-react';

import welcomeBgImage from '../Images/00.png';   // ADJUST PATH AS NEEDED
import customIcon from '../Images/image 24.png'; // Your compass logo
import { Sidebar } from '../components/sidebarr';
import { useLocation } from 'react-router-dom';

const FilesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('My Files');

  const files = [
    { id: 1, name: 'Shopping_List_Very_Long_Name_To_Test_Truncation.xlsx', type: 'excel', extension: '.xlsx', size: '2.4 MB', modified: '2 days ago' },
    { id: 2, name: 'Presentation_Deck_Final_V2.pdf', type: 'pdf', extension: '.pdf', size: '1.8 MB', modified: '3 days ago' },
    { id: 3, name: 'Project_Proposal_Draft.docx', type: 'word', extension: '.docx', size: '854 KB', modified: '1 week ago' },
    { id: 4, name: 'Budget_Analysis_Q4.xlsx', type: 'excel', extension: '.xlsx', size: '3.2 MB', modified: '2 weeks ago' },
    { id: 5, name: 'Meeting_Minutes_Oct_25.xlsx', type: 'excel', extension: '.xlsx', size: '1.5 MB', modified: '1 day ago' },
    { id: 6, name: 'User_Manual_App_V1.pdf', type: 'pdf', extension: '.pdf', size: '2.1 MB', modified: '4 days ago' },
    { id: 7, name: 'Research_Paper_Summary.docx', type: 'word', extension: '.docx', size: '721 KB', modified: '5 days ago' },
    { id: 8, name: 'Sales_Report_November.xlsx', type: 'excel', extension: '.xlsx', size: '4.1 MB', modified: '1 week ago' },
    { id: 9, name: 'Invoice_Client_ABC.xlsx', type: 'excel', extension: '.xlsx', size: '892 KB', modified: '3 days ago' },
    { id: 10, name: 'Contract_Agreement.pdf', type: 'pdf', extension: '.pdf', size: '1.2 MB', modified: '6 days ago' },
     { id: 11, name: 'Shopping_List_Very_Long_Name_To_Test_Truncation.xlsx', type: 'excel', extension: '.xlsx', size: '2.4 MB', modified: '2 days ago' },
    { id: 12, name: 'Presentation_Deck_Final_V2.pdf', type: 'pdf', extension: '.pdf', size: '1.8 MB', modified: '3 days ago' },
    { id: 13, name: 'Project_Proposal_Draft.docx', type: 'word', extension: '.docx', size: '854 KB', modified: '1 week ago' },
    { id: 14, name: 'Budget_Analysis_Q4.xlsx', type: 'excel', extension: '.xlsx', size: '3.2 MB', modified: '2 weeks ago' },
    { id: 15, name: 'Meeting_Minutes_Oct_25.xlsx', type: 'excel', extension: '.xlsx', size: '1.5 MB', modified: '1 day ago' },
    { id: 16, name: 'User_Manual_App_V1.pdf', type: 'pdf', extension: '.pdf', size: '2.1 MB', modified: '4 days ago' },
    { id: 17, name: 'Research_Paper_Summary.docx', type: 'word', extension: '.docx', size: '721 KB', modified: '5 days ago' },
    { id: 18, name: 'Sales_Report_November.xlsx', type: 'excel', extension: '.xlsx', size: '4.1 MB', modified: '1 week ago' },
    { id: 19, name: 'Invoice_Client_ABC.xlsx', type: 'excel', extension: '.xlsx', size: '892 KB', modified: '3 days ago' },
    { id: 20, name: 'Contract_Agreement.pdf', type: 'pdf', extension: '.pdf', size: '1.2 MB', modified: '6 days ago' },
    // Add more files if needed for testing scroll
  ];

  const getFileIcon = (type) => {
    const commonImgClass = "w-full h-full object-contain drop-shadow-lg";
    const fallbackDivClass = "w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg hidden";
    switch (type) {
      case 'excel':
        return (
          <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-200">
            <img src="/excel.png.png" alt="Excel File" className={commonImgClass} onError={(e) => { e.target.style.display = 'none'; if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex'; }} />
            <div className={`${fallbackDivClass} bg-gradient-to-br from-green-500 to-green-600`}>X</div>
          </div>
        );
      case 'pdf':
        return (
          <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-200">
            <img src="/word.png.png" alt="PDF File" className={commonImgClass} onError={(e) => { e.target.style.display = 'none'; if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex'; }} />
            <div className={`${fallbackDivClass} bg-gradient-to-br from-red-500 to-red-600`}>📄</div>
          </div>
        );
      case 'word':
        return (
          <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-200">
            <img src="/theme.png.png" alt="Word File" className={commonImgClass} onError={(e) => { e.target.style.display = 'none'; if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex'; }} />
            <div className={`${fallbackDivClass} bg-gradient-to-br from-blue-500 to-blue-600`}>W</div>
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-200">
            📄
          </div>
        );
    }
  };

  const handleUpload = () => {
    console.log('Upload button clicked');
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const location = useLocation();
  const [sidebarOn, setSidebarOn] = useState(true);

  const shouldBeInitiallyCollapsed = location.pathname === '/settings';

  const sidebarMarginClass = sidebarOn ? 'ml-72' : 'ml-0'; // Assumes sidebar width w-72 (18rem)

  const gridClassesWhenSidebarIsOff = "grid-cols-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10";
  const gridClassesWhenSidebarIsOn = "grid-cols-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8";

  return (
    <div
      className="flex h-screen w-screen bg-cover bg-center bg-no-repeat font-[Manrope,sans-serif] overflow-hidden"
      style={{ backgroundImage: `url(${welcomeBgImage})` }}
    >
      <Sidebar
        sidebarOn={sidebarOn}
        setSidebarOn={setSidebarOn}
        initialIsCollapsed={shouldBeInitiallyCollapsed}
      />

      <div className={`flex-1 flex flex-col ${sidebarMarginClass} transition-all duration-300 ease-in-out h-screen overflow-y-auto`}>
        <header className="w-full px-6 md:px-10 py-6 md:py-8 flex items-center justify-between relative z-10 shrink-0">
          <div className="flex items-center">
            {/* Logo and Toggle Section */}
            <div className="flex flex-col gap-4">
              {/* Logo */}
              <div className={`transition-all duration-300 ease-in-out transform ${
                sidebarOn 
                  ? 'opacity-0 scale-0 -translate-x-6 pointer-events-none w-0' 
                  : 'opacity-100 scale-100 translate-x-0 w-20 md:w-24'
              }`}>
                <img
                  src={customIcon}
                  alt="Clarity Os Logo"
                  className="h-20 md:h-24 object-contain transition-all duration-300"
                />
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => {
                  if (!sidebarOn) {
                    setSidebarOn(true);
                  }
                }}
                className={`relative inline-block w-12 h-7 align-middle select-none focus:outline-none
                          transition-all duration-300 ease-in-out transform
                          ${sidebarOn ? 'opacity-0 pointer-events-none scale-0 -translate-x-4' : 'opacity-100 scale-100 translate-x-0'}`}
                aria-label={sidebarOn ? undefined : "Open sidebar"}
                disabled={sidebarOn}
              >
                <div className={`block w-12 h-7 rounded-full bg-gray-300 transition-all duration-300`}></div>
                <div
                  className={`absolute top-0.5 w-6 h-6 rounded-full bg-white border border-gray-300 left-1 transition-all duration-300`}
                ></div>
              </button>
            </div>

            <div className={`ml-6 transition-all duration-300 ease-in-out ${
              sidebarOn ? 'block' : 'hidden md:block'
            }`}>
              <h1 className="text-2xl font-bold text-[#233C54] transition-all duration-300">Files</h1>
              <p className="text-sm text-gray-700 transition-all duration-300">Manage your documents</p>
            </div>
          </div>

          <button
            onClick={handleUpload}
            className="px-6 py-3 bg-gradient-to-r from-[#233C54] to-[#1a2c3f] text-white rounded-xl shadow-lg
                       hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-[#233C54]/50 focus:ring-offset-2
                       flex items-center space-x-2 text-sm font-semibold"
          >
            <Upload className="w-5 h-5" />
            <span>Upload Document</span>
          </button>
        </header>

        <main className="px-6 md:px-10 pb-10 relative z-10 flex-grow">
          <div className="flex space-x-1 mb-8 bg-white/80 backdrop-blur-sm p-1 rounded-xl shadow-sm w-fit transition-all duration-300">
            <button
              onClick={() => setActiveTab('My Files')}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${activeTab === 'My Files'
                ? 'bg-[#233C54] text-white shadow-md transform scale-105'
                : 'text-gray-700 hover:text-[#233C54] hover:bg-white/50'
                }`}
            >
              My Files
            </button>
            <button
              onClick={() => setActiveTab('All Files')}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${activeTab === 'All Files'
                ? 'bg-[#233C54] text-white shadow-md transform scale-105'
                : 'text-gray-700 hover:text-[#233C54] hover:bg-white/50'
                }`}
            >
              All Files
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 space-y-4 md:space-y-0">
            <div className="relative max-w-lg w-full md:w-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 transition-all duration-200" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-4 bg-white/90 backdrop-blur-sm border border-white/30 rounded-xl
                           text-gray-800 placeholder-gray-500 text-sm font-medium
                           focus:outline-none focus:ring-2 focus:ring-[#233C54]/30 focus:border-[#233C54]/50
                           shadow-md hover:shadow-lg transition-all duration-300"
              />
            </div>
          </div>

          <div className={`grid ${sidebarOn ? gridClassesWhenSidebarIsOn : gridClassesWhenSidebarIsOff} gap-4 transition-all duration-300`}>
            {filteredFiles.map((file, index) => (
              <div
                key={file.id}
                className="bg-white/30 backdrop-blur-sm rounded-xl p-3 shadow-md border border-white/30
                           transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group
                           hover:bg-white/95 hover:border-[#233C54]/20 flex flex-col items-center
                           animate-fadeIn"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-center mb-2">
                  {getFileIcon(file.type)}
                </div>
                <div className="text-center space-y-1 w-full">
                  <h3 className="text-xs font-semibold text-gray-800 truncate group-hover:text-[#233C54] transition-colors duration-200">
                    {file.name}
                  </h3>
                  <p className="text-xs text-gray-600 transition-colors duration-200">{file.extension}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-200 mt-2 flex justify-center">
                  <button className="p-1 hover:bg-gray-200/50 rounded-full transition-all duration-200 hover:scale-110">
                    <MoreVertical className="w-3 h-3 text-gray-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredFiles.length === 0 && (
            <div className="text-center py-20 animate-fadeIn">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 max-w-md mx-auto shadow-xl border border-white/30 transition-all duration-300 hover:shadow-2xl">
                <div className="text-gray-400 mb-6">
                  <Search className="w-20 h-20 mx-auto transition-all duration-300 animate-pulse" />
                </div>
                <h3 className="text-gray-800 text-xl font-bold mb-2">No files found</h3>
                <p className="text-gray-600 text-sm">Try adjusting your search query or upload some documents</p>
                <button
                  onClick={handleUpload}
                  className="mt-6 px-6 py-3 bg-[#233C54] text-white rounded-xl font-semibold
                            hover:bg-[#1a2c3f] transition-all duration-300 shadow-md hover:shadow-lg
                            transform hover:-translate-y-0.5 hover:scale-105"
                >
                  Upload Your First File
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FilesPage;