import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const roles = ['FLEET_MANAGER', 'DISPATCHER', 'SAFETY_OFFICER', 'FINANCIAL_ANALYST'];

async function main() {
  for (const name of roles) await prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  const passwordHash = await bcrypt.hash('TransitOps123!', 12);
  for (const [index, roleName] of roles.entries()) {
    const role = await prisma.role.findUniqueOrThrow({ where: { name: roleName } });
    await prisma.user.upsert({ where: { email: `${roleName.toLowerCase()}@transitops.com` }, update: {}, create: { fullName: roleName.split('_').map((word) => word[0] + word.slice(1).toLowerCase()).join(' '), email: `${roleName.toLowerCase()}@transitops.com`, passwordHash, roleId: role.id } });
  }
  console.log('Seeded four roles and users. Password: TransitOps123!');
}
main().finally(() => prisma.$disconnect());
