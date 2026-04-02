import express from 'express';
import {
  getPublicProjects,
  getPublicProjectDetails,
  getPublicFacultyDepartments
} from '../controllers/publicController.js';

const router = express.Router();

// Search and filter approved projects
router.get('/projects', getPublicProjects);

// Get single project details
router.get('/projects/:id', getPublicProjectDetails);

// Get faculties and departments for filtering
router.get('/faculties-departments', getPublicFacultyDepartments);

export default router;
