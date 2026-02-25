import { PrismaClient } from "@prisma/client";

// Prisma 7 handles SQLite path via the datasource provider or adapter
// In a SQLite setup without adapter, the file URL is passed to connection options
const prisma = new PrismaClient();

export default prisma;
