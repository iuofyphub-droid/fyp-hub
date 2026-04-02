import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBarChart2, FiHardDrive, FiUsers, FiAward, FiBookOpen } from 'react-icons/fi';
import { adminService } from '../../services/api';
import { useAuthStore } from '../../store';

export default function AdminDashboard() {
  const { token } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await adminService.getDashboardStats(token);
      if (res.success) {
        setStats(res.stats);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  const adminLinks = [
    { icon: FiHardDrive, label: 'Projects', path: '/admin/projects', color: 'blue' },
    { icon: FiUsers, label: 'Users', path: '/admin/users', color: 'green' },
    { icon: FiAward, label: 'Faculties', path: '/admin/faculties', color: 'purple' },
    { icon: FiBookOpen, label: 'Departments', path: '/admin/departments', color: 'orange' },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600 bg-blue-100 text-blue-600',
      green: 'from-green-500 to-green-600 bg-green-100 text-green-600',
      purple: 'from-purple-500 to-purple-600 bg-purple-100 text-purple-600',
      orange: 'from-orange-500 to-orange-600 bg-orange-100 text-orange-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">Admin Dashboard</h1>
          <p className="text-gray-600">Manage projects, users, faculties, and departments</p>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid md:grid-cols-5 gap-6 mb-12">
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Total Projects</p>
              <p className="text-4xl font-bold text-primary-900">{stats.totalProjects}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Pending</p>
              <p className="text-4xl font-bold text-yellow-600">{stats.pendingProjects}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Approved</p>
              <p className="text-4xl font-bold text-green-600">{stats.approvedProjects}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Rejected</p>
              <p className="text-4xl font-bold text-red-600">{stats.rejectedProjects}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Total Users</p>
              <p className="text-4xl font-bold text-blue-600">{stats.totalUsers}</p>
            </div>
          </div>
        )}

        {/* Admin Links */}
        <div className="grid md:grid-cols-2 gap-6">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const colors = getColorClasses(link.color);
            const [bgColor, ...textColor] = colors.split(' ');

            return (
              <Link
                key={link.path}
                to={link.path}
                className="card card-hover"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`text-white`} size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-900">{link.label}</h3>
                    <p className="text-gray-600">Manage {link.label.toLowerCase()}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
