import { Router } from 'express';
import { crearTarea } from '../controllers/tasks.controller';
import { verificarToken } from '../middlewares/auth.middleware';
import { validarEsquema } from '../middlewares/validate.middleware';
import { crearTareaSchema } from '../schemas/task.schemas';

const router = Router();

// Flujo seguro paso a paso:
router.post(
  '/tasks',
  validarEsquema(crearTareaSchema), // 1. Valida que el JSON tenga la estructura correcta
  verificarToken,            // 2. Valida la identidad mediante el JWT
  crearTarea                 // 3. Ejecuta la acción en el controlador de forma blindada
);

export default router;