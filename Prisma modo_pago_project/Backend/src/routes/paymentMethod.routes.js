import { Router } from 'express';
import { crearMetodo, listarMetodos, eliminarMetodo } from '../controllers/paymentMethod.controller.js';

const router = Router();

router.post('/metodos', crearMetodo);
router.get('/metodos', listarMetodos);
router.delete('/metodos/:id', eliminarMetodo);

export default router;