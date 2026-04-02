import express from 'express';
import {
  uploadProject,
  getStudentProjects,
  getProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Upload project
router.post(
  '/upload',
  upload.single('file'),
  uploadProject
);

// Get student's projects
router.get('/my-projects', getStudentProjects);

// Get single project
router.get('/:id', getProject);

// Update project
router.put(
  '/:id',
  upload.single('file'),
  updateProject
);

// Delete project
router.delete('/:id', deleteProject);

export default router;
