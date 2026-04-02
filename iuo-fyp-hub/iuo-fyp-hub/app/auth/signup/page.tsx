"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Faculty {
  id: number;
  name: string;
}
interface Department {
  id: number;
  name: string;
  facultyId: number;
}

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [facultyId, setFacultyId] = useState<number | undefined>(undefined);
  const [departmentId, setDepartmentId] = useState<number | undefined>(undefined);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/faculties")
      .then((r) => r.json())
      .then(setFaculties);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, facultyId, departmentId }),
    });
    const data = await res.json();
    if (res.ok) {
      router.push("/auth/signin");
    } else {
      setError(data.error || "Failed to register");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Sign Up</h1>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border"
          required
        />
        <select
          value={facultyId}
          onChange={(e) => setFacultyId(Number(e.target.value))}
          className="w-full p-2 border"
          required
        >
          <option value="">Select Faculty</option>
          {faculties.map((f) => (
            <option key={f.id} value={f.id}>{f.name}</option>
          ))}
        </select>
        <select
          value={departmentId}
          onChange={(e) => setDepartmentId(Number(e.target.value))}
          className="w-full p-2 border"
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" className="w-full bg-green-500 text-white p-2">
          Register
        </button>
      </form>
    </div>
  );
}
