import { PrismaClient } from "@prisma/client";

// Ensure we don't create multiple instances in development
const globalWithPrisma = global as typeof global & { prisma?: PrismaClient };

export const prisma =
  globalWithPrisma.prisma || new PrismaClient({});

if (process.env.NODE_ENV !== "production") globalWithPrisma.prisma = prisma;
