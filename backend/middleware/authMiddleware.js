export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    // Verificar token (implementar com AuthService)
    next();
  } catch (error) {
    res.status(401).json({ error: 'Não autorizado' });
  }
};
