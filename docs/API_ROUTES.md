# IUO FYP HUB - Complete API Routes

## Base URL
- **Development:** `http://localhost:5000/api`
- **Production:** `https://your-api-domain.com/api`

## Authentication Routes: `/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register new student account |
| POST | `/login` | No | Login with email & password |
| GET | `/me` | Yes | Get current user profile |
| PUT | `/profile` | Yes | Update user profile |

### Examples

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@iuo.edu.ng",
    "password": "Password123",
    "matrixNumber": "IUO/20/12345",
    "faculty": "faculty_id",
    "department": "dept_id"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@iuo.edu.ng",
    "password": "Password123"
  }'

# Get Current User
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Project Routes: `/projects`

All routes require student authentication.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/upload` | Yes | Upload new project with file |
| GET | `/my-projects` | Yes | Get all student projects |
| GET | `/:id` | Yes | Get project details |
| PUT | `/:id` | Yes | Update project (pending/rejected only) |
| DELETE | `/:id` | Yes | Delete project |

### Examples

```bash
# Upload Project
curl -X POST http://localhost:5000/api/projects/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@project.pdf" \
  -F "title=My FYP" \
  -F "abstract=Abstract here..." \
  -F "supervisor=Dr. Smith" \
  -F "year=2026" \
  -F "faculty=faculty_id" \
  -F "department=dept_id"

# Get My Projects
curl -X GET http://localhost:5000/api/projects/my-projects \
  -H "Authorization: Bearer YOUR_TOKEN"

# Update Project
curl -X PUT http://localhost:5000/api/projects/project_id \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "abstract": "Updated abstract..."
  }'
```

---

## Admin Routes: `/admin`

All routes require admin authentication. Include `Authorization: Bearer ADMIN_TOKEN` header.

### Projects Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects?status=pending&faculty=id&year=2026` | Get all projects with filters |
| PUT | `/projects/:id/approve` | Approve a project |
| PUT | `/projects/:id/reject` | Reject project with feedback |

**Query Parameters for GET /projects:**
- `status`: pending, approved, rejected
- `faculty`: Faculty ID
- `department`: Department ID
- `year`: Project year (e.g., 2026)

### Users Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users |
| DELETE | `/users/:id` | Delete specific user |

### Faculties Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faculties` | List all faculties |
| POST | `/faculties` | Create new faculty |
| PUT | `/faculties/:id` | Update faculty |
| DELETE | `/faculties/:id` | Delete faculty |

### Departments Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/departments` | List all departments |
| POST | `/departments` | Create new department |
| PUT | `/departments/:id` | Update department |
| DELETE | `/departments/:id` | Delete department |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard/stats` | Get dashboard statistics |

**Returns:**
```json
{
  "totalProjects": 45,
  "pendingProjects": 12,
  "approvedProjects": 30,
  "rejectedProjects": 3,
  "totalUsers": 356,
  "totalStudents": 350
}
```

### Examples

```bash
# Get All Pending Projects
curl -X GET "http://localhost:5000/api/admin/projects?status=pending" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Approve Project
curl -X PUT http://localhost:5000/api/admin/projects/project_id/approve \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Reject Project
curl -X PUT http://localhost:5000/api/admin/projects/project_id/reject \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "feedback": "Please improve documentation and add code comments."
  }'

# Create Faculty
curl -X POST http://localhost:5000/api/admin/faculties \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "College of Engineering",
    "description": "Engineering faculty..."
  }'

# Get Dashboard Stats
curl -X GET http://localhost:5000/api/admin/dashboard/stats \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## Public Routes: `/public`

No authentication required.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects` | Search approved projects |
| GET | `/projects/:id` | Get approved project details |
| GET | `/faculties-departments` | Get all faculties & departments |

### Query Parameters for GET /projects

- `search`: Search keyword (title, abstract)
- `faculty`: Filter by faculty ID
- `department`: Filter by department ID
- `year`: Filter by year (e.g., 2026)
- `page`: Page number (default 1)
- `limit`: Items per page (default 12)

### Examples

```bash
# Search Approved Projects
curl -X GET "http://localhost:5000/api/public/projects?search=machine+learning&year=2026&page=1"

# Filter by Faculty & Department
curl -X GET "http://localhost:5000/api/public/projects?faculty=faculty_id&department=dept_id"

# Get Project Details (with download count increment)
curl -X GET http://localhost:5000/api/public/projects/project_id

# Get All Faculties and Departments
curl -X GET http://localhost:5000/api/public/faculties-departments
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (no token or invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Server Error |

---

## Authentication

### Getting Started

1. **Register:**
   ```bash
   POST /api/auth/register
   Returns: { success, token, user }
   ```

2. **Store Token:**
   Save the returned JWT token in localStorage or sessionStorage

3. **Use Token:**
   Include in header for all authenticated requests:
   ```
   Authorization: Bearer <token>
   ```

4. **Token Expiration:**
   Default: 7 days
   Expired tokens will return 401 Unauthorized

---

## File Upload

### Accepted File Types
- PDF (.pdf)
- Microsoft Word (.docx, .doc)
- ZIP archive (.zip)

### Size Limit
- Maximum: 50MB per file

### Upload Example
```bash
curl -X POST http://localhost:5000/api/projects/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@myproject.pdf" \
  -F "title=My Project Title" \
  -F "abstract=Project abstract..." \
  -F "supervisor=Dr. Name" \
  -F "faculty=faculty_id" \
  -F "department=dept_id"
```

---

## Testing in Postman/Insomnia

### Environment Variables
```
{{BASE_URL}} = http://localhost:5000/api
{{TOKEN}} = (set after login)
{{ADMIN_TOKEN}} = (set after admin login)
```

### Sample Collections

**1. Register & Get Token**
```
POST {{BASE_URL}}/auth/register
Body: { all registration fields }
Tests: Set {{TOKEN}} from response.token
```

**2. Upload Project**
```
POST {{BASE_URL}}/projects/upload
Headers: Authorization: Bearer {{TOKEN}}
Body: form-data with file and fields
```

**3. Admin Review**
```
GET {{BASE_URL}}/admin/projects?status=pending
Headers: Authorization: Bearer {{ADMIN_TOKEN}}
```

---

## Rate Limiting

For production, implement rate limiting:
- 100 requests per 15 minutes per IP
- 10 file uploads per hour per user

---

## CORS Headers

Development: `http://localhost:3000`
Production: Configure in `FRONTEND_URL` environment variable

---

**Last Updated:** March 2026
**Version:** 1.0.0
