import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { adminService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function AdminDepartments() {
  const { token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [departments, setDepartments] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', faculty: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [depRes, facRes] = await Promise.all([
        adminService.getDepartments(token),
        adminService.getFaculties(token)
      ]);
      
      if (depRes.success) setDepartments(depRes.departments);
      if (facRes.success) setFaculties(facRes.faculties);
    } catch (error) {
      showNotification('Error loading data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        const res = await adminService.updateDepartment(token, editingId, formData);
        if (res.success) {
          setDepartments(departments.map(d => d._id === editingId ? res.department : d));
          showNotification('Department updated successfully', 'success');
        }
      } else {
        const res = await adminService.createDepartment(token, formData);
        if (res.success) {
          setDepartments([...departments, res.department]);
          showNotification('Department created successfully', 'success');
        }
      }
      setFormData({ name: '', faculty: '' });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      showNotification('Error saving department', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const res = await adminService.deleteDepartment(token, id);
      if (res.success) {
        setDepartments(departments.filter(d => d._id !== id));
        showNotification('Department deleted successfully', 'success');
      }
    } catch (error) {
      showNotification('Error deleting department', 'error');
    }
  };

  const startEdit = (dept) => {
    setFormData({ name: dept.name, faculty: dept.faculty._id });
    setEditingId(dept._id);
    setShowForm(true);
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-primary-900 mb-2">Manage Departments</h1>
            <p className="text-gray-600">Total Departments: {departments.length}</p>
          </div>
          <button
            onClick={() => {
              setShowForm(true);
              setFormData({ name: '', faculty: '' });
              setEditingId(null);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors"
          >
            <FiPlus size={20} />
            <span>Add Department</span>
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary-900">
                  {editingId ? 'Edit Department' : 'Add Department'}
                </h3>
                <button onClick={() => setShowForm(false)}>
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Faculty</label>
                  <select
                    name="faculty"
                    value={formData.faculty}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Faculty</option>
                    {faculties.map(f => (
                      <option key={f._id} value={f._id}>{f.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 font-semibold"
                  >
                    {editingId ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Department List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Department</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Faculty</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept) => (
                  <tr key={dept._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">{dept.name}</td>
                    <td className="px-6 py-4">{dept.faculty.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(dept)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <FiEdit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(dept._id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
