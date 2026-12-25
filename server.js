const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.end(JSON.stringify({
      status: "success",
      message: "ABHI AI server is running!"
    }));
  } else {
    res.end(JSON.stringify({
      message: "Welcome to ABHI AI!"
    }));
  }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("ABHI AI server started!");
});
