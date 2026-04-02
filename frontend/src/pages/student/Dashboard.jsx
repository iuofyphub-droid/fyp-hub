import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUpload, FiHardDrive, FiUser, FiBook } from 'react-icons/fi';
import { authService, projectService } from '../../services/api';
import { useAuthStore } from '../../store';

export default function Dashboard() {
  const { user, token } = useAuthStore();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await projectService.getStudentProjects(token);
      if (res.success) {
        const projects = res.projects;
        setStats({
          total: projects.length,
          pending: projects.filter(p => p.status === 'pending').length,
          approved: projects.filter(p => p.status === 'approved').length,
          rejected: projects.filter(p => p.status === 'rejected').length
        });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">
            Welcome, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your Final Year Projects and track their submission status
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Link
            to="/upload"
            className="card card-hover bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center">
                <FiUpload className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-900">Upload New Project</h3>
                <p className="text-gray-600">Share your completed Final Year Project</p>
              </div>
            </div>
          </Link>

          <Link
            to="/my-projects"
            className="card card-hover bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center">
                <FiHardDrive className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-900">My Projects</h3>
                <p className="text-gray-600">View and manage your submissions</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Total Submissions</p>
              <p className="text-4xl font-bold text-primary-900">{stats.total}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Pending Review</p>
              <p className="text-4xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Approved</p>
              <p className="text-4xl font-bold text-green-600">{stats.approved}</p>
            </div>
            <div className="card">
              <p className="text-gray-600 text-sm mb-2">Rejected</p>
              <p className="text-4xl font-bold text-red-600">{stats.rejected}</p>
            </div>
          </div>
        )}

        {/* Profile Info */}
        <div className="card">
          <div className="flex items-start space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-primary-900 to-primary-800 rounded-lg flex items-center justify-center">
              <span className="text-3xl font-bold text-white">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-primary-900 mb-4">
                {user?.firstName} {user?.lastName}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-gray-600">
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Matrix Number:</strong> {user?.matrixNumber}</p>
                <p><strong>Faculty:</strong> {user?.faculty?.name || 'N/A'}</p>
                <p><strong>Department:</strong> {user?.department?.name || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
