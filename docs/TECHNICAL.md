# IUO FYP HUB - Complete Documentation

## 📋 Table of Contents

1. [System Architecture](#system-architecture)
2. [Database Schema](#database-schema)
3. [API Reference](#api-reference-complete)
4. [Security Implementation](#security-implementation)
5. [File Uploads](#file-uploads)
6. [Authentication Flow](#authentication-flow)
7. [Deployment Guide](#deployment-guide)

## System Architecture

### Technology Stack

```
Frontend:
├── React 18
├── React Router v6 (routing)
├── Zustand (state management)
├── Tailwind CSS (styling)
├── Vite (bundler)
└── Fetch API (HTTP)

Backend:
├── Node.js / Express
├── MongoDB / Mongoose
├── bcryptjs (password hashing)
├── jsonwebtoken (JWT)
├── Multer (file upload)
├── Express-validator (input validation)
└── CORS (cross-origin handling)
```

###Component Interaction

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │ (HTTP/HTTPS)
       ▼
┌─────────────────────┐          ┌─────────────┐
│   React Frontend    │◄────────►│   Express   │
│   (Port 3000)       │  REST    │   Backend   │
│                     │   API    │ (Port 5000) │
└─────────────────────┘          └──────┬──────┘
                                         │
                                         ▼
                                  ┌──────────────┐
                                  │  MongoDB     │
                                  │  Database    │
                                  └──────────────┘
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  role: "student" | "admin",
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  matrixNumber: String (unique, sparse),
  faculty: ObjectId (ref Faculty),
  department: ObjectId (ref Department),
  createdAt: Date,
  updatedAt: Date
}
```

### Projects Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId (ref User),
  title: String,
  abstract: String,
  supervisor: String,
  year: Number,
  faculty: ObjectId (ref Faculty),
  department: ObjectId (ref Department),
  status: "pending" | "approved" | "rejected",
  feedback: String,
  fileOriginalName: String,
  fileUrl: String,
  fileSize: Number,
  fileType: String,
  downloadCount: Number,
  submittedAt: Date,
  reviewedAt: Date,
  reviewedBy: ObjectId (ref User),
  createdAt: Date,
  updatedAt: Date
}
```

### Faculties Collection
```javascript
{
  _id: ObjectId,
  name: String (unique),
  description: String,
  createdAt: Date
}
```

### Departments Collection
```javascript
{
  _id: ObjectId,
  name: String,
  faculty: ObjectId (ref Faculty),
  createdAt: Date
}
```

### Indexes

```javascript
// Users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ matrixNumber: 1 }, { sparse: true, unique: true })

// Projects
db.projects.createIndex({ student: 1 })
db.projects.createIndex({ status: 1 })
db.projects.createIndex({ faculty: 1, department: 1 })
db.projects.createIndex({ year: 1 })
db.projects.createIndex({ title: 'text', abstract: 'text' })

// Departments
db.departments.createIndex({ name: 1, faculty: 1 }, { unique: true })
```

## API Reference (Complete)

### Authentication Endpoints

#### Register Student
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@iuo.edu.ng",
  "matrixNumber": "IUO/20/12345",
  "password": "SecurePass123",
  "faculty": "faculty_id",
  "department": "dept_id"
}

Response: 201 Created
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGc...",
  "user": { User object }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@iuo.edu.ng",
  "password": "SecurePass123"
}

Response: 200 OK
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": { User object }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "user": { User object with relations }
}
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "matrixNumber": "IUO/20/12346"
}

Response: 200 OK
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { Updated user object }
}
```

### Project Endpoints

#### Upload Project
```http
POST /api/projects/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
- file: File (PDF, DOCX, ZIP max 50MB)
- title: String
- abstract: String
- supervisor: String
- year: Number (optional, default 2026)
- faculty: ObjectId
- department: ObjectId

Response: 201 Created
{
  "success": true,
  "message": "Project uploaded successfully",
  "project": { Project object }
}
```

#### Get Student Projects
```http
GET /api/projects/my-projects
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "projects": [ { Project objects } ]
}
```

#### Get Project Details
```http
GET /api/projects/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "project": { Project object with relations }
}
```

#### Update Project
```http
PUT /api/projects/{id}
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
- file: File (optional)
- title: String (optional)
- abstract: String (optional)
- supervisor: String (optional)
- year: Number (optional)

