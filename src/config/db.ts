import mariadb from "mariadb";
import dotenv from "dotenv";

dotenv.config();

const pool = mariadb.createPool({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "Deepak@2004",
  database: "student_db",
  connectionLimit: 5,
});

export default pool;