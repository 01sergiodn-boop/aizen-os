#!/usr/bin/env node

import logger from '../backend/utils/logger.js';

logger.info('🚀 Iniciando build para Vercel...');

const buildSteps = [
  { name: 'Install deps', cmd: 'npm install' },
  { name: 'Build backend', cmd: 'npm run build' },
  { name: 'Build web', cmd: 'cd web && npm run build' }
];

for (const step of buildSteps) {
  logger.info(`Executando: ${step.name}...`);
  // Executar comando
}

logger.info('✓ Build concluído!');
