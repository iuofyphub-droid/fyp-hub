import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { adminService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function AdminFaculties() {
  const { token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadFaculties();
  }, []);

  const loadFaculties = async () => {
    setLoading(true);
    try {
      const res = await adminService.getFaculties(token);
      if (res.success) {
        setFaculties(res.faculties);
      }
    } catch (error) {
      showNotification('Error loading faculties', 'error');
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
        const res = await adminService.updateFaculty(token, editingId, formData);
        if (res.success) {
          setFaculties(faculties.map(f => f._id === editingId ? res.faculty : f));
          showNotification('Faculty updated successfully', 'success');
        }
      } else {
        const res = await adminService.createFaculty(token, formData);
        if (res.success) {
          setFaculties([...faculties, res.faculty]);
          showNotification('Faculty created successfully', 'success');
        }
      }
      setFormData({ name: '', description: '' });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      showNotification('Error saving faculty', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const res = await adminService.deleteFaculty(token, id);
      if (res.success) {
        setFaculties(faculties.filter(f => f._id !== id));
        showNotification('Faculty deleted successfully', 'success');
      }
    } catch (error) {
      showNotification('Error deleting faculty', 'error');
    }
  };

  const startEdit = (faculty) => {
    setFormData({ name: faculty.name, description: faculty.description || '' });
    setEditingId(faculty._id);
    setShowForm(true);
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-primary-900 mb-2">Manage Faculties</h1>
            <p className="text-gray-600">Total Faculties: {faculties.length}</p>
          </div>
          <button
            onClick={() => {
              setShowForm(true);
              setFormData({ name: '', description: '' });
              setEditingId(null);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors"
          >
            <FiPlus size={20} />
            <span>Add Faculty</span>
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary-900">
                  {editingId ? 'Edit Faculty' : 'Add Faculty'}
                </h3>
                <button onClick={() => setShowForm(false)}>
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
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

        {/* Faculty List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {faculties.map(faculty => (
              <div key={faculty._id} className="card">
                <h3 className="text-lg font-bold text-primary-900 mb-2">{faculty.name}</h3>
                <p className="text-gray-600 mb-4">{faculty.description}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(faculty)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <FiEdit2 size={18} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(faculty._id)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <FiTrash2 size={18} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
