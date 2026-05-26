import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import logger from '../utils/logger.js';

export class AuthService {
  hashPassword(password) {
    return bcryptjs.hashSync(password, 10);
  }

  verifyPassword(password, hash) {
    return bcryptjs.compareSync(password, hash);
  }

  generateToken(userId, expiresIn = '24h') {
    logger.info(`🔐 Gerando JWT para usuário: ${userId}`);

    return jwt.sign(
      { userId, timestamp: new Date() },
      process.env.JWT_SECRET || 'aizen-secret-key',
      { expiresIn }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'aizen-secret-key');
    } catch (error) {
      logger.error('Token inválido:', error);
      throw new Error('Token inválido ou expirado');
    }
  }
}

export default new AuthService();
