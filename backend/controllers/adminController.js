import Project from '../models/Project.js';
import User from '../models/User.js';
import Faculty from '../models/Faculty.js';
import Department from '../models/Department.js';

// Get all projects (pending and approved)
export const getAllProjects = async (req, res) => {
  try {
    const { status, faculty, department, year } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (faculty) filter.faculty = faculty;
    if (department) filter.department = department;
    if (year) filter.year = parseInt(year);

    const projects = await Project.find(filter)
      .populate('student', '-password')
      .populate('faculty')
      .populate('department')
      .populate('reviewedBy', 'email firstName lastName')
      .sort({ submittedAt: -1 });

    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Approve project
export const approveProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(
      id,
      {
        status: 'approved',
        reviewedAt: new Date(),
        reviewedBy: req.user.id
      },
      { new: true }
    ).populate('student', '-password').populate('faculty').populate('department');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({
      success: true,
      message: 'Project approved successfully',
      project
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Reject project
export const rejectProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { feedback } = req.body;

    const project = await Project.findByIdAndUpdate(
      id,
      {
        status: 'rejected',
        feedback,
        reviewedAt: new Date(),
        reviewedBy: req.user.id
      },
      { new: true }
    ).populate('student', '-password').populate('faculty').populate('department');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({
      success: true,
      message: 'Project rejected',
      project
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Manage users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .populate('faculty')
      .populate('department')
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Manage faculties
export const getFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find().sort({ name: 1 });
    res.json({ success: true, faculties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createFaculty = async (req, res) => {
  try {
    const { name, description } = req.body;
    const faculty = new Faculty({ name, description });
    await faculty.save();

    res.status(201).json({
      success: true,
      message: 'Faculty created successfully',
      faculty
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const { name, description } = req.body;
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );

    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty not found' });
    }

    res.json({
      success: true,
      message: 'Faculty updated successfully',
      faculty
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty not found' });
    }

    res.json({ success: true, message: 'Faculty deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Manage departments
export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find()
      .populate('faculty')
      .sort({ name: 1 });

    res.json({ success: true, departments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createDepartment = async (req, res) => {
  try {
    const { name, faculty } = req.body;
    const department = new Department({ name, faculty });
    await department.save();
    await department.populate('faculty');

    res.status(201).json({
      success: true,
      message: 'Department created successfully',
      department
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const { name, faculty } = req.body;
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { name, faculty },
      { new: true }
    ).populate('faculty');

    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.json({
      success: true,
      message: 'Department updated successfully',
      department
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const pendingProjects = await Project.countDocuments({ status: 'pending' });
    const approvedProjects = await Project.countDocuments({ status: 'approved' });
    const rejectedProjects = await Project.countDocuments({ status: 'rejected' });
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });

    res.json({
      success: true,
      stats: {
        totalProjects,
        pendingProjects,
        approvedProjects,
        rejectedProjects,
        totalUsers,
        totalStudents
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
