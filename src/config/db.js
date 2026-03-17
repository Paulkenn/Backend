require("dotenv").config();

const { MongoClient } = require("mongodb");

const username = process.env.DB_USER;
const password = encodeURIComponent(process.env.DB_PASS);
const dbName = process.env.DB_NAME;

const uri = `mongodb+srv://${username}:${password}@cluster0.cquu9xo.mongodb.net/${dbName}`;

const client = new MongoClient(uri);

let db;

async function connectDB() {
  await client.connect();
  db = client.db(dbName);
  console.log("MongoDB connected ✅");
}

function getDB() {
  return db;
}

module.exports = { connectDB, getDB };