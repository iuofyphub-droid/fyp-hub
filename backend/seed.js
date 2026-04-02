import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Faculty from './models/Faculty.js';
import Department from './models/Department.js';

dotenv.config();

const FACULTIES_AND_DEPARTMENTS = [
  {
    name: 'College of Arts & Social Sciences',
    departments: [
      'Economics & Development Studies',
      'English',
      'Geography & Regional Planning',
      'International Relations & Strategic Studies',
      'Mass Communication',
      'Political Science & Public Administration',
      'Sociology & Anthropology',
      'Theatre Arts'
    ]
  },
  {
    name: 'College of Business & Management Studies',
    departments: [
      'Accounting',
      'Banking & Finance',
      'Business Administration'
    ]
  },
  {
    name: 'College of Law',
    departments: ['Law']
  },
  {
    name: 'College of Engineering',
    departments: [
      'Civil Engineering',
      'Mechanical Engineering',
      'Electrical/Electronics Engineering',
      'Computer Engineering',
      'Chemical Engineering',
      'Petroleum Engineering',
      'Mechatronic Engineering'
    ]
  },
  {
    name: 'College of Natural & Applied Sciences',
    departments: [
      'Computer Science & Information Technology',
      'Chemistry',
      'Microbiology',
      'Physics'
    ]
  },
  {
    name: 'College of Pharmacy',
    departments: [
      'Pharmacology & Toxicology',
      'Pharmaceutical Chemistry',
      'Clinical Pharmacy & Pharmacy Practice',
      'Pharmaceutics & Pharmaceutical Technology',
      'Pharmaceutical Microbiology',
      'Pharmacognosy'
    ]
  },
  {
    name: 'College of Health Sciences',
    departments: [
      'Anatomy',
      'Physiology',
      'Medical Laboratory Science',
      'Medicine & Surgery',
      'Nursing Science'
    ]
  },
  {
    name: 'Others',
    departments: [
      'Biochemistry',
      'Software Engineering',
      'Cyber Security',
      'Public Relations & Advertising',
      'Agriculture / Food Science',
      'Zoology',
      'Linguistics / French'
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/iuo-fyp-hub');
    console.log('✓ MongoDB Connected');

    // Check if data already exists
    const existingFaculties = await Faculty.countDocuments();
    if (existingFaculties > 0) {
      console.log('✓ Database already seeded with faculties and departments');
      await mongoose.connection.close();
      return;
    }

    // Insert faculties and departments
    for (const faculty of FACULTIES_AND_DEPARTMENTS) {
      const createdFaculty = await Faculty.create({
        name: faculty.name,
        description: `${faculty.name} - Igbinedion University`
      });

      for (const departmentName of faculty.departments) {
        await Department.create({
          name: departmentName,
          faculty: createdFaculty._id
        });
      }

      console.log(`✓ Created: ${faculty.name} with ${faculty.departments.length} departments`);
    }

    console.log('✓ Database seeding completed successfully');
  } catch (error) {
    console.error('✗ Seeding error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
