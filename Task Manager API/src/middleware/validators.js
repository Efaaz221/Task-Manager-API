import { body, param } from 'express-validator';

export const validateSignup = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const validateTaskCreate = [
  body('title').isString().trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('completed').optional().isBoolean().withMessage('Completed must be boolean')
];

export const validateTaskUpdate = [
  body('title').optional().isString().trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('completed').optional().isBoolean().withMessage('Completed must be boolean')
];

export const validateIdParam = [
  param('id').isMongoId().withMessage('Invalid task id')
];
