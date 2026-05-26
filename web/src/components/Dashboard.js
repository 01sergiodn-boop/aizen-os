import React, { useEffect, useState } from 'react';
import API from '../services/api';
import MetricsPanel from './MetricsPanel';
import AgentsPanel from './AgentsPanel';
import ReprogrammerPanel from './ReprogrammerPanel';
import './Dashboard.css';

export default function Dashboard({ activeTab }) {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await API.get('/api/metrics');
      setMetrics(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao buscar métricas:', error);
    }
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return (
    <div className="dashboard-content">
      {activeTab === 'dashboard' && metrics && <MetricsPanel metrics={metrics} />}
      {activeTab === 'agents' && metrics && <AgentsPanel agents={metrics.agents} />}
      {activeTab === 'reprogrammer' && <ReprogrammerPanel />}
    </div>
  );
}