Response: 200 OK
{
  "success": true,
  "message": "Project updated successfully",
  "project": { Updated project object }
}
```

#### Delete Project
```http
DELETE /api/projects/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "message": "Project deleted successfully"
}
```

### Admin Endpoints

#### Get All Projects (with filters)
```http
GET /api/admin/projects?status=pending&faculty={id}&department={id}&year=2026
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "projects": [ { Project objects } ]
}
```

#### Approve Project
```http
PUT /api/admin/projects/{id}/approve
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "message": "Project approved successfully",
  "project": { Approved project object }
}
```

#### Reject Project
```http
PUT /api/admin/projects/{id}/reject
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "feedback": "Please improve documentation..."
}

Response: 200 OK
{
  "success": true,
  "message": "Project rejected",
  "project": { Rejected project object }
}
```

#### Get All Users
```http
GET /api/admin/users
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "users": [ { User objects } ]
}
```

#### Delete User
```http
DELETE /api/admin/users/{id}
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "message": "User deleted successfully"
}
```

#### Faculty Management
```http
GET /api/admin/faculties
POST /api/admin/faculties
PUT /api/admin/faculties/{id}
DELETE /api/admin/faculties/{id}
Authorization: Bearer {admin_token}
```

#### Department Management
```http
GET /api/admin/departments
POST /api/admin/departments
PUT /api/admin/departments/{id}
DELETE /api/admin/departments/{id}
Authorization: Bearer {admin_token}
```

#### Dashboard Stats
```http
GET /api/admin/dashboard/stats
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "stats": {
    "totalProjects": 45,
    "pendingProjects": 12,
    "approvedProjects": 30,
    "rejectedProjects": 3,
    "totalUsers": 356,
    "totalStudents": 350
  }
}
```

### Public Endpoints (No Authentication)

#### Search Projects
```http
GET /api/public/projects?search=keyword&faculty={id}&department={id}&year=2026&page=1&limit=12

Response: 200 OK
{
  "success": true,
  "projects": [ { Approved project objects } ],
  "pagination": {
    "current": 1,
    "total": 5,
    "count": 50
  }
}
```

#### Get Project Details
```http
GET /api/public/projects/{id}

Response: 200 OK
{
  "success": true,
  "project": { Approved project object }
}
```

#### Get Faculties & Departments
```http
GET /api/public/faculties-departments

Response: 200 OK
{
  "success": true,
  "faculties": [ { Faculty objects } ],
  "departments": [ { Department objects } ]
}
```

## Security Implementation

### Password Hashing

```javascript
// Before storing in database
const bcrypt = require('bcryptjs');
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(plainPassword, salt);

// When authenticating
const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
```

### JWT Token Flow

```javascript
// Token generation
const token = jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Token verification
const decoded = jwt.verify(token, process.env.JWT_SECRET);
// decoded = { id, email, role, iat, exp }
```

### CORS Protection

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Input Validation

```javascript
// Express-validator example
body('email').isEmail().normalizeEmail(),
body('password').isLength({ min: 6 }),
body('title').trim().notEmpty().isLength({ max: 200 })
```

### File Upload Security

- Type validation: Only PDF, DOCX, ZIP allowed
- Size validation: Maximum 50MB
- Filename sanitization: Random filename generation
- Path traversal prevention: Files stored in dedicated directory

## File Uploads

### Storage Strategy

```
backend/
└── uploads/
    ├── 1699123456789-project.pdf
    ├── 1699124567890-thesis.docx
    └── 1699125678901-code.zip
