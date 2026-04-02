import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiBook } from 'react-icons/fi';
import { authService, publicService } from '../services/api';
import { useAuthStore, useNotificationStore } from '../store';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    matrixNumber: '',
    faculty: '',
    department: ''
  });
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser, setToken } = useAuthStore();
  const { showNotification } = useNotificationStore();

  useEffect(() => {
    loadFacultyDepartments();
  }, []);

  const loadFacultyDepartments = async () => {
    try {
      const res = await publicService.getPublicFacultyDepartments();
      if (res.success) {
        setFaculties(res.faculties);
        setDepartments(res.departments);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.faculty || !formData.department) {
      showNotification('Please select Faculty and Department', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await authService.register(formData);

      if (res.success) {
        setToken(res.token);
        setUser(res.user);
        showNotification('Registration successful!', 'success');
        navigate('/dashboard');
      } else {
        showNotification(res.message || 'Registration failed', 'error');
      }
    } catch (error) {
      showNotification('An error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  const selectedFacultyId = formData.faculty;
  const filteredDepartments = selectedFacultyId
    ? departments.filter(d => d.faculty._id === selectedFacultyId)
    : [];

  return (
    <div className="watermark-bg min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="card">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-900 to-primary-800 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">IU</span>
            </div>
            <h2 className="text-3xl font-bold text-primary-900">Join IUO FYP Hub</h2>
            <p className="text-gray-600 mt-2">Register your account to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First"
                    required
                    className="pl-10 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last"
                  required
                  className="text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@igbinedion.edu.ng"
                  required
                  className="pl-10 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Matrix Number</label>
              <div className="relative">
                <FiBook className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  name="matrixNumber"
                  value={formData.matrixNumber}
                  onChange={handleChange}
                  placeholder="e.g., IUO/20/12345"
                  required
                  className="pl-10 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Faculty</label>
                <select
                  name="faculty"
                  value={formData.faculty}
                  onChange={handleChange}
                  required
                  className="text-sm"
                >
                  <option value="">Select Faculty</option>
                  {faculties.map(f => (
                    <option key={f._id} value={f._id}>{f.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  disabled={!formData.faculty}
                  className="text-sm"
                >
                  <option value="">Select Department</option>
                  {filteredDepartments.map(d => (
                    <option key={d._id} value={d._id}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  minLength={6}
                  required
                  className="pl-10 text-sm"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary-900 to-primary-800 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 mt-6"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-900 font-semibold hover:text-secondary transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
