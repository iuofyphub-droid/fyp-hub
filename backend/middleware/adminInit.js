import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const registerDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      return;
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@iuofyphub.edu.ng';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2026';

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    await User.create({
      role: 'admin',
      email: adminEmail,
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User'
    });

    console.log('✓ Default admin account created');
    console.log(`  Email: ${adminEmail}`);
    console.log('  Password: Check .env file');
  } catch (error) {
    console.error('Admin initialization error:', error.message);
  }
};
