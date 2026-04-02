import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiFilter, FiDownload } from 'react-icons/fi';
import { adminService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function AdminProjects() {
  const { token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [selectedProject, setSelectedProject] = useState(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    loadProjects();
  }, [filter]);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await adminService.getAllProjects(token, { status: filter });
      if (res.success) {
        setProjects(res.projects);
      }
    } catch (error) {
      showNotification('Error loading projects', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const res = await adminService.approveProject(token, id);
      if (res.success) {
        setProjects(projects.filter(p => p._id !== id));
        showNotification('Project approved successfully', 'success');
        setSelectedProject(null);
      } else {
        showNotification(res.message || 'Approval failed', 'error');
      }
    } catch (error) {
      showNotification('Error approving project', 'error');
    }
  };

  const handleReject = async (id) => {
    if (!feedback.trim()) {
      showNotification('Please provide feedback for rejection', 'error');
      return;
    }

    try {
      const res = await adminService.rejectProject(token, id, feedback);
      if (res.success) {
        setProjects(projects.filter(p => p._id !== id));
        showNotification('Project rejected', 'success');
        setSelectedProject(null);
        setFeedback('');
      } else {
        showNotification(res.message || 'Rejection failed', 'error');
      }
    } catch (error) {
      showNotification('Error rejecting project', 'error');
    }
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">Project Review</h1>
          
          <div className="flex gap-2 flex-wrap">
            {['pending', 'approved', 'rejected'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === status
                    ? 'bg-primary-900 text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        ) : projects.length > 0 ? (
          <div className="space-y-4">
            {projects.map(project => (
              <div
                key={project._id}
                className="card cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary-900 mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">{project.abstract}</p>
                    <div className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600">
                      <p><strong>Student:</strong> {project.student?.firstName} {project.student?.lastName}</p>
                      <p><strong>Supervisor:</strong> {project.supervisor}</p>
                      <p><strong>Department:</strong> {project.department?.name}</p>
                      <p><strong>Submitted:</strong> {new Date(project.submittedAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {filter === 'pending' && (
                    <div className="flex gap-2 flex-wrap">
                      <a
                        href={`http://localhost:5000${project.fileUrl}`}
                        download={project.fileOriginalName}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        title="Download project file"
                      >
                        <FiDownload size={18} />
                        <span>Download</span>
                      </a>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApprove(project._id);
                        }}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <FiCheckCircle size={18} />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <FiXCircle size={18} />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-16">
            <p className="text-gray-500 text-lg">No {filter} projects</p>
          </div>
        )}

        {/* Modal */}
        {selectedProject && filter === 'pending' && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-primary-900 mb-4">{selectedProject.title}</h3>
              
              <div className="space-y-4 mb-6">
                <p><strong>Abstract:</strong></p>
                <p className="text-gray-600">{selectedProject.abstract}</p>
                
                <p><strong>Student:</strong> {selectedProject.student?.firstName} {selectedProject.student?.lastName}</p>
                <p><strong>Supervisor:</strong> {selectedProject.supervisor}</p>
                <p><strong>Department:</strong> {selectedProject.department?.name}</p>
                
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2"><strong>Submitted File:</strong> {selectedProject.fileOriginalName}</p>
                  <a
                    href={`http://localhost:5000${selectedProject.fileUrl}`}
                    download={selectedProject.fileOriginalName}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <FiDownload size={16} />
                    <span>Download File</span>
                  </a>
                </div>
              </div>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Provide feedback if rejecting..."
                rows={4}
                className="w-full mb-6"
              />

              <div className="flex gap-2">
                <button
                  onClick={() => handleApprove(selectedProject._id)}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleReject(selectedProject._id)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
                >
                  Reject
                </button>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setFeedback('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
