import React, { useState } from 'react';
import API from '../services/api';
import './ReprogrammerPanel.css';

export default function ReprogrammerPanel() {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateComponent = async () => {
    setLoading(true);
    try {
      const response = await API.post('/api/reprogrammer', {
        prompt,
        componentType: 'react'
      });

      if (response.data.success) {
        setGeneratedCode(response.data.code);
      }
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reprogrammer-panel">
      <h2>⚙️ Auto-Reprogramação</h2>
      
      <div className="reprogrammer-section">
        <label>Descreva o componente</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ex: Um dashboard com gráficos animados..."
          rows="4"
        />
      </div>

      <button
        onClick={generateComponent}
        disabled={loading}
        className="generate-btn"
      >
        {loading ? 'Gerando...' : '🤖 Gerar Componente'}
      </button>

      {generatedCode && (
        <div className="code-output">
          <h3>Código Gerado</h3>
          <pre>
            <code>{generatedCode}</code>
          </pre>
          <button className="deploy-btn">🚀 Deploy</button>
        </div>
      )}
    </div>
  );
}
