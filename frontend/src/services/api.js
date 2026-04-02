const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Auth Service
export const authService = {
  register: (data) => 
    fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  login: (email, password) =>
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).then(r => r.json()),

  getCurrentUser: (token) =>
    fetch(`${API_BASE_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  updateProfile: (token, data) =>
    fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  changePassword: (token, currentPassword, newPassword, confirmPassword) =>
    fetch(`${API_BASE_URL}/auth/change-password`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
    }).then(r => r.json()),

  forgotPassword: (email) =>
    fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    }).then(r => r.json()),

  resetPassword: (token, email, newPassword, confirmPassword) =>
    fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, email, newPassword, confirmPassword })
    }).then(r => r.json())
};

// Projects Service
export const projectService = {
  uploadProject: (token, formData) =>
    fetch(`${API_BASE_URL}/projects/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    }).then(r => r.json()),

  getStudentProjects: (token) =>
    fetch(`${API_BASE_URL}/projects/my-projects`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  getProject: (token, id) =>
    fetch(`${API_BASE_URL}/projects/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  updateProject: (token, id, formData) =>
    fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    }).then(r => r.json()),

  deleteProject: (token, id) =>
    fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json())
};

// Admin Service
export const adminService = {
  getAllProjects: (token, filters = {}) => {
    const params = new URLSearchParams(filters);
    return fetch(`${API_BASE_URL}/admin/projects?${params}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  approveProject: (token, id) =>
    fetch(`${API_BASE_URL}/admin/projects/${id}/approve`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  rejectProject: (token, id, feedback) =>
    fetch(`${API_BASE_URL}/admin/projects/${id}/reject`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ feedback })
    }).then(r => r.json()),

  getUsers: (token) =>
    fetch(`${API_BASE_URL}/admin/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  deleteUser: (token, id) =>
    fetch(`${API_BASE_URL}/admin/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  getFaculties: (token) =>
    fetch(`${API_BASE_URL}/admin/faculties`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  createFaculty: (token, data) =>
    fetch(`${API_BASE_URL}/admin/faculties`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  updateFaculty: (token, id, data) =>
    fetch(`${API_BASE_URL}/admin/faculties/${id}`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  deleteFaculty: (token, id) =>
    fetch(`${API_BASE_URL}/admin/faculties/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  getDepartments: (token) =>
    fetch(`${API_BASE_URL}/admin/departments`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  createDepartment: (token, data) =>
    fetch(`${API_BASE_URL}/admin/departments`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  updateDepartment: (token, id, data) =>
    fetch(`${API_BASE_URL}/admin/departments/${id}`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  deleteDepartment: (token, id) =>
    fetch(`${API_BASE_URL}/admin/departments/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  getDashboardStats: (token) =>
    fetch(`${API_BASE_URL}/admin/dashboard/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json())
};

// Admin Management Service
export const adminManagementService = {
  getAllAdmins: (token) =>
    fetch(`${API_BASE_URL}/admin/management`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  createAdmin: (token, data) =>
    fetch(`${API_BASE_URL}/admin/management`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  updateAdmin: (token, id, data) =>
    fetch(`${API_BASE_URL}/admin/management/${id}`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),

  deleteAdmin: (token, id) =>
    fetch(`${API_BASE_URL}/admin/management/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),

  resetAdminPassword: (token, id, newPassword) =>
    fetch(`${API_BASE_URL}/admin/management/${id}/reset-password`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ newPassword })
    }).then(r => r.json())
};

// Public Service
export const publicService = {
  getPublicProjects: (filters = {}) => {
    const params = new URLSearchParams(filters);
    return fetch(`${API_BASE_URL}/public/projects?${params}`)
      .then(r => r.json());
  },

  getPublicProjectDetails: (id) =>
    fetch(`${API_BASE_URL}/public/projects/${id}`)
      .then(r => r.json()),

  getPublicFacultyDepartments: () =>
    fetch(`${API_BASE_URL}/public/faculties-departments`)
      .then(r => r.json())
};
