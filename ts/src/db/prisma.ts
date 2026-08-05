import { PrismaPostgresAdapter } from "@prisma/adapter-ppg";
import { PrismaClient } from "../../generated/prisma/client.js";
import dotenv from "dotenv";

const connectionString: string | "" = process.env.PGDATABASE!;
const adapter = new PrismaPostgresAdapter({ connectionString });

export const prisma = new PrismaClient({ adapter });
