import express from 'express';
import { body } from 'express-validator';
import { 
  getAllAdmins, 
  createAdmin, 
  updateAdmin, 
  deleteAdmin, 
  resetAdminPassword 
} from '../controllers/adminManagementController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';
import { handleValidationErrors } from '../utils/validation.js';

const router = express.Router();

// All routes require admin authentication
router.use(authenticate);
router.use(authorizeRole(['admin']));

// Get all admins
router.get('/', getAllAdmins);

// Create new admin
router.post(
  '/',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('firstName').trim().notEmpty(),
    body('lastName').trim().notEmpty()
  ],
  handleValidationErrors,
  createAdmin
);

// Update admin
router.put(
  '/:id',
  [
    body('email').isEmail().normalizeEmail(),
    body('firstName').trim().notEmpty(),
    body('lastName').trim().notEmpty()
  ],
  handleValidationErrors,
  updateAdmin
);

// Delete admin
router.delete('/:id', deleteAdmin);

// Reset admin password
router.post(
  '/:id/reset-password',
  [
    body('newPassword').isLength({ min: 6 })
  ],
  handleValidationErrors,
  resetAdminPassword
);

export default router;
