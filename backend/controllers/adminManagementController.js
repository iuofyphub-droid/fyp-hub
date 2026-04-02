import User from '../models/User.js';

// Get all admins
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' }).select('-password');
    res.json({
      success: true,
      admins
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create new admin
export const createAdmin = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Validate input
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: 'Admin with this email already exists' });
    }

    // Create new admin
    const newAdmin = new User({
      role: 'admin',
      email,
      password,
      firstName,
      lastName
    });

    await newAdmin.save();

    res.status(201).json({
      success: true,
      message: 'Admin created successfully',
      admin: newAdmin.toJSON()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update admin
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, firstName, lastName } = req.body;

    // Validate input
    if (!email || !firstName || !lastName) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Check if email is already in use by another admin
    const existingAdmin = await User.findOne({ email, _id: { $ne: id } });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: 'Email is already in use' });
    }

    const admin = await User.findByIdAndUpdate(
      id,
      { email, firstName, lastName },
      { new: true }
    ).select('-password');

    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    res.json({
      success: true,
      message: 'Admin updated successfully',
      admin
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete admin (but keep at least one admin)
export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting the current user
    if (req.user.id === id) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own admin account' });
    }

    // Check if this is the last admin
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) {
      return res.status(400).json({ success: false, message: 'Cannot delete the last admin account' });
    }

    const admin = await User.findByIdAndDelete(id);
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    res.json({
      success: true,
      message: 'Admin deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Reset admin password (admin action)
export const resetAdminPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    // Validate input
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const admin = await User.findById(id);
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    if (admin.role !== 'admin') {
      return res.status(400).json({ success: false, message: 'User is not an admin' });
    }

    admin.password = newPassword;
    await admin.save();

    res.json({
      success: true,
      message: 'Admin password reset successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
