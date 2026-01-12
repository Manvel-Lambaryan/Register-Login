const express = require("express");
const { v4: uuid } = require("uuid");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { readJson, writeJson } = require("../utils/json");
require("dotenv").config();

const router = express.Router();
const PATH = "./data/users.json";
const JWT_SECRET = process.env.API_KEY;

router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  const data = readJson(PATH);
  const users = data.users;

  if (!username || !email || !password)
    return res.status(400).json({ message: "Invalid Data" });

  const existsEmail = users.find((e) => e.email === email);
  const existsUsername = users.find((u) => u.username === username);

  if (existsEmail || existsUsername)
    return res
      .status(400)
      .json({ message: "Email or username already exists..." });

  const passHash = await bcrypt.hash(password, 10);

  const newUser = {
    id: uuid(),
    username,
    email,
    passHash,
    role: "customer",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJson(PATH, data);

  res.status(201).json({ message: "User registered successfully..." });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const data = readJson(PATH);
  const users = data.users;

  const findUser = users.find((u) => u.username === username);
  if (!findUser) return res.status(404).json({ error: "User not found..." });

  const isMatch = await bcrypt.compare(password, findUser.passHash);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid Credentials..." });

  const token = jwt.sign({ id: findUser.id, role: findUser.role }, JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({ token });
});

module.exports = router;
