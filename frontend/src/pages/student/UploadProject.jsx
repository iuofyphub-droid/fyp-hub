import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUpload, FiFile } from 'react-icons/fi';
import { projectService } from '../../services/api';
import { useAuthStore, useNotificationStore } from '../../store';

export default function UploadProject() {
  const { user, token } = useAuthStore();
  const { showNotification } = useNotificationStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    supervisor: '',
    year: 2026
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file size (50MB)
      if (selectedFile.size > 52428800) {
        showNotification('File size must be less than 50MB', 'error');
        return;
      }
      // Validate file type
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/x-zip-compressed'];
      if (!validTypes.includes(selectedFile.type)) {
        showNotification('Only PDF, DOCX, and ZIP files are allowed', 'error');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      showNotification('Please select a file', 'error');
      return;
    }

    if (!formData.title || !formData.abstract || !formData.supervisor) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    setLoading(true);

    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('title', formData.title);
      uploadFormData.append('abstract', formData.abstract);
      uploadFormData.append('supervisor', formData.supervisor);
      uploadFormData.append('year', formData.year);
      uploadFormData.append('faculty', user?.faculty._id);
      uploadFormData.append('department', user?.department._id);

      const res = await projectService.uploadProject(token, uploadFormData);

      if (res.success) {
        showNotification('Project uploaded successfully!', 'success');
        navigate('/my-projects');
      } else {
        showNotification(res.message || 'Upload failed', 'error');
      }
    } catch (error) {
      showNotification('An error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-2">Upload Your Project</h1>
          <p className="text-gray-600">Submit your Final Year Project for review and approval</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="card">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter your project title"
                    maxLength={200}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.title.length}/200</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Abstract *</label>
                  <textarea
                    name="abstract"
                    value={formData.abstract}
                    onChange={handleChange}
                    placeholder="Provide a comprehensive abstract of your project..."
                    rows={6}
                    maxLength={2000}
                    required
                    className="resize-vertical"
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">{formData.abstract.length}/2000</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Supervisor Name *</label>
                  <input
                    type="text"
                    name="supervisor"
                    value={formData.supervisor}
                    onChange={handleChange}
                    placeholder="Enter your project supervisor's name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                  >
                    {[2026, 2025, 2024, 2023].map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-primary-900 to-primary-800 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? 'Uploading...' : 'Upload Project'}
                </button>
              </div>
            </form>
          </div>

          {/* File Upload */}
          <div>
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FiUpload className="text-white" size={32} />
                </div>
                <h3 className="text-lg font-bold text-primary-900 mb-4">Upload Project File</h3>
                
                <label className="cursor-pointer">
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 hover:border-blue-500 transition-colors">
                    {file ? (
                      <div className="flex items-center justify-center space-x-2">
                        <FiFile className="text-blue-600" size={24} />
                        <span className="text-sm font-medium text-blue-600">{file.name}</span>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-gray-600">Click to select file</p>
                        <p className="text-xs text-gray-500 mt-1">Or drag and drop</p>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.docx,.doc,.zip"
                    className="hidden"
                  />
                </label>

                <div className="mt-6 p-4 bg-white rounded-lg text-left">
                  <p className="text-xs font-bold text-gray-700 mb-2">📋 Requirements:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>✓ PDF, DOCX, or ZIP</li>
                    <li>✓ Max 50MB</li>
                    <li>✓ Clear file names</li>
                    <li>✓ Complete & readable</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
