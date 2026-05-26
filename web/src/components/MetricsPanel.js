import React from 'react';
import './MetricsPanel.css';

export default function MetricsPanel({ metrics }) {
  const MetricBox = ({ label, value, unit, color }) => (
    <div className={`metric-box metric-${color}`}>
      <p className="metric-label">{label}</p>
      <div className="metric-value-container">
        <span className="metric-value">{value}</span>
        <span className="metric-unit">{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="metrics-grid">
      <MetricBox label="FCR" value={metrics.fcr?.toFixed(1)} unit="%" color="cyan" />
      <MetricBox label="TMA" value={metrics.tma?.toFixed(0)} unit="s" color="green" />
      <MetricBox label="Rechamadas" value={metrics.rechamadas} unit="" color="red" />
      <MetricBox label="Satisfação" value={metrics.satisfacao?.toFixed(1)} unit="/5" color="yellow" />
    </div>
  );
}
