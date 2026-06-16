const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "telegram_bot"
});

connection.connect((err) => {
  if (err) {
    console.log("Error in connection to DB:", err);
    return;
  }
  console.log("connected to DB");
});


module.exports = connection.promise();