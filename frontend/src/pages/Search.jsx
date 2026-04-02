import React, { useState, useEffect } from 'react';
import { FiSearch, FiDownload, FiFilter, FiSliders } from 'react-icons/fi';
import { publicService } from '../services/api';

export default function Search() {
  const [projects, setProjects] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    faculty: '',
    department: '',
    year: '',
    page: 1
  });
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, total: 1 });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    loadFacultyDepartments();
    loadProjects();
  }, [filters.faculty, filters.department, filters.year, filters.page]);

  const loadFacultyDepartments = async () => {
    try {
      const res = await publicService.getPublicFacultyDepartments();
      if (res.success) {
        setFaculties(res.faculties);
        setDepartments(res.departments);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const searchFilter = { ...filters };
      delete searchFilter.page;
      
      const res = await publicService.getPublicProjects({
        ...searchFilter,
        page: filters.page,
        limit: 12
      });

      if (res.success) {
        setProjects(res.projects);
        setPagination(res.pagination);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setFilters(prev => ({ ...prev, search: e.target.value, page: 1 }));
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value, page: 1 }));
  };

  const filteredDepartments = filters.faculty
    ? departments.filter(d => d.faculty._id === filters.faculty)
    : departments;

  return (
    <div className="watermark-bg min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">Browse Projects</h1>
          <p className="text-gray-600">Search and filter approved Final Year Projects from Igbinedion University</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <FiSearch className="absolute left-4 top-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search projects by title, abstract, or keyword..."
              value={filters.search}
              onChange={handleSearch}
              className="pl-12 w-full h-12 text-lg"
            />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters - Desktop */}
          <div className="hidden md:w-64 md:block">
            <div className="card sticky top-24">
              <h3 className="font-bold text-primary-900 mb-6 flex items-center space-x-2">
                <FiSliders />
                <span>Filters</span>
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Faculty</label>
                  <select
                    value={filters.faculty}
                    onChange={(e) => handleFilterChange('faculty', e.target.value)}
                    className="w-full text-sm"
                  >
                    <option value="">All Faculties</option>
                    {faculties.map(f => (
                      <option key={f._id} value={f._id}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <select
                    value={filters.department}
                    onChange={(e) => handleFilterChange('department', e.target.value)}
                    disabled={!filters.faculty}
                    className="w-full text-sm"
                  >
                    <option value="">All Departments</option>
                    {filteredDepartments.map(d => (
                      <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                  <select
                    value={filters.year}
                    onChange={(e) => handleFilterChange('year', e.target.value)}
                    className="w-full text-sm"
                  >
                    <option value="">All Years</option>
                    {[2026, 2025, 2024, 2023, 2022].map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {(filters.faculty || filters.department || filters.year || filters.search) && (
                  <button
                    onClick={() => setFilters({ search: '', faculty: '', department: '', year: '', page: 1 })}
                    className="w-full px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Filters Button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden mb-4 flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg"
          >
            <FiFilter size={18} />
            <span>Filters</span>
          </button>

          {/* Projects Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="spinner"></div>
              </div>
            ) : projects.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {projects.map(project => (
                    <div key={project._id} className="card card-hover">
                      <div className="badge badge-success mb-3">Approved</div>
                      <h3 className="text-lg font-bold text-primary-900 mb-2 line-clamp-2">{project.title}</h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.abstract}</p>
                      
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <p><strong>Supervisor:</strong> {project.supervisor}</p>
                        <p><strong>Faculty:</strong> {project.faculty?.name}</p>
                        <p><strong>Department:</strong> {project.department?.name}</p>
                        <p><strong>Year:</strong> {project.year}</p>
                      </div>

                      <a
                        href={`http://localhost:5000${project.fileUrl}`}
                        download
                        className="inline-flex items-center space-x-2 text-primary-900 font-semibold hover:text-secondary transition-colors"
                      >
                        <FiDownload size={18} />
                        <span>Download</span>
                      </a>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.total > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    <button
                      onClick={() => handleFilterChange('page', filters.page - 1)}
                      disabled={filters.page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    
                    <span className="px-4 py-2 text-gray-700">
                      Page {pagination.current} of {pagination.total}
                    </span>
                    
                    <button
                      onClick={() => handleFilterChange('page', filters.page + 1)}
                      disabled={filters.page === pagination.total}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No projects found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
