const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
(async () => {
  const facs = await prisma.faculty.findMany({ include: { departments: true } });
  console.log(JSON.stringify(facs, null, 2));
  await prisma.$disconnect();
})();
