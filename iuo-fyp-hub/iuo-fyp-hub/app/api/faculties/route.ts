import { NextRequest, NextResponse } from "next/server";
import db from "../../lib/db";
import { getSession } from "../../lib/auth";

export async function GET() {
  try {
    const faculties = db.prepare("SELECT * FROM Faculty").all();
    const result = faculties.map((f: any) => {
      const deps = db.prepare("SELECT * FROM Department WHERE facultyId = ?").all(f.id);
      return { ...f, departments: deps };
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("faculties GET error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const { name } = body;
  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }
  const stmt = db.prepare("INSERT INTO Faculty (name) VALUES (?)");
  const info = stmt.run(name);
  const fac = { id: info.lastInsertRowid, name };
  return NextResponse.json(fac);
}
