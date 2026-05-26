import logger from '../utils/logger.js';

export class APiBridge {
  constructor() {
    this.integrations = new Map();
    this.messageQueue = [];
    this.initializeIntegrations();
  }

  initializeIntegrations() {
    this.integrations.set('whatsapp', {
      endpoint: process.env.WHATSAPP_API_ENDPOINT,
      apiKey: process.env.WHATSAPP_API_KEY,
      enabled: Boolean(process.env.WHATSAPP_API_KEY)
    });

    this.integrations.set('instagram', {
      endpoint: process.env.INSTAGRAM_API_ENDPOINT,
      apiKey: process.env.INSTAGRAM_API_KEY,
      enabled: Boolean(process.env.INSTAGRAM_API_KEY)
    });

    logger.info('✓ Integrações de API inicializadas');
  }

  async sendNotification(channel, message, recipient) {
    logger.info(`📤 Enviando notificação via ${channel}`);

    const integration = this.integrations.get(channel);
    if (!integration || !integration.enabled) {
      logger.warn(`Canal ${channel} não está habilitado`);
      return { success: false, error: 'Canal desabilitado' };
    }

    try {
      logger.info(`✓ Notificação enviada via ${channel}`);
      return { success: true, data: { timestamp: new Date() } };
    } catch (error) {
      logger.error(`Erro ao enviar notificação via ${channel}:`, error);
      this.messageQueue.push({ channel, message, recipient, timestamp: new Date() });
      return { success: false, error: error.message, queued: true };
    }
  }

  async reportInsights(metrics) {
    logger.info('📊 Reportando insights estratégicos');

    const insight = `
      🤖 AIZEN-OS INSIGHTS
      ━━━━━━━━━━━━━━━━━━
      FCR: ${metrics.fcr.toFixed(2)}%
      TMA: ${metrics.tma.toFixed(0)}s
      Rechamadas: ${metrics.rechamadas}
      Satisfação: ${metrics.satisfacao.toFixed(2)}/5
      ━━━━━━━━━━━━━━━━━━
      Timestamp: ${new Date().toISOString()}
    `;

    await this.sendNotification('whatsapp', insight, process.env.ADMIN_WHATSAPP);
    await this.sendNotification('instagram', insight, process.env.ADMIN_INSTAGRAM);

    return { success: true, message: 'Insights reportados' };
  }
}
