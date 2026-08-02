import cluster from "cluster";
import os from "os";
import http from "http";

if (cluster.isMaster) {
  const numOfCpu = os.cpus().length();

  for (let i = 0; i < numOfCpu; i++) {
    cluster.fork();
  }
  cluster.on("exit", (worker) => {
    console.log(`${worker.process.pid} died.. restarting`);
    cluster.fork();
  });
} else {
  http
    .createServer((req, res) => {
      res.writeHead(200);
      res.end(`Handled by worker: ${process.pid}`);
    })
    .listen(3000);

  console.log(`Worker process started with PID: ${process.pid}`);
}
