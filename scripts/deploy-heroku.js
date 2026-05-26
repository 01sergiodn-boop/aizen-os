#!/usr/bin/env node

import logger from '../backend/utils/logger.js';

logger.info('🚀 Iniciando deploy para Heroku...');

// Verificar variáveis de ambiente
const requiredEnvs = ['DATABASE_URL', 'ANTHROPIC_API_KEY', 'JWT_SECRET'];
const missingEnvs = requiredEnvs.filter(env => !process.env[env]);

if (missingEnvs.length > 0) {
  logger.error(`Variáveis de ambiente faltando: ${missingEnvs.join(', ')}`);
  process.exit(1);
}

logger.info('✓ Todas as variáveis de ambiente configuradas');
logger.info('Deploy para Heroku pronto!');
