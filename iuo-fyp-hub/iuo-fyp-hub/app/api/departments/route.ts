import { NextRequest, NextResponse } from "next/server";
import db from "../../lib/db";
import { getSession } from "../../lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const facultyId = searchParams.get("facultyId");
  let stmt = db.prepare("SELECT * FROM Department");
  let deps;
  if (facultyId) {
    deps = db.prepare("SELECT * FROM Department WHERE facultyId = ?").all(Number(facultyId));
  } else {
    deps = stmt.all();
  }
  return NextResponse.json(deps);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { name, facultyId } = await req.json();
  if (!name || !facultyId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const info = db.prepare("INSERT INTO Department (name, facultyId) VALUES (?, ?)").run(name, facultyId);
  const dept = { id: info.lastInsertRowid, name, facultyId };
  return NextResponse.json(dept);
}
