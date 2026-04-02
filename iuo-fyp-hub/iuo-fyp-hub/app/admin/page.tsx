"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const { data: session } = useSession({ required: true });
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/projects`)
      .then((r) => r.json())continue. remember, WebNovel style. 1500+ words per chapter
      .then(setProjects);
  }, []);

  const updateStatus = async (id: number, status: string) => {
    const feedback = prompt("Feedback (optional)");
    const res = await fetch(`/api/projects`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: id, status, feedback }),
    });
    const updated = await res.json();
    setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
  };

  function ManageFaculties() {
    const [faculties, setFaculties] = useState<any[]>([]);
    const [name, setName] = useState("");
    useEffect(() => {
      fetch("/api/faculties").then((r) => r.json()).then(setFaculties);
    }, []);
    const add = async () => {
      if (!name) return;
      const res = await fetch("/api/faculties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const f = await res.json();
      setFaculties((prev) => [...prev, f]);
      setName("");
    };
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            className="form-input flex-1"
            placeholder="New college name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={add} className="btn-primary">
            ➕ Add College
          </button>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {faculties.map((f) => (
            <div key={f.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">{f.name}</span>
              <span className="text-xs text-gray-500">ID: {f.id}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function ManageDepartments() {
    const [faculties, setFaculties] = useState<any[]>([]);
    const [facultyId, setFacultyId] = useState<number | "">("");
    const [name, setName] = useState("");
    const [departments, setDepartments] = useState<any[]>([]);

    useEffect(() => {
      fetch("/api/faculties").then((r) => r.json()).then(setFaculties);
    }, []);

    useEffect(() => {
      if (facultyId) {
        fetch(`/api/departments?facultyId=${facultyId}`)
          .then((r) => r.json())
          .then(setDepartments);
      } else {
        setDepartments([]);
      }
    }, [facultyId]);

    const add = async () => {
      if (!name || !facultyId) return;
      const res = await fetch("/api/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, facultyId }),
      });
      const d = await res.json();
      setDepartments((prev) => [...prev, d]);
      setName("");
    };

    return (
      <div className="space-y-4">
        <div className="space-y-3">
          <select
            className="form-select w-full"
            value={facultyId}
            onChange={(e) => setFacultyId(Number(e.target.value) || "")}
          >
            <option value="">Select College</option>
            {faculties.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              className="form-input flex-1"
              placeholder="New department name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button onClick={add} className="btn-primary" disabled={!facultyId}>
              ➕ Add Department
            </button>
          </div>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {departments.map((d) => (
            <div key={d.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">{d.name}</span>
              <span className="text-xs text-gray-500">ID: {d.id}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!session) return <div>Loading...</div>;
  if (session.user.role !== "ADMIN") {
    return <div>Unauthorized</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">👨‍💼 Admin Dashboard</h1>
          <p className="text-gray-600">Manage project submissions and system configuration</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Submissions Section */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-800">📝 Project Submissions</h2>
              </div>
              <div className="space-y-4">
                {projects.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">📋</div>
                    <p className="text-gray-500">No submissions yet</p>
                  </div>
                ) : (
                  projects.map((p) => (
                    <div key={p.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 mb-1">{p.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>👤 Student ID: {p.studentId}</span>
                            <span className={`status-badge ${
                              p.status === 'PENDING' ? 'status-pending' :
                              p.status === 'APPROVED' ? 'status-approved' : 'status-rejected'
                            }`}>
                              {p.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {p.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => updateStatus(p.id, "APPROVED")}
                                className="btn-secondary text-sm px-3 py-1"
                              >
                                ✅ Approve
                              </button>
                              <button
                                onClick={() => updateStatus(p.id, "REJECTED")}
                                className="btn-danger text-sm px-3 py-1"
                              >
                                ❌ Reject
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                      {p.feedback && (
                        <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-800">
                          <strong>Feedback:</strong> {p.feedback}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Management Section */}
          <div className="space-y-6">
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-800">🏫 Manage Colleges</h2>
              </div>
              <ManageFaculties />
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-800">📚 Manage Departments</h2>
              </div>
              <ManageDepartments />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
