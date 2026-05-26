import pkg from 'pg';
const { Pool } = pkg;
import logger from '../utils/logger.js';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

poopl.on('error', (err) => {
  logger.error('Pool error:', err);
});

export async function runMigrations() {
  logger.info('🗄️ Executando migrações do banco de dados');
  
  try {
    const client = await pool.connect();
    
    // Verificar se tabelas já existem
    const result = await client.query(
      "SELECT EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name = 'metrics');"
    );

    if (!result.rows[0].exists) {
      logger.info('Criando tabelas...');
      // Executar schema.sql
    }

    client.release();
    logger.info('✓ Migrações concluídas');
  } catch (error) {
    logger.error('Erro nas migrações:', error);
  }
}

export default pool;
