import React, { useState, useEffect } from 'react';
import { FiTrash2, FiPlus, FiEdit2, FiKey } from 'react-icons/fi';
import { adminManagementService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function AdminManagement() {
  const { token, user } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    password: ''
  });

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      setLoading(true);
      const res = await adminManagementService.getAllAdmins(token);
      if (res.success) {
        setAdmins(res.admins);
      }
    } catch (error) {
      showNotification('Error loading admins', 'error');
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

    if (!formData.email || !formData.firstName || !formData.lastName) {
      showNotification('All fields are required', 'error');
      return;
    }

    if (!editingId && !formData.password) {
      showNotification('Password is required for new admin', 'error');
      return;
    }

    try {
      let res;
      if (editingId) {
        res = await adminManagementService.updateAdmin(token, editingId, {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName
        });
      } else {
        res = await adminManagementService.createAdmin(token, formData);
      }

      if (res.success) {
        showNotification(
          editingId ? 'Admin updated successfully' : 'Admin created successfully',
          'success'
        );
        setFormData({ email: '', firstName: '', lastName: '', password: '' });
        setEditingId(null);
        setShowForm(false);
        loadAdmins();
      } else {
        showNotification(res.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showNotification('An error occurred', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await adminManagementService.deleteAdmin(token, id);
      if (res.success) {
        showNotification('Admin deleted successfully', 'success');
        loadAdmins();
      } else {
        showNotification(res.message || 'Delete failed', 'error');
      }
    } catch (error) {
      showNotification('Error deleting admin', 'error');
    }
  };

  const handleEdit = (admin) => {
    setFormData({
      email: admin.email,
      firstName: admin.firstName,
      lastName: admin.lastName,
      password: ''
    });
    setEditingId(admin._id);
    setShowForm(true);
  };

  const handleCancel = () => {
    setFormData({ email: '', firstName: '', lastName: '', password: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-primary-900 mb-2">Admin Management</h1>
            <p className="text-gray-600">Manage administrator accounts</p>
          </div>
          <button
            onClick={() => {
              setFormData({ email: '', firstName: '', lastName: '', password: '' });
              setEditingId(null);
              setShowForm(true);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors"
          >
            <FiPlus size={18} />
            <span>Add Admin</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {showForm && (
              <div className="card mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-6">
                  {editingId ? 'Edit Admin' : 'Create New Admin'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="admin@example.edu.ng"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>

                    {!editingId && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Password * <span className="text-gray-500 text-xs">(minimum 6 characters)</span>
                        </label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="••••••••"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors font-semibold"
                    >
                      {editingId ? 'Update Admin' : 'Create Admin'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="card">
              {admins.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Name</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Email</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                        <th className="text-right py-4 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admins.map(admin => (
                        <tr key={admin._id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <p className="font-medium text-gray-900">
                              {admin.firstName} {admin.lastName}
                            </p>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{admin.email}</td>
                          <td className="py-4 px-4">
                            {user._id === admin._id && (
                              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                                You
                              </span>
                            )}
                            {admins.length === 1 && (
                              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
                                Last Admin
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => handleEdit(admin)}
                              className="inline-flex items-center space-x-1 px-3 py-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                              title="Edit admin"
                            >
                              <FiEdit2 size={16} />
                            </button>
                            {user._id !== admin._id && admins.length > 1 && (
                              <button
                                onClick={() => handleDelete(admin._id)}
                                className="inline-flex items-center space-x-1 px-3 py-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                                title="Delete admin"
                              >
                                <FiTrash2 size={16} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500 text-lg">No admins found</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
