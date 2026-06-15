import app from "./app";
import pool from "./config/db";

const PORT = 3000;

const startServer = async () => {
  try {
    const conn = await pool.getConnection();

    console.log("✅ Database Connected");

    conn.release();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database Connection Failed", error);
  }
};

startServer();