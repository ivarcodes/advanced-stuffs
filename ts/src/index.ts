import express from "express";
import dotenv from "dotenv";
import { logger } from "./lib/logging.js";
import process from "process";
import { prisma } from "./db/prisma.js";
dotenv.config();
const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
const PORT: string | number = process.env.PORT! || 4000;

app.use("/health", (req, res) => {
  logger.info("health point hit");
  console.log("hitting the api from browser!!!!");
  return res.status(200).json({
    message: "health check!!",
  });
});

app.use("/test", (req, res) => {
  logger.info("hit the test point!!!");
  return res.status(200).json({
    message: "test check!!",
  });
});

app.use("/test2", (req, res) => {
  logger.info("hit the test 2 point!!!");
  return res.status(200).json({
    message: "test 2 check!!",
  });
});

const server = app.listen(PORT, () => {
  console.log(`Server  running on PORT ${PORT}`);
});

let isShuttingDown = false;

const shutdown = async (signal: string) => {
  console.log(`received ${signal}, shutting down...`);

  if (isShuttingDown) {
    console.log("force exit");
    process.exit(1);
  }
  isShuttingDown = true;

  server.closeIdleConnections?.();

  server.close(async (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }

    try {
      await prisma.$disconnect();
      console.log("disconnecting db...");
      process.exit(0);
    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
