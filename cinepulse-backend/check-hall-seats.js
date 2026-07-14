const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    for (const id of [1, 2]) {
      const hall = await prisma.hall.findUnique({
        where: { id },
        include: { seats: true },
      });
      console.log('HALL', id, hall ? `${hall.seats.length} seats` : 'not found');
      if (hall) {
        console.log(JSON.stringify(hall.seats.map((s) => ({ id: s.id, row: s.row, number: s.number, type: s.type })), null, 2));
      }
    }
  } catch (err) {
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
})();
