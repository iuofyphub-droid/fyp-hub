import express from 'express';
import { body } from 'express-validator';
import { register, login, getCurrentUser, updateProfile, changePassword, forgotPassword, resetPassword } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { handleValidationErrors } from '../utils/validation.js';
import { authLimiter, passwordLimiter } from '../middleware/rateLimiter.js';
import User from '../models/User.js';

const router = express.Router();

// Register
router.post(
  '/register',
  authLimiter, // 5 attempts per 15 minutes
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('firstName').trim().notEmpty(),
    body('lastName').trim().notEmpty(),
    body('matrixNumber').trim().notEmpty(),
    body('faculty').notEmpty(),
    body('department').notEmpty()
  ],
  handleValidationErrors,
  register
);

// Login
router.post(
  '/login',
  authLimiter, // 5 attempts per 15 minutes
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
  ],
  handleValidationErrors,
  login
);

// Get current user
router.get('/me', authenticate, getCurrentUser);

// Update profile
router.put('/profile', authenticate, updateProfile);

// Change password
router.post(
  '/change-password',
  [
    body('currentPassword').notEmpty(),
    body('newPassword').isLength({ min: 6 }),
    body('confirmPassword').notEmpty()
  ],
  authenticate,
  handleValidationErrors,
  changePassword
);

// Forgot password - request reset link
router.post(
  '/forgot-password',
  passwordLimiter, // 3 attempts per hour
  [
    body('email').isEmail().normalizeEmail()
  ],
  handleValidationErrors,
  forgotPassword
);

// Reset password - use reset token to set new password
router.post(
  '/reset-password',
  passwordLimiter, // 3 attempts per hour
  [
    body('token').notEmpty(),
    body('email').isEmail().normalizeEmail(),
    body('newPassword').isLength({ min: 6 }),
    body('confirmPassword').notEmpty()
  ],
  handleValidationErrors,
  resetPassword
);

// Temporary: Reset admin password (for development only)
router.post('/reset-admin', async (req, res) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@iuofyphub.edu.ng';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2026';

    const user = await User.findOne({ email: adminEmail });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    user.password = adminPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Admin password reset successfully',
      email: adminEmail,
      password: adminPassword
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
