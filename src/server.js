const app = require("./app");
const { connectDB } = require("./config/db");

async function startServer() {
  try {
    await connectDB();

    app.listen(5001, () => {
      console.log("Server running on port 5001");
    });

  } catch (error) {
    console.error(error);
  }
}

startServer();