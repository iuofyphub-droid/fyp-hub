import express from 'express';
import {
  getAllProjects,
  approveProject,
  rejectProject,
  getUsers,
  deleteUser,
  getFaculties,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getDashboardStats
} from '../controllers/adminController.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(authenticate);
router.use(authorizeRole(['admin']));

// Projects
router.get('/projects', getAllProjects);
router.put('/projects/:id/approve', approveProject);
router.put('/projects/:id/reject', rejectProject);

// Users
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

// Faculties
router.get('/faculties', getFaculties);
router.post('/faculties', createFaculty);
router.put('/faculties/:id', updateFaculty);
router.delete('/faculties/:id', deleteFaculty);

// Departments
router.get('/departments', getDepartments);
router.post('/departments', createDepartment);
router.put('/departments/:id', updateDepartment);
router.delete('/departments/:id', deleteDepartment);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

export default router;
