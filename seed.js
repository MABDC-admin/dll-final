const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: 'acad@mabdc.org' },
    update: {},
    create: {
      email: 'acad@mabdc.org',
      name: 'Principal Admin',
      password: 'Denskie123',
      role: 'PRINCIPAL',
    },
  });

  await prisma.user.upsert({
    where: { email: 'teacher@mabdc.org' },
    update: {},
    create: {
      email: 'teacher@mabdc.org',
      name: 'Maria Santos',
      password: 'Denskie123',
      role: 'TEACHER',
      subject: 'Science',
      grade: 'Grade 7'
    },
  });

  console.log('Database seeded with test accounts.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
