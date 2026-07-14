const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createSeats = (hallId, rows) => {
  return rows.flatMap((row, rowIndex) =>
    row.map((type, numberIndex) => ({
      hallId,
      row: rowIndex + 1,
      number: numberIndex + 1,
      type,
    })),
  );
};

(async () => {
  try {
    const hall1Seats = createSeats(1, [
      ['normal', 'normal', 'normal', 'normal', 'vip', 'vip'],
      ['normal', 'normal', 'normal', 'normal', 'vip', 'vip'],
      ['normal', 'normal', 'normal', 'normal', 'normal', 'normal'],
      ['normal', 'normal', 'normal', 'normal', 'normal', 'normal'],
    ]);

    const hall2Seats = createSeats(2, [
      ['normal', 'normal', 'normal', 'normal', 'normal', 'normal'],
      ['normal', 'normal', 'normal', 'normal', 'normal', 'normal'],
      ['vip', 'vip', 'normal', 'normal', 'normal', 'normal'],
      ['vip', 'vip', 'normal', 'normal', 'normal', 'normal'],
    ]);

    await prisma.seat.createMany({ data: [...hall1Seats, ...hall2Seats] });
    console.log('Seeded hall seats for halls 1 and 2');
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
})();
