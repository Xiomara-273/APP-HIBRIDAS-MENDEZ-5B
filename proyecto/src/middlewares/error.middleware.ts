import { Request, Response, NextFunction } from 'express';

export const errorMiddleware = (
  error: Error, 
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  console.error(`[Error Server]: ${error.message}`);
  
  return res.status(500).json({
    success: false,
    message: 'Ocurrió un error interno en el servidor.',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
};