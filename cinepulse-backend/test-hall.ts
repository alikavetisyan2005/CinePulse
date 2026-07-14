// test-hall.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const hall = await prisma.hall.create({
    data: {
      name: 'Test Hall',
      cinemaId: 3,
      capacity: 100,
    },
  });
  console.log(hall);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());