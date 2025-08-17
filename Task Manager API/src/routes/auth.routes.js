import { Router } from 'express';
import { validateSignup, validateLogin } from '../middleware/validators.js';
import { handleValidation } from '../middleware/handleValidation.js';
import { signup, login } from '../controllers/auth.controller.js';

const router = Router();

router.post('/signup', validateSignup, handleValidation, signup);
router.post('/login', validateLogin, handleValidation, login);

export default router;
