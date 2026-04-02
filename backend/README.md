# IUO FYP HUB Backend

Backend API server for the Igbinedion University Final Year Project Repository System.

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create .env file:**
Copy `.env.example` to `.env` and update values:
```bash
cp .env.example .env
```

3. **Start MongoDB:**
Make sure MongoDB is running on your machine.

4. **Seed the database (one-time):**
```bash
node seed.js
```

5. **Start the server:**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will run on `http://localhost:5000`

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update profile

### Student Projects
- `POST /api/projects/upload` - Upload new project
- `GET /api/projects/my-projects` - Get student's projects
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Admin Routes
- `GET /api/admin/projects` - All projects
- `PUT /api/admin/projects/:id/approve` - Approve project
- `PUT /api/admin/projects/:id/reject` - Reject project
- `GET/POST /api/admin/faculties` - Manage faculties
- `GET/POST /api/admin/departments` - Manage departments
- `GET /api/admin/users` - Manage users
- `GET /api/admin/dashboard/stats` - Dashboard statistics

### Public Routes (No Login Required)
- `GET /api/public/projects` - Search approved projects
- `GET /api/public/projects/:id` - Get approved project details
- `GET /api/public/faculties-departments` - Get filters

## Security Features
- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- File upload validation (PDF, DOCX, ZIP only)
- CORS protection
- Input validation

## Default Admin Credentials
- Email: admin@iuofyphub.edu.ng
- Password: Admin@2026
(Change immediately in production)
