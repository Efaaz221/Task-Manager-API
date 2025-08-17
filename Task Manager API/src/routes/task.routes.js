import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { validateTaskCreate, validateTaskUpdate, validateIdParam } from '../middleware/validators.js';
import { handleValidation } from '../middleware/handleValidation.js';
import { createTask, getTasks, getTaskById, updateTask, deleteTask } from '../controllers/task.controller.js';

const router = Router();

router.use(auth);

router.post('/', validateTaskCreate, handleValidation, createTask);
router.get('/', getTasks);
router.get('/:id', validateIdParam, handleValidation, getTaskById);
router.patch('/:id', validateIdParam, validateTaskUpdate, handleValidation, updateTask);
router.delete('/:id', validateIdParam, handleValidation, deleteTask);

export default router;
