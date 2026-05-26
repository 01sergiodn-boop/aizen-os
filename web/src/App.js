import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import ThreeBackground from './components/ThreeBackground';
import Sidebar from './components/Sidebar';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <ThreeBackground />
      
      <div className="app-layout">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} />
        
        <div className="main-content">
          <header className="app-header">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="toggle-btn">
              ☰
            </button>
            <h1>AIZEN-OS</h1>
          </header>
          
          <Dashboard activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
}

export default App;
