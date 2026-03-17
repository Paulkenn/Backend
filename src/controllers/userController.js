const { getDB } = require("../config/db");

// GET users
const getUsers = async (req, res) => {
  const db = getDB();
  const users = await db.collection("users").find().toArray();
  res.json(users);
};

// POST user
const createUser = async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const db = getDB();
  await db.collection("users").insertOne({ name });

  res.json({ message: "User added ✅" });
};

module.exports = { getUsers, createUser };