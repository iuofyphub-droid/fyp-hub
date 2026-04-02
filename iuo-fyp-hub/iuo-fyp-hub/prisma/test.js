const { prisma } = require('../app/lib/prismadb');
(async () => {
  try {
    const facs = await prisma.faculty.findMany({ include: { departments: true } });
    console.log('facs', facs);
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
})();
