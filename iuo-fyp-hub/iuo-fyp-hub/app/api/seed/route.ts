import { NextResponse } from "next/server";
import { prisma } from "../../lib/prismadb";

export async function GET() {
  const faculties = [
    {
      name: "Engineering",
      departments: [
        { name: "Computer" },
        { name: "Electrical" },
        { name: "Mechanical" },
        { name: "Civil" },
        { name: "Petroleum" },
        { name: "Chemical" },
        { name: "Mechatronic" },
      ],
    },
    { name: "Computing", departments: [] },
    { name: "Sciences", departments: [] },
    { name: "Management and Social Sciences", departments: [] },
    { name: "Arts", departments: [] },
    { name: "Law", departments: [] },
    { name: "Health Sciences", departments: [] },
  ];

  for (const fac of faculties) {
    await prisma.faculty.upsert({
      where: { name: fac.name },
      update: {},
      create: {
        name: fac.name,
        departments: { create: fac.departments },
      },
    });
  }

  return NextResponse.json({ ok: true });
}
