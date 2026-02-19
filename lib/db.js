import mysql from "mysql2/promise";

let db;

if (process.env.NODE_ENV === "production") {
  db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",        // तुझा mysql password
    database: "nagthane",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
} else {
  if (!global.db) {
    global.db = mysql.createPool({
      host: "localhost",
      user: "root",
      password: "",        // तुझा mysql password
      database: "nagthane",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
  }
  db = global.db;
}

export default db;
