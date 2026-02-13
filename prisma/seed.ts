import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const roles = [
    { code: 'admin', name: '管理员' },
    { code: 'operator', name: '操作员' },
    { code: 'viewer', name: '查看者' },
  ];

  for (const r of roles) {
    await prisma.role.upsert({
      where: { code: r.code },
      create: r,
      update: r,
    });
  }

  const adminRole = await prisma.role.findUnique({
    where: { code: 'admin' },
  });
  if (adminRole) {
    const existingAdmin = await prisma.user.findUnique({
      where: { username: 'admin' },
    });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await prisma.user.create({
        data: {
          username: 'admin',
          password: hashedPassword,
          roles: {
            create: [{ roleId: adminRole.id }],
          },
        },
      });
      console.log('Created admin user (username: admin, password: admin123)');
    }
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
