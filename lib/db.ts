import { PrismaClient } from "@prisma/client";

declare global {
  var cachedPrisma: PrismaClient;
}

const getPrismaClient = () => {
  const databaseUrl = process.env.DATABASE_URL;
  const url = new URL(databaseUrl || "");
  
  // Set the correct port
  url.port = "6543";
  
  // Ensure required connection parameters
  url.searchParams.set("pgbouncer", "true");
  url.searchParams.set("connection_limit", "1");
  url.searchParams.set("pool_timeout", "20");
  url.searchParams.set("sslmode", "require");
  
  return new PrismaClient({
    datasources: {
      db: {
        url: url.toString()
      }
    },
    log: ["error"],
  });
};

// Initialize the PrismaClient instance
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? getPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

export const prisma = db;