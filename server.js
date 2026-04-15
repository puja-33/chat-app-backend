
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ GET ALL MESSAGES
app.get("/messages", (req, res) => {
  db.query(
    "SELECT * FROM messages ORDER BY id ASC",
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});

// Routes
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

// Server
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

// WebSocket
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("send_message", (data) => {
    // Save message
    db.query(
      "INSERT INTO messages (message) VALUES (?)",
      [data.message]
    );

    // Echo message back
    socket.emit("receive_message", data);
  });

  

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});