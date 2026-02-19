import mysql from "mysql2/promise";

/**
 * Create a single reusable MySQL connection pool
 * Use global variable to prevent multiple pools during hot reloading (development)
 */

let pool;

if (!global._mysqlPool) {
  global._mysqlPool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
    waitForConnections: true,
    connectionLimit: 20, // Increased limit slightly for parallel queries
    queueLimit: 0,
  });
}

pool = global._mysqlPool;

export default pool;
