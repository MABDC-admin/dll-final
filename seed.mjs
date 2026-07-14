async function main() {
  const { PrismaClient } = await import('@prisma/client');
  const prisma = new PrismaClient();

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
  await prisma.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
