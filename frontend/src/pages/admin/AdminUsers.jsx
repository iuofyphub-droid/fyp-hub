import React, { useState, useEffect } from 'react';
import { FiTrash2, FiUser } from 'react-icons/fi';
import { adminService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function AdminUsers() {
  const { token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers(token);
      if (res.success) {
        setUsers(res.users);
      }
    } catch (error) {
      showNotification('Error loading users', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const res = await adminService.deleteUser(token, id);
      if (res.success) {
        setUsers(users.filter(u => u._id !== id));
        showNotification('User deleted successfully', 'success');
      } else {
        showNotification(res.message || 'Delete failed', 'error');
      }
    } catch (error) {
      showNotification('Error deleting user', 'error');
    }
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-2">Manage Users</h1>
          <p className="text-gray-600">Total Users: {users.length}</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Name</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Email</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Role</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Department</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Matrix</th>
                  <th className="text-left px-6 py-3 font-bold text-primary-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">{user.firstName} {user.lastName}</td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`badge ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">{user.department?.name || '-'}</td>
                    <td className="px-6 py-4">{user.matrixNumber || '-'}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        <FiTrash2 size={18} />
                      </button>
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
