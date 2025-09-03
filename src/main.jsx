// src/main.jsx (Recommended to keep BrowserRouter for child components)
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom'; // Keep this if Sidebar uses <Link>
import { Toaster } from 'react-hot-toast';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
          <Toaster position="top-center" />

    <BrowserRouter> {/* Still good to have if child components use <Link>, useNavigate, etc. */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);