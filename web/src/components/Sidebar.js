import React from 'react';
import './Sidebar.css';

export default function Sidebar({ activeTab, setActiveTab, isOpen }) {
  const tabs = [
    { id: 'dashboard', label: '📊 Métricas', icon: '📊' },
    { id: 'agents', label: '🤖 Agentes', icon: '🤖' },
    { id: 'reprogrammer', label: '⚙️ Reprogramar', icon: '⚙️' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2>AIZEN-OS</h2>
      </div>
      
      <nav className="sidebar-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>v1.0.0</p>
      </div>
    </aside>
  );
}
