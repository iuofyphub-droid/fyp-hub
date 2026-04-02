import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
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
    {
      name: "Computing",
      departments: [],
    },
    {
      name: "Sciences",
      departments: [],
    },
    {
      name: "Management and Social Sciences",
      departments: [],
    },
    {
      name: "Arts",
      departments: [],
    },
    {
      name: "Law",
      departments: [],
    },
    {
      name: "Health Sciences",
      departments: [],
    },
  ];

  for (const faculty of faculties) {
    await prisma.faculty.upsert({
      where: { name: faculty.name },
      update: {},
      create: {
        name: faculty.name,
        departments: {
          create: faculty.departments,
        },
      },
    });
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
