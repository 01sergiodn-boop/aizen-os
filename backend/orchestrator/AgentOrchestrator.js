import logger from '../utils/logger.js';

export class AgentOrchestrator {
  constructor() {
    this.agents = new Map();
    this.activeMonitoring = false;
    this.metrics = {
      fcr: 0,
      tma: 0,
      rechamadas: 0,
      satisfacao: 0
    };
    
    this.initializeAgents();
  }

  initializeAgents() {
    // Agentes padrão
    this.registerAgent('BI', { type: 'analytics', priority: 8 });
    this.registerAgent('DevOps', { type: 'infrastructure', priority: 9 });
    this.registerAgent('UX', { type: 'interface', priority: 7 });
    this.registerAgent('Security', { type: 'protection', priority: 10 });
    this.registerAgent('VoiceAI', { type: 'communication', priority: 8 });
    
    logger.info('✓ Todos os agentes inicializados');
  }

  registerAgent(name, config) {
    this.agents.set(name, {
      name,
      status: 'idle',
      lastUpdate: new Date(),
      ...config
    });
  }

  async executeTask(task, agentNames, priority = 5) {
    logger.info(`Executando tarefa: ${task} | Prioridade: ${priority}`);
    
    const selectedAgents = agentNames.map(name => this.agents.get(name)).filter(Boolean);
    
    if (selectedAgents.length === 0) {
      throw new Error('Nenhum agente válido selecionado');
    }

    // Ordenar por prioridade
    selectedAgents.sort((a, b) => b.priority - a.priority);

    const results = [];
    for (const agent of selectedAgents) {
      try {
        agent.status = 'executing';
        const result = await this.simulateAgentExecution(agent, task);
        results.push(result);
        agent.status = 'idle';
      } catch (error) {
        logger.error(`Erro no agente ${agent.name}:`, error);
        agent.status = 'error';
      }
    }

    return {
      task,
      executedAgents: selectedAgents.length,
      results,
      timestamp: new Date()
    };
  }

  async simulateAgentExecution(agent, task) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          agent: agent.name,
          task,
          status: 'completed',
          data: {}
        });
      }, 1000);
    });
  }

  async getMetrics() {
    return {
      fcr: Math.random() * 100,
      tma: Math.random() * 600,
      rechamadas: Math.floor(Math.random() * 50),
      satisfacao: Math.random() * 5,
      agents: Array.from(this.agents.values()),
      timestamp: new Date()
    };
  }

  async startMonitoring() {
    this.activeMonitoring = true;
    logger.info('🔍 Protocolo de monitoramento iniciado');

    const monitoringInterval = setInterval(async () => {
      if (!this.activeMonitoring) {
        clearInterval(monitoringInterval);
        return;
      }

      const metrics = await this.getMetrics();
      
      if (metrics.tma > 300) {
        logger.warn('⚠️ ALERTA: TMA acima de 300s. Ativando protocolo de otimização.');
      }

      if (metrics.fcr < 70) {
        logger.warn('⚠️ ALERTA: FCR abaixo de 70%. Investigando falhas.');
      }
    }, 30000);

    return { status: 'monitoring_started' };
  }
}
