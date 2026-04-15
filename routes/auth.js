
const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Signup
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hash],
    (err) => {
      if (err) return res.send(err);
      res.send("User registered");
    }
  );
});

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    async (err, result) => {
      if (result.length === 0) return res.send("User not found");

      const valid = await bcrypt.compare(password, result[0].password);

      if (!valid) return res.send("Wrong password");

      const token = jwt.sign({ id: result[0].id }, "secret");

      res.json({ token });
    }
  );
});

module.exports = router;