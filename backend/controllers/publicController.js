import Project from '../models/Project.js';
import Faculty from '../models/Faculty.js';
import Department from '../models/Department.js';

// Search and filter approved projects (public access)
export const getPublicProjects = async (req, res) => {
  try {
    const { search, faculty, department, year, page = 1, limit = 12 } = req.query;
    let filter = { status: 'approved' };

    if (faculty) filter.faculty = faculty;
    if (department) filter.department = department;
    if (year) filter.year = parseInt(year);

    let query = Project.find(filter);

    if (search) {
      query = query.find({
        $text: { $search: search }
      });
    }

    const skip = (page - 1) * limit;
    const projects = await query
      .populate('student', 'firstName lastName')
      .populate('faculty')
      .populate('department')
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Project.countDocuments(filter);

    res.json({
      success: true,
      projects,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        count: total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single project details (public)
export const getPublicProjectDetails = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      status: 'approved'
    })
      .populate('student', 'firstName lastName')
      .populate('faculty')
      .populate('department');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Increment download count when accessed
    project.downloadCount += 1;
    await project.save();

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get public faculties and departments
export const getPublicFacultyDepartments = async (req, res) => {
  try {
    const faculties = await Faculty.find().sort({ name: 1 });
    const departments = await Department.find().populate('faculty').sort({ name: 1 });

    res.json({
      success: true,
      faculties,
      departments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
