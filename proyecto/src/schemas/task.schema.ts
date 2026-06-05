import { z } from 'zod';

export const crearTareaSchema = z.object({
  body: z.object({
    titulo: z.string({ required_error: 'El título es obligatorio' }).min(3),
    descripcion: z.string().optional(),
  }),
});