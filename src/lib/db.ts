import { PrismaClient } from "@prisma/client";

// singleton pattern — กัน connection leak ตอน dev (Next.js hot-reload สร้าง client ซ้ำ)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
