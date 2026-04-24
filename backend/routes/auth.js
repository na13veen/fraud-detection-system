const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {
  const user = { id: 1, username: "admin" };
  const token = jwt.sign(user, "secretkey");
  res.json({ token });
});

module.exports = router;
