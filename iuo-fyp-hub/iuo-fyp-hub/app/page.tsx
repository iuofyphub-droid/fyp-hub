"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [projects, setProjects] = useState<any[]>([]);
  const [facultyId, setFacultyId] = useState<number | "">("");
  const [departmentId, setDepartmentId] = useState<number | "">("");
  const [faculties, setFaculties] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/faculties").then((r) => r.json()).then(setFaculties);
  }, []);

  useEffect(() => {
    let url = "/api/projects?status=APPROVED";
    if (facultyId) url += `&facultyId=${facultyId}`;
    if (departmentId) url += `&departmentId=${departmentId}`;
    fetch(url).then((r) => r.json()).then(setProjects);
  }, [facultyId, departmentId]);

  useEffect(() => {
    if (facultyId) {
      fetch(`/api/departments?facultyId=${facultyId}`)
        .then((r) => r.json())
        .then(setDepartments);
    } else {
      setDepartments([]);
    }
  }, [facultyId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎓 Welcome to IUO FYP HUB
          </h1>
          <p className="text-lg text-gray-600">
            Discover and explore final year projects from Igbinedion University students
          </p>
        </div>

        <div className="card mb-8">
          <div className="card-header">
            <h2 className="text-2xl font-semibold text-gray-800">🔍 Filter Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📚 College
              </label>
              <select
                className="form-select w-full"
                value={facultyId}
                onChange={(e) => setFacultyId(Number(e.target.value) || "")}
              >
                <option value="">All Colleges</option>
                {faculties.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🎯 Department
              </label>
              <select
                className="form-select w-full"
                value={departmentId}
                onChange={(e) => setDepartmentId(Number(e.target.value) || "")}
                disabled={!facultyId}
              >
                <option value="">All Departments</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            📋 Approved Projects ({projects.length})
          </h2>
          {projects.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Projects Yet</h3>
              <p className="text-gray-500">
                Projects will appear here once they are approved by administrators.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="card hover:shadow-lg transition-all duration-200">
                  <div className="card-header">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <span>👤 {p.student?.name}</span>
                      <span>•</span>
                      <span>📅 {p.year}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Abstract:</span>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                        {p.abstract}
                      </p>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">
                        🎓 {p.faculty?.name}
                      </span>
                      <span className="text-gray-600">
                        📖 {p.department?.name}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        👨‍🏫 Supervisor: {p.supervisor}
                      </span>
                      <a
                        href={p.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm px-3 py-1"
                      >
                        📄 View Project
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
