import express from "express";
import { pool } from "./db/db.js";
import cors from "cors";
import dotenv from "dotenv/config";
import {
  createPost,
  getPostById,
  fetchAllPosts,
  updatePosts,
  deletePost,
} from "./controllers/post.js";
import { register, login } from "./controllers/user.js";
import cluster from "cluster";
import os from "os";
import process from "process";
const totalCpu = os.cpus().length;
if (cluster.isPrimary) {
  console.log(`number of cpu are ${totalCpu}`);
  console.log(`MASTER ${process.pid} is running`);

  //solo levelling arise thing
  for (let i = 0; i < totalCpu; i++) {
    //arrise all people
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} is dead!!!!`);
    cluster.fork();
  });
} else {
  startExpress();
}

function startExpress() {
  const app = express();
  app.use(express.urlencoded({ extended: true }));

  app.use(cors());
  const port = process.env.PORT || 3000;

  app.use(express.json());

  app.get("/health", async (_req, res) => {
    try {
      const { rows } = await pool.query("SELECT 1 AS ok");
      res.json({ db: "connected", ok: rows[0].ok });
    } catch (err) {
      res.status(500).json({ db: "error", message: err.message });
    }
  });

  app.post("/api/users/register", register);
  app.post("/api/users/login", login);

  app.post("/api/posts", createPost);
  app.get("/api/posts", fetchAllPosts);
  app.get("/api/posts/:postId", getPostById);
  app.put("/api/posts/:postId", updatePosts);
  app.delete("/api/posts/:postId", deletePost);

  app.listen(port, () => {
    console.log(`server running on Port ${port}`);
  });
};
