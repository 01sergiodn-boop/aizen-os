import React from 'react';
import './AgentsPanel.css';

export default function AgentsPanel({ agents }) {
  return (
    <div className="agents-container">
      <h2>🤖 Estado dos Agentes</h2>
      <div className="agents-grid">
        {agents?.map((agent) => (
          <div key={agent.name} className={`agent-card agent-${agent.status}`}>
            <div className="agent-header">
              <h3>{agent.name}</h3>
              <span className="agent-status">{agent.status.toUpperCase()}</span>
            </div>
            <div className="agent-details">
              <p>Tipo: {agent.type}</p>
              <p>Prioridade: {agent.priority}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
