import dotenv from "dotenv";
dotenv.config();

interface AppConfig {
  port: number;
  databaseUrl: string;
}

const config: AppConfig = {
  port: parseInt(process.env.PORT || "3000", 10),
  databaseUrl: process.env.DATABASE_URL! || "",
};
