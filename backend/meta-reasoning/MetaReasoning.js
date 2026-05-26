import logger from '../utils/logger.js';

export class MetaReasoning {
  constructor() {
    this.decisionLog = [];
    this.inconsistencies = [];
  }

  async validateRequest(prompt) {
    logger.info('🧠 Meta-Reasoning: Validando solicitação');

    const checks = [
      { name: 'length', test: () => prompt.length > 10, message: 'Prompt muito curto' },
      { name: 'coherence', test: () => this.checkCoherence(prompt), message: 'Prompt incoerente' },
      { name: 'safety', test: () => this.checkSafety(prompt), message: 'Prompt contém conteúdo inseguro' }
    ];

    const results = {
      valid: true,
      checks: [],
      inconsistencies: []
    };

    for (const check of checks) {
      try {
        const passed = check.test();
        results.checks.push({ name: check.name, passed });
        
        if (!passed) {
          results.valid = false;
          results.inconsistencies.push(check.message);
        }
      } catch (error) {
        logger.warn(`Erro na verificação ${check.name}:`, error);
      }
    }

    this.recordDecision(prompt, results);
    return results.valid;
  }

  checkCoherence(text) {
    const minWords = 3;
    const words = text.trim().split(/\s+/).length;
    return words >= minWords;
  }

  checkSafety(text) {
    const blockedKeywords = ['delete', 'drop', 'truncate', 'malware'];
    const textLower = text.toLowerCase();
    return !blockedKeywords.some(keyword => textLower.includes(keyword));
  }

  recordDecision(input, decision) {
    this.decisionLog.push({
      input,
      decision,
      timestamp: new Date()
    });

    if (this.decisionLog.length > 1000) {
      this.decisionLog = this.decisionLog.slice(-1000);
    }
  }

  getDecisionLog() {
    return this.decisionLog;
  }
}
