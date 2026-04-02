"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";

export default function StudentPage() {
  const { data: session } = useSession({ required: true });
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [supervisor, setSupervisor] = useState("");
  const [year, setYear] = useState("Y2026");
  const [file, setFile] = useState<File | null>(null);
  const [statusList, setStatusList] = useState<any[]>([]);

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`/api/projects?studentId=${session.user.id}`)
        .then((r) => r.json())
        .then(setStatusList);
    }
  }, [session]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    const uploadRes = await fetch("/api/upload", { method: "POST", body: form });
    const { fileUrl } = await uploadRes.json();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, abstract, supervisor, year, fileUrl }),
    });
    const proj = await res.json();
    setStatusList((prev) => [...prev, proj]);
  };

  if (!session) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎓 Welcome, {session.user.name}
          </h1>
          <p className="text-gray-600">Manage your final year project submissions</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Form */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-800">📤 Upload New Project</h2>
            </div>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  📋 Project Title
                </label>
                <input
                  type="text"
                  placeholder="Enter project title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="form-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  📝 Abstract
                </label>
                <textarea
                  placeholder="Brief description of your project"
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                  className="form-input w-full h-24 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  👨‍🏫 Supervisor Name
                </label>
                <input
                  type="text"
                  placeholder="Enter supervisor name"
                  value={supervisor}
                  onChange={(e) => setSupervisor(e.target.value)}
                  className="form-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  📅 Academic Year
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="form-select w-full"
                >
                  <option value="Y2024">2024</option>
                  <option value="Y2025">2025</option>
                  <option value="Y2026">2026</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  📎 Project File
                </label>
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  accept=".pdf,.docx,.zip"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Accepted formats: PDF, DOCX, ZIP (Max file size: 10MB)
                </p>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={!file}
              >
                🚀 Submit Project
              </button>
            </form>
          </div>

          {/* Submissions Status */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-800">📋 My Submissions</h2>
            </div>
            <div className="space-y-3">
              {statusList.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">📝</div>
                  <p className="text-gray-500">No submissions yet</p>
                  <p className="text-sm text-gray-400 mt-1">Upload your first project above</p>
                </div>
              ) : (
                statusList.map((p) => (
                  <div key={p.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                        {p.title}
                      </h3>
                      <span className={`status-badge ml-2 ${
                        p.status === 'PENDING' ? 'status-pending' :
                        p.status === 'APPROVED' ? 'status-approved' : 'status-rejected'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p>👨‍🏫 {p.supervisor}</p>
                      <p>📅 {p.year}</p>
                      <p>📤 Submitted: {new Date(p.createdAt).toLocaleDateString()}</p>
                    </div>
                    {p.feedback && (
                      <div className="mt-2 p-2 bg-blue-50 rounded text-xs text-blue-800">
                        <strong>Feedback:</strong> {p.feedback}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
