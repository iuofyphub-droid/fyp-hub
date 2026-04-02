import { NextRequest, NextResponse } from "next/server";
import db from "../../lib/db";
import { getSession } from "../../lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const facultyId = searchParams.get("facultyId");
  const departmentId = searchParams.get("departmentId");

  let clauses: string[] = [];
  const params: any[] = [];
  if (status) {
    clauses.push("status = ?");
    params.push(status.toUpperCase());
  }
  if (facultyId) {
    clauses.push("facultyId = ?");
    params.push(Number(facultyId));
  }
  if (departmentId) {
    clauses.push("departmentId = ?");
    params.push(Number(departmentId));
  }

  const studentId = searchParams.get("studentId");
  if (studentId) {
    const sess = await getSession();
    const sid = Number(studentId);
    if (!sess || (sess.user.role !== "ADMIN" && sess.user.id !== sid)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    clauses.push("studentId = ?");
    params.push(sid);
  }

  let sql = "SELECT * FROM Project";
  if (clauses.length) {
    sql += " WHERE " + clauses.join(" AND ");
  }
  const projects = db.prepare(sql).all(...params);
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "STUDENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  const { title, abstract, supervisor, year, fileUrl, facultyId, departmentId } = data;
  if (!title || !abstract || !supervisor || !fileUrl) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const stmt = db.prepare(
    "INSERT INTO Project (title, abstract, supervisor, year, fileUrl, status, studentId, facultyId, departmentId) VALUES (?, ?, ?, ?, ?, 'PENDING', ?, ?, ?)"
  );
  const info = stmt.run(
    title,
    abstract,
    supervisor,
    year,
    fileUrl,
    Number(session.user.id),
    facultyId || null,
    departmentId || null
  );
  const project = { id: info.lastInsertRowid, title, abstract, supervisor, year, fileUrl, status: 'PENDING', studentId: session.user.id, facultyId, departmentId };
  return NextResponse.json(project);
}

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const { projectId, status, feedback } = body;
  if (!projectId || !status) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const stmt = db.prepare("UPDATE Project SET status = ?, feedback = ? WHERE id = ?");
  stmt.run(status, feedback || null, projectId);
  const updated = db.prepare("SELECT * FROM Project WHERE id = ?").get(projectId);
  return NextResponse.json(updated);
}
