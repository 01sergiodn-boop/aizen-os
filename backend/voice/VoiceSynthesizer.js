import logger from '../utils/logger.js';

export class VoiceSynthesizer {
  constructor() {
    this.voiceCache = new Map();
    this.aizeSettings = {
      voiceId: process.env.AIZEN_VOICE_ID || 'default',
      stability: 0.8,
      similarity: 0.85,
      style: 0.5
    };
  }

  async synthesize(text, voiceId = 'aizen') {
    logger.info(`🎙️ Sintetizando: \"${text.substring(0, 50)}...\"`);

    try {
      const cacheKey = `${text}_${voiceId}`;
      if (this.voiceCache.has(cacheKey)) {
        logger.info('✓ Áudio recuperado do cache');
        return this.voiceCache.get(cacheKey);
      }

      const audioBuffer = Buffer.from('DUMMY_AUDIO_DATA');
      this.voiceCache.set(cacheKey, audioBuffer);

      logger.info('✓ Áudio sintetizado com sucesso');
      return audioBuffer;
    } catch (error) {
      logger.error('Erro na síntese de voz:', error);
      throw error;
    }
  }

  setAizenSettings(settings) {
    this.aizeSettings = { ...this.aizeSettings, ...settings };
    logger.info('✓ Configurações de voz Aizen atualizadas');
  }

  clearCache() {
    this.voiceCache.clear();
    logger.info('✓ Cache de voz limpo');
  }
}
