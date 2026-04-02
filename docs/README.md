# IUO FYP HUB Documentation

## Project Overview

IUO FYP HUB is a modern, full-stack web application for managing Final Year Projects at Igbinedion University. The system provides a secure, user-friendly platform for students to upload and manage their projects, while giving administrators complete oversight and control.

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (running locally or connection string)

### Installation & Running

#### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
node seed.js
npm run dev
```

Backend runs on `http://localhost:5000`

#### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

### Default Admin Credentials
- **Email:** admin@iuofyphub.edu.ng
- **Password:** Admin@2026

## Architecture

### Backend (Node.js + Express)
- **Database:** MongoDB
- **Authentication:** JWT tokens
- **File Upload:** Local storage (50MB max)
- **API:** RESTful endpoints

### Frontend (React + Vite)
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP Client:** Fetch API

## Project Structure

```
IUO FYP HUB/
├── backend/
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth, upload, etc.
│   ├── utils/             # JWT, validation
│   ├── uploads/           # Uploaded files
│   ├── server.js          # Entry point
│   └── seed.js            # Database seeding
│
├── frontend/
│   ├── src/
│   │   ├── pages/         # Route pages
│   │   ├── components/    # React components
│   │   ├── services/      # API client
│   │   ├── store/         # Zustand store
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   ├── public/            # Static files
│   └── vite.config.js     # Build config
│
└── docs/                  # Documentation
```

## Key Features

### Student Features
- ✓ User registration and authentication
- ✓ Select faculty and department
- ✓ Upload projects (PDF, DOCX, ZIP)
- ✓ View submission status
- ✓ Edit and resubmit rejected projects
- ✓ Download approved projects

### Admin Features
- ✓ Secure admin dashboard
- ✓ Review all submissions
- ✓ Approve/reject with feedback
- ✓ Manage users, faculties, departments
- ✓ Dashboard statistics
- ✓ Control project visibility

### Public Access
- ✓ Search approved projects
- ✓ Filter by faculty, department, year
- ✓ Download approved files
- ✓ No login required

## API Endpoints

### Authentication
- `POST /api/auth/register` - Student registration
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user
- `PUT /api/auth/profile` - Update profile

### Projects
- `POST /api/projects/upload` - Upload project
- `GET /api/projects/my-projects` - Student's projects
- `GET /api/projects/:id` - Project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Admin
- `GET /api/admin/projects` - All projects
- `PUT /api/admin/projects/:id/approve` - Approve
- `PUT /api/admin/projects/:id/reject` - Reject
- `GET/POST /api/admin/faculties` - Manage faculties
- `GET/POST /api/admin/departments` - Manage departments
- `GET /api/admin/users` - List users
- `GET /api/admin/dashboard/stats` - Statistics

### Public
- `GET /api/public/projects` - Search projects
- `GET /api/public/projects/:id` - Project details
- `GET /api/public/faculties-departments` - Filters

## Database Schema

### User
- ID, role, email, password (hashed)
- firstName, lastName, matrixNumber
- faculty, department references
- timestamps

### Project
- ID, student, title, abstract
- supervisor, year, faculty, department
- status (pending/approved/rejected)
- feedback, file info, timestamps

### Faculty
- ID, name, description, timestamps

### Department
- ID, name, faculty reference, timestamps

## Security Features

- **Password Hashing:** bcryptjs with salt rounds
- **JWT Authentication:** Secure token-based auth
- **File Validation:** Type and size restrictions
- **CORS Protection:** Cross-origin request control
- **Input Validation:** Express-validator
- **Role-Based Access:** Admin vs Student protection
- **SQL Injection Prevention:** MongoDB with Mongoose
- **XSS Protection:** DOMPurify for client-side

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/iuo-fyp-hub
JWT_SECRET=your_32_char_secret_key_minimum
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@iuofyphub.edu.ng
ADMIN_PASSWORD=Admin@2026
MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Vercel (Frontend)
1. Push frontend to GitHub
2. Connect repo to Vercel
3. Set `VITE_API_URL` environment variable
4. Deploy

### Heroku/Railway (Backend)
1. Push backend to GitHub
2. Connect to Heroku/Railway
3. Set environment variables
4. Enable MongoDB Atlas URI
5. Deploy

## Testing

### Test Admin Login
- Email: admin@iuofyphub.edu.ng
- Password: Admin@2026

### Test Student Registration
- Create account on `/register`
- Select faculty and department
- Upload project on `/upload`

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check `MONGODB_URI` in .env

**CORS Error:**
- Verify `FRONTEND_URL` in backend .env
- Check front-end `VITE_API_URL`

**File Upload Failed:**
- Check file size (max 50MB)
- Verify file type (PDF, DOCX, ZIP only)
- Ensure `/uploads` directory exists

**Port Already in Use:**
- Kill process: `npm run stop`
- Change port in .env

## Performance Tips

- Enable MongoDB indexes on frequently queried fields
- Use CDN for file downloads
- Implement caching for published projects
- Monitor database query performance

## Future Enhancements

- [ ] Email notifications for students
- [ ] Advanced search with Elasticsearch
- [ ] Plagiarism detection integration
- [ ] Real-time collaboration features
- [ ] Analytics dashboard
- [ ] Two-factor authentication
- [ ] Dark mode theme
- [ ] Internationalization (i18n)

## Support & Contributing

For issues, please create a GitHub issue or contact the development team.

## License

This project is proprietary and licensed for Igbinedion University use only.

---

**Last Updated:** March 2026
**Version:** 1.0.0
