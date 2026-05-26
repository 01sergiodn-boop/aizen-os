import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AgentOrchestrator } from './orchestrator/AgentOrchestrator.js';
import { AutoReprogrammer } from './auto-reprogrammer/AutoReprogrammer.js';
import { MetaReasoning } from './meta-reasoning/MetaReasoning.js';
import { VoiceSynthesizer } from './voice/VoiceSynthesizer.js';
import { APiBridge } from './api-bridge/APiBridge.js';
import logger from './utils/logger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARES
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// INICIALIZAR AGENTES
const orchestrator = new AgentOrchestrator();
const autoReprogrammer = new AutoReprogrammer();
const metaReasoning = new MetaReasoning();
const voiceSynthesizer = new VoiceSynthesizer();
const apiBridge = new APiBridge();

// ROTA INICIAL
app.get('/', (req, res) => {
  res.json({
    status: 'operational',
    message: 'Núcleo neural ativo. Todos os agentes em sincronia. A atmosfera de operação está pronta.',
    timestamp: new Date()
  });
});

// ROTA: MONITORAMENTO DE MÉTRICAS
app.get('/api/metrics', async (req, res) => {
  try {
    const metrics = await orchestrator.getMetrics();
    res.json(metrics);
  } catch (error) {
    logger.error('Erro ao buscar métricas:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: AUTO-REPROGRAMAÇÃO
app.post('/api/reprogrammer', async (req, res) => {
  try {
    const { prompt, componentType } = req.body;
    
    // Meta-Reasoning: validar prompt
    const isValid = await metaReasoning.validateRequest(prompt);
    if (!isValid) {
      return res.status(400).json({ error: 'Prompt inválido ou inconsistente' });
    }

    // Gerar código
    const generatedCode = await autoReprogrammer.generateComponent(prompt, componentType);
    
    // Validar código gerado
    const validated = await autoReprogrammer.validateCode(generatedCode);
    
    if (validated.isValid) {
      res.json({
        success: true,
        code: generatedCode,
        validation: validated
      });
    } else {
      res.status(400).json({ error: 'Código gerado não passou na validação', details: validated.errors });
    }
  } catch (error) {
    logger.error('Erro na reprogramação:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: MODIFICAR CÓDIGO EXISTENTE
app.post('/api/reprogrammer/modify', async (req, res) => {
  try {
    const { filePath, modification, reason } = req.body;
    
    const result = await autoReprogrammer.modifyCode(filePath, modification, reason);
    res.json(result);
  } catch (error) {
    logger.error('Erro ao modificar código:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: DEPLOY DE CÓDIGO
app.post('/api/reprogrammer/deploy', async (req, res) => {
  try {
    const { codeId, environment } = req.body;
    
    const result = await autoReprogrammer.deploy(codeId, environment);
    res.json(result);
  } catch (error) {
    logger.error('Erro no deploy:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: SÍNTESE DE VOZ
app.post('/api/voice', async (req, res) => {
  try {
    const { text, voiceId } = req.body;
    
    const audioBuffer = await voiceSynthesizer.synthesize(text, voiceId || 'aizen');
    
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(audioBuffer);
  } catch (error) {
    logger.error('Erro na síntese de voz:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: ORQUESTRAÇÃO DE AGENTES
app.post('/api/orchestrator/execute', async (req, res) => {
  try {
    const { task, agents, priority } = req.body;
    
    const result = await orchestrator.executeTask(task, agents, priority);
    res.json(result);
  } catch (error) {
    logger.error('Erro na orquestração:', error);
    res.status(500).json({ error: error.message });
  }
});

// ROTA: PROTOCOLO DE MONITORAMENTO
app.post('/api/monitoring/start', async (req, res) => {
  try {
    await orchestrator.startMonitoring();
    res.json({ status: 'monitoring_active' });
  } catch (error) {
    logger.error('Erro ao iniciar monitoramento:', error);
    res.status(500).json({ error: error.message });
  }
});

// INICIAR SERVIDOR
app.listen(PORT, () => {
  logger.info(`🤖 AIZEN-OS ativo em http://localhost:${PORT}`);
  logger.info('Núcleo neural sincronizado. Aguardando comandos...');
});
