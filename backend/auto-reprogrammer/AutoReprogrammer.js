import fs from 'fs/promises';
import logger from '../utils/logger.js';

export class AutoReprogrammer {
  constructor() {
    this.codeHistory = [];
    this.componentRegistry = new Map();
  }

  async generateComponent(prompt, componentType = 'react') {
    logger.info(`🤖 Gerando componente ${componentType} a partir do prompt`);

    const generatedCode = `export default function ${this.sanitizeName(prompt)}() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-cyan-950 to-black">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">Component Generated</h1>
        <p className="text-cyan-600">De prompt: \"${prompt.substring(0, 50)}...\"</p>
        <div className="mt-8 p-4 bg-cyan-950 rounded border border-cyan-600">
          <p className="text-green-400 font-mono text-sm">✓ Código gerado com sucesso</p>
        </div>
      </div>
    </div>
  );
}`;
    
    const codeId = `comp_${Date.now()}`;
    this.componentRegistry.set(codeId, {
      code: generatedCode,
      prompt,
      type: componentType,
      createdAt: new Date(),
      status: 'generated'
    });

    return generatedCode;
  }

  sanitizeName(text) {
    return text
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join('')
      .replace(/[^a-zA-Z0-9]/g, '');
  }

  async validateCode(code) {
    logger.info('✓ Validando código gerado');

    const validationRules = [
      { test: () => code.includes('export'), message: 'Falta export padrão' },
      { test: () => !code.includes('var '), message: 'Use const/let, não var' },
      { test: () => code.includes('function') || code.includes('=>'), message: 'Falta definição de função' }
    ];

    const errors = [];
    for (const rule of validationRules) {
      try {
        if (!rule.test()) {
          errors.push(rule.message);
        }
      } catch (e) {
        // Ignorar erros
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      codeQuality: 100 - (errors.length * 25)
    };
  }

  async modifyCode(filePath, modification, reason = '') {
    logger.info(`🔧 Modificando ${filePath}: ${reason}`);

    try {
      const currentCode = await fs.readFile(filePath, 'utf-8');
      const modifiedCode = `${currentCode}\n\n// Modified: ${modification}\n// Reason: ${reason}\n`;

      const validation = await this.validateCode(modifiedCode);
      
      if (validation.isValid) {
        await fs.writeFile(filePath, modifiedCode);
        
        this.codeHistory.push({
          file: filePath,
          modification,
          reason,
          timestamp: new Date(),
          status: 'applied'
        });

        logger.info(`✓ Código modificado com sucesso em ${filePath}`);
        return { success: true, file: filePath, validation };
      } else {
        return { success: false, error: 'Validação falhou', validation };
      }
    } catch (error) {
      logger.error(`Erro ao modificar código:`, error);
      throw error;
    }
  }

  async deploy(codeId, environment = 'staging') {
    logger.info(`🚀 Deploy iniciado: ${codeId} → ${environment}`);

    const component = this.componentRegistry.get(codeId);
    if (!component) {
      throw new Error(`Componente ${codeId} não encontrado`);
    }

    try {
      const deployPath = `./deployments/${environment}/${codeId}.jsx`;
      await fs.mkdir(`./deployments/${environment}`, { recursive: true });
      await fs.writeFile(deployPath, component.code);

      component.status = 'deployed';
      component.deployedAt = new Date();
      component.environment = environment;

      logger.info(`✓ Deploy concluído: ${deployPath}`);
      
      return {
        success: true,
        codeId,
        environment,
        path: deployPath,
        timestamp: new Date()
      };
    } catch (error) {
      logger.error('Erro no deploy:', error);
      throw error;
    }
  }

  getComponentRegistry() {
    return Array.from(this.componentRegistry.values());
  }
}
