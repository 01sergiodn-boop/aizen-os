import { ElevenLabsClient } from 'elevenlabs';
import logger from '../utils/logger.js';

const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY
});

export class TextToSpeechService {
  async synthesize(text, voiceId = 'aizen') {
    logger.info(`🎙️ Sintetizando com ElevenLabs: "${text.substring(0, 50)}..."`);

    try {
      const audioStream = await client.textToSpeech.convert({
        text,
        voice_id: voiceId === 'aizen' ? process.env.AIZEN_VOICE_ID : voiceId,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.8,
          similarity_boost: 0.85
        }
      });

      const audioBuffer = await audioStream.arrayBuffer();
      logger.info('✓ Áudio sintetizado com sucesso');
      return Buffer.from(audioBuffer);
    } catch (error) {
      logger.error('Erro na síntese:', error);
      throw error;
    }
  }
}

export default new TextToSpeechService();
