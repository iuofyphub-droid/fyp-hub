const Database = require('better-sqlite3');
const db = new Database('./dev.db');

const faculties = [
  {
    name: 'College of Arts and Social Sciences',
    departments: [
      'Department of Economics & Development Studies',
      'Department of English',
      'Department of Geography & Regional Planning',
      'Department of International Relations & Strategic Studies',
      'Department of Mass Communication',
      'Department of Political Science & Public Administration',
      'Department of Sociology & Anthropology',
      'Department of Theatre Arts'
    ]
  },
  {
    name: 'College of Business and Management Studies',
    departments: [
      'Department of Accounting',
      'Department of Banking and Finance',
      'Department of Business Administration'
    ]
  },
  {
    name: 'College of Engineering',
    departments: [
      'Department of Chemical Engineering',
      'Department of Civil Engineering',
      'Department of Computer Engineering',
      'Department of Electrical & Electronic Engineering',
      'Department of Environmental Engineering',
      'Department of Mechanical Engineering',
      'Department of Mechatronics Engineering',
      'Department of Petroleum Engineering'
    ]
  },
  {
    name: 'College of Health Sciences',
    departments: [
      'Department of Anatomy',
      'Department of Medical Laboratory Sciences',
      'Department of Nursing Science',
      'Department of Pharmacology',
      'Department of Physiology',
      'Department of Clinical Medicine',
      'Department of Medicine & Surgery'
    ]
  },
  {
    name: 'College of Applied Sciences and Computing',
    departments: [
      'Department of Biochemistry',
      'Department of Chemistry',
      'Department of Computer Science & Information Technology',
      'Department of Cyber Security',
      'Department of Industrial Chemistry',
      'Department of Microbiology',
      'Department of Software Engineering'
    ]
  },
  {
    name: 'College of Pharmacy',
    departments: [
      'Department of Pharmacy'
    ]
  },
  {
    name: 'College of Law',
    departments: [
      'Department of Law'
    ]
  }
];

function seed() {
  // Clear existing data
  db.prepare('DELETE FROM "Department"').run();
  db.prepare('DELETE FROM "Faculty"').run();

  const facultyStmt = db.prepare('INSERT INTO "Faculty" (name) VALUES (?)');
  const deptStmt = db.prepare('INSERT INTO "Department" (name, "facultyId") VALUES (?, ?)');

  for (const fac of faculties) {
    const info = facultyStmt.run(fac.name);
    const facultyId = info.lastInsertRowid;
    
    for (const dep of fac.departments) {
      deptStmt.run(dep, facultyId);
    }
  }

  console.log('✅ Database seeded successfully with new faculties and departments');
}

seed();
db.close();
