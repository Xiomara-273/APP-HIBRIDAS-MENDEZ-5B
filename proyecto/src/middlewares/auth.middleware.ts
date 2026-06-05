import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extendemos la interfaz propia de Express para evitar conflictos de tipos
declare global {
  namespace Express {
    interface Request {
      user?: { id: number; email: string };
    }
  }
}

export const verificarToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization']; [cite: 29]
  const token = authHeader && authHeader.split(' ')[1]; [cite: 29]

  if (!token) {
    return res.status(401).json({ success: false, message: 'Acceso denegado.' });
  }

  try {
    const llaveSecreta = process.env.JWT_SECRET || 'llave_secreta_desarrollo';
    const verificado = jwt.verify(token, llaveSecreta) as { id: number; email: string }; [cite: 35]
    
    // Ahora req.user es totalmente nativo y válido en Express
    req.user = verificado; [cite: 35]
    next(); [cite: 35]
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Token inválido.' });
  }
};