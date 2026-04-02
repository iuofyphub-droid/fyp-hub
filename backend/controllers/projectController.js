import Project from '../models/Project.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Upload project
export const uploadProject = async (req, res) => {
  try {
    const { title, abstract, supervisor, year, department } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File is required' });
    }

    const project = new Project({
      student: req.user.id,
      title,
      abstract,
      supervisor,
      year: year || 2026,
      department,
      faculty: req.body.faculty,
      fileOriginalName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
      fileType: req.file.mimetype
    });

    await project.save();
    await project.populate([
      { path: 'student' },
      { path: 'faculty' },
      { path: 'department' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Project uploaded successfully',
      project
    });
  } catch (error) {
    // Clean up uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get student's projects
export const getStudentProjects = async (req, res) => {
  try {
    const projects = await Project.find({ student: req.user.id })
      .populate('faculty')
      .populate('department')
      .populate('reviewedBy', 'email firstName lastName')
      .sort({ createdAt: -1 });

    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single project
export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('student', '-password')
      .populate('faculty')
      .populate('department')
      .populate('reviewedBy', 'email firstName lastName');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Only allow owner or admin to view pending/rejected projects
    if (project.status !== 'approved' && 
        project.student._id.toString() !== req.user.id && 
        req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update project
export const updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Only owner can update
    if (project.student.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    // Only update pending or rejected projects
    if (!['pending', 'rejected'].includes(project.status)) {
      return res.status(400).json({ success: false, message: 'Cannot update approved projects' });
    }

    const { title, abstract, supervisor, year } = req.body;

    // Update file if provided
    if (req.file) {
      // Delete old file
      const oldFilePath = path.join(__dirname, '../uploads', path.basename(project.fileUrl));
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }

      project.fileOriginalName = req.file.originalname;
      project.fileUrl = `/uploads/${req.file.filename}`;
      project.fileSize = req.file.size;
      project.fileType = req.file.mimetype;
    }

    if (title) project.title = title;
    if (abstract) project.abstract = abstract;
    if (supervisor) project.supervisor = supervisor;
    if (year) project.year = year;

    await project.save();
    await project.populate('faculty').populate('department');

    res.json({
      success: true,
      message: 'Project updated successfully',
      project
    });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Only owner can delete
    if (project.student.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    // Delete file
    const filePath = path.join(__dirname, '../uploads', path.basename(project.fileUrl));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
