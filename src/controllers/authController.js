const { getDB } = require("../config/db");

// SIGNUP
const signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const db = getDB();

    // check if user already exists
    const existingUser = await db.collection("users").findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
//  /
    // store user
    const result = await db.collection("users").insertOne({
      email,
      password, // ⚠️ plain (we’ll hash next)
    });

    res.json({
      message: "Signup successful",
      user: {
        _id: result.insertedId,
        email,
      },
    });

  } catch (err) {
    res.status(500).json({ message: "Signup failed" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const db = getDB();

    const user = await db.collection("users").findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      user: {
        _id: user._id,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

module.exports = { signup, login };