# IUO FYP HUB - Final Year Project Repository System

A centralized digital platform for Igbinedion University where students from all faculties can upload their final year projects for review, approval, and future academic reference.

## Features

✅ **Student Features:**
- User registration and secure login
- Faculty and department selection
- Project upload (PDF, DOCX, ZIP files)
- Project details (title, abstract, supervisor, year)
- Track approval status of submissions

✅ **Administrator Features:**
- Review project submissions
- Approve or reject projects with feedback
- Manage faculties and departments
- Control project visibility

✅ **Public Features:**
- Search and browse approved projects by faculty/department
- Download approved projects
- View project metadata

## Faculties & Departments

- **Engineering**: Computer, Electrical, Mechanical, Civil, Petroleum, Chemical, Mechatronic
- **Computing**
- **Sciences**
- **Management and Social Sciences**
- **Arts**
- **Law**
- **Health Sciences**

## Technology Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: SQLite (development)
- **Authentication**: NextAuth.js with JWT
- **Password Security**: bcrypt
- **File Upload**: Formidable

## Getting Started

### Prerequisites

- Node.js 22+ 
- npm or yarn

### Installation

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Seed the database with initial faculties:
   ```bash
   node prisma/seed-sql.js
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
├── api/                    # API routes
│   ├── auth/              # Authentication endpoints
│   ├── faculties/         # Faculty management
│   ├── departments/       # Department management
│   ├── projects/          # Project submission & approval
│   ├── upload/            # File upload handler
│   └── seed/              # Initial seed endpoint
├── lib/                   # Utilities
│   ├── db.ts             # SQLite database connection
│   ├── auth.ts           # Auth utilities
│   └── prismadb.ts       # Prisma client (backup)
├── auth/                 # Authentication pages
│   ├── signin/page.tsx
│   └── signup/page.tsx
├── student/              # Student dashboard
│   └── page.tsx
├── admin/                # Admin dashboard
│   └── page.tsx
├── layout.tsx            # Root layout with navbar
├── page.tsx              # Homepage with project listing
└── globals.css           # Global styles
```

## Database Schema

### User
- id (INTEGER, primary key)
- name (TEXT)
- email (TEXT, unique)
- password (TEXT)
- role (TEXT: STUDENT | ADMIN)
- facultyId (INTEGER, foreign key)
- departmentId (INTEGER, foreign key)
- createdAt (DATETIME)

### Faculty
- id (INTEGER, primary key)
- name (TEXT, unique)

### Department
- id (INTEGER, primary key)
- name (TEXT)
- facultyId (INTEGER, foreign key)

### Project
- id (INTEGER, primary key)
- title (TEXT)
- abstract (TEXT)
- supervisor (TEXT)
- year (TEXT: Y2024 | Y2025 | Y2026)
- fileUrl (TEXT)
- status (TEXT: PENDING | APPROVED | REJECTED)
- feedback (TEXT, nullable)
- studentId (INTEGER, foreign key)
- facultyId (INTEGER, foreign key)
- departmentId (INTEGER, foreign key)
- createdAt (DATETIME)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Faculties & Departments
- `GET /api/faculties` - List all faculties with departments
- `POST /api/faculties` - Create faculty (admin only)
- `GET /api/departments` - List departments by faculty
- `POST /api/departments` - Create department (admin only)

### Projects
- `GET /api/projects` - List projects (filterable by status, faculty, department)
- `POST /api/projects` - Submit new project (students only)
- `PATCH /api/projects` - Update project status/feedback (admin only)

### File Upload
- `POST /api/upload` - Upload project file (returns URL)

## Usage Examples

### Student Registration

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepass123",
    "facultyId": 1,
    "departmentId": 1
  }'
```

### Submit Project

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI-Powered Chatbot System",
    "abstract": "A conversational AI system using NLP...",
    "supervisor": "Dr. Smith",
    "year": "Y2026",
    "fileUrl": "/uploads/project.pdf",
    "facultyId": 1,
    "departmentId": 1
  }'
```

### Approve Project

```bash
curl -X PATCH http://localhost:3000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": 1,
    "status": "APPROVED",
    "feedback": "Excellent work!"
  }'
```

## Environment Variables

Create a `.env` file:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

## Security Features

- **Password Hashing**: bcrypt (rounds: 10)
- **Session Management**: JWT with NextAuth.js
- **Authorization**: Role-based access control (STUDENT/ADMIN)
- **Data Validation**: Zod schemas on API routes
- **File Upload**: Restricted file types (PDF, DOCX, ZIP)

## Production Deployment

### Build for Production

```bash
npm run build
npm start
```

### Database Migration to PostgreSQL

The system currently uses SQLite for development. For production, migrate to PostgreSQL by:

1. Update `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/iuo_fyp_hub"
   ```

2. Regenerate migrations:
   ```bash
   npx prisma migrate deploy
   ```

### File Storage

For production, configure cloud storage (AWS S3, Firebase Storage, etc.) by updating the upload API handler.

## Future Enhancements

- PDF document preview
- Project collaboration features
- Email notifications for approvals
- Project analytics dashboard
- Advanced search with filters
- Version control for projects

## License

This project is owned by Igbinedion University.

## Support

For issues or questions, contact the development team.

---

**Ready to launch!** The system starts from zero - no fake projects. Everything is built from scratch as students register and upload their projects.
