import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ["query", "error", "warn"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("connection to database successful!");
  } catch (error) {
    console.log(`connection to database failed! ERROR: ${error.message}`);
    process.exit(1);
  }
};

// const disconnectDB = async () => {
//   await prisma.$disconnect();
//   console.log("Disconnection to database successful!");
// };
export { prisma, connectDB };