```

### File Handling

```javascript
// Files served statically
app.use('/uploads', express.static('uploads'));

// Download URL
/uploads/1699123456789-project.pdf

// Deletion on project update
fs.unlinkSync(oldFilePath);
```

### Disk Management

- Maximum file size: 50MB
- Automatic cleanup: When projects are deleted
- Directory permissions: 755 (read/execute for others)

## Authentication Flow

### Student Registration & Login

```
┌──────────┐
│ Student  │
└────┬─────┘
     │ Submit registration
     ▼
┌────────────────────┐     ┌──────────────┐
│ Validate input     │────►│ Check if     │
│ Check constraints  │     │ user exists  │
└────────────────────┘     └──────────────┘
     │                           │
     ├───────────────────────────┘
     │
     ▼
┌────────────────┐
│ Hash password  │
│ with bcrypt    │
└────┬───────────┘
     │
     ▼
┌──────────────────┐
│ Save user to DB  │
└────┬─────────────┘
     │
     ▼
┌──────────────────────┐
│ Generate JWT token   │
│ Expires in 7 days    │
└────┬─────────────────┘
     │
     ▼
┌──────────────────┐
│ Return token &   │
│ user data        │
└──────────────────┘
     │
     ▼
┌──────────┐
│ Frontend │
│ Stores   │
│ token    │
└──────────┘
```

### Protected Route Access

```
User Action
    │
    ▼
┌──────────────────────────┐
│ Attach token in header   │
│ Authorization: Bearer... │
└────┬─────────────────────┘
     │
     ▼
┌──────────────────┐
│ Backend receives │
│ request          │
└────┬─────────────┘
     │
     ▼
┌──────────────────────┐
│ Extract token from   │
│ Authorization header │
└────┬─────────────────┘
     │
     ▼
┌──────────────────────┐     ┌────────────┐
│ Verify JWT signature │────►│ Valid?     │
│ Check expiration     │     │ Yes / No   │
└────┬─────────────────┘     └────────────┘
     │                            │
     │ Valid                       │ Invalid
     │                            │
     ▼                            ▼
┌──────────────────┐     ┌─────────────────┐
│ Decode token     │     │ Return 401      │
│ Get user data    │     │ Unauthorized    │
└────┬─────────────┘     └─────────────────┘
     │
     ▼
┌──────────────────────┐
│ Check user role      │
│ Admin / Student      │
└────┬─────────────────┘
     │
     ▼
┌──────────────────┐     ┌────────────┐
│ Allowed?         │────►│ Yes / No   │
└────┬─────────────┘     └────────────┘
     │
     │ Yes                │ No
     │                    │
     ▼                    ▼
┌──────────────────┐     ┌─────────────────┐
│ Process request  │     │ Return 403      │
│ Execute action   │     │ Forbidden       │
└──────────────────┘     └─────────────────┘
```

## Deployment Guide

### Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] Database backup created
- [ ] SSL/TLS certificate obtained
- [ ] API documentation reviewed
- [ ] Security audit completed
- [ ] Performance optimizations applied
- [ ] Error logging configured

### Backend Deployment (Heroku)

```bash
# 1. Create Heroku app
heroku create iuo-fyp-hub-api

# 2. Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret
heroku config:set MONGODB_URI=your_atlas_uri

# 3. Deploy
git push heroku main

# 4. View logs
heroku logs --tail
```

### Frontend Deployment (Vercel)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
# - Go to vercel.com
# - Import GitHub repo
# - Set VITE_API_URL environment variable
# - Deploy

# 3. Automatic deployments on git push enabled
```

### Production Checklist

- [ ] Enable HTTPS everywhere
- [ ] Set secure CORS headers
- [ ] Configure rate limiting
- [ ] Enable request throttling
- [ ] Set up monitoring & alerts
- [ ] Enable database backups
- [ ] Configure error tracking (Sentry)
- [ ] Set up CDN for static files

---

For more information, visit the main documentation or contact the development team.
