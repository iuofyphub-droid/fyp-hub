import React, { useState, useEffect } from 'react';
import { FiDownload, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import { projectService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function MyProjects() {
  const { token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await projectService.getStudentProjects(token);
      if (res.success) {
        setProjects(res.projects);
      }
    } catch (error) {
      showNotification('Error loading projects', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await projectService.deleteProject(token, id);
      if (res.success) {
        setProjects(projects.filter(p => p._id !== id));
        showNotification('Project deleted successfully', 'success');
      } else {
        showNotification(res.message || 'Delete failed', 'error');
      }
    } catch (error) {
      showNotification('Error deleting project', 'error');
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'approved':
        return 'badge-success';
      case 'pending':
        return 'badge-warning';
      case 'rejected':
        return 'badge-error';
      default:
        return 'badge-info';
    }
  };

  if (loading) {
    return (
      <div className="watermark-bg min-h-screen py-8 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-2">My Projects</h1>
          <p className="text-gray-600">Manage and track all your submitted projects</p>
        </div>

        {projects.length > 0 ? (
          <div className="space-y-4">
            {projects.map(project => (
              <div key={project._id} className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-primary-900">{project.title}</h3>
                      <span className={`badge ${getStatusBadgeClass(project.status)}`}>
                        {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3 line-clamp-2">{project.abstract}</p>
                    <div className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600">
                      <p><strong>Supervisor:</strong> {project.supervisor}</p>
                      <p><strong>Year:</strong> {project.year}</p>
                      <p><strong>Department:</strong> {project.department?.name}</p>
                      <p><strong>File:</strong> {project.fileOriginalName}</p>
                    </div>

                    {project.status === 'rejected' && project.feedback && (
                      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm font-semibold text-red-800 mb-1">Feedback from Admin:</p>
                        <p className="text-sm text-red-700">{project.feedback}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center space-x-2"
                    >
                      <FiEye size={18} />
                      <span>View</span>
                    </button>
                    
                    {project.status === 'approved' && (
                      <a
                        href={`http://localhost:5000${project.fileUrl}`}
                        download
                        className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center space-x-2"
                      >
                        <FiDownload size={18} />
                        <span>Download</span>
                      </a>
                    )}

                    {['pending', 'rejected'].includes(project.status) && (
                      <button
                        onClick={() => setSelectedProject({ ...project, isEditing: true })}
                        className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors flex items-center space-x-2"
                      >
                        <FiEdit2 size={18} />
                        <span>Edit</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(project._id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2"
                    >
                      <FiTrash2 size={18} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-16">
            <p className="text-gray-500 text-lg mb-4">You haven't uploaded any projects yet</p>
            <a href="/upload" className="text-primary-900 font-semibold hover:text-secondary transition-colors">
              Upload your first project →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
