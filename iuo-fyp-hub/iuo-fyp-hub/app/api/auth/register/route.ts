import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prismadb";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, password, facultyId, departmentId } = body;

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already in use" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      facultyId,
      departmentId,
    },
  });

  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } });
}
