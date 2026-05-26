import Anthropic from '@anthropic-ai/sdk';
import logger from './logger.js';

const client = new Anthropic();

export class LLMService {
  async generateComponent(prompt, componentType = 'react') {
    logger.info(`🤖 Gerando ${componentType} com Claude: ${prompt}`);

    try {
      const systemPrompt = `Você é um especialista em gerar código ${componentType} de alta qualidade.
      Requisitos:
      - Use hooks (useState, useEffect) para React
      - Paleta: Azul (#00D9FF), Teal, Cyan, Preto, Branco
      - Mobile-first com Tailwind CSS
      - Código limpo e sem comentários desnecessários
      - Exportação padrão
      
      Retorne APENAS o código ${componentType} válido e pronto para produção.`;

      const message = await client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2048,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }]
      });

      const generatedCode = message.content[0].type === 'text' ? message.content[0].text : '';
      logger.info('✓ Código gerado com sucesso');
      return generatedCode;
    } catch (error) {
      logger.error('Erro ao gerar com Claude:', error);
      throw error;
    }
  }

  async analyzeCode(code) {
    logger.info('🔍 Analisando código com Claude');

    try {
      const message = await client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: [{
          role: 'user',
          content: `Analise este código e retorne JSON com: {"issues": [], "quality": 0-100, "suggestions": []}\n\nCódigo:\n${code}`
        }]
      });

      const analysis = JSON.parse(message.content[0].text);
      return analysis;
    } catch (error) {
      logger.error('Erro na análise:', error);
      return { issues: [], quality: 50, suggestions: [] };
    }
  }
}

export default new LLMService();
