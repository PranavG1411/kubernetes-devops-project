const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
    });

    return res.end("Application is healthy");
  }

  if (req.url === "/ready") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
    });

    return res.end("Application is ready");
  }

  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Kubernetes DevOps Project - Version 3!");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Application running on port 3000");
});
