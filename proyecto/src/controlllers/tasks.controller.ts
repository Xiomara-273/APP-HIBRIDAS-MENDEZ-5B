import { Request, Response } from 'express';

export const crearTarea = async (req: Request, res: Response) => {
  try {
    // El ID se recupera de forma segura desde el token ya validado
    const userIdAutenticado = req.user?.id; [cite: 35]
    const { titulo, descripcion } = req.body;

    return res.status(201).json({
      success: true,
      message: 'Tarea creada con éxito de forma segura.',
      data: {
        titulo,
        perteneceAlUsuarioId: userIdAutenticado
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error en el servidor.' });
  }
};