const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Tiger",
  database: "chat_app",
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("MySQL Connected");
});

module.exports = db;