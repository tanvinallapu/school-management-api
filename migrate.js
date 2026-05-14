require("dotenv").config();
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
  // Aiven requires SSL, so we enable it. 
  // It won't hurt other providers that support it.
  ssl: {
    rejectUnauthorized: false
  }
});

connection.connect((err) => {
  if (err) {
    console.error("Failed to connect to the database:", err.message);
    process.exit(1);
  }
  
  console.log("Connected to the database. Running migrations...");

  const sqlFilePath = path.join(__dirname, "init.sql");
  const sqlQuery = fs.readFileSync(sqlFilePath, { encoding: "utf-8" });

  connection.query(sqlQuery, (err, results) => {
    if (err) {
      console.error("Migration failed:", err.message);
    } else {
      console.log("Migration successful! 'schools' table is ready.");
    }
    
    connection.end();
    process.exit(0);
  });
});
