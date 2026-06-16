const db = require("../configs/db");

const createTable = async () => {
  query = `create table users(
    id int unsigned NOT null PRIMARY KEY AUTO_INCREMENT,
    chat_id varchar(30) not null UNIQUE,
    first_name varchar(30) not null,
    username varchar(30) ,
    motor ENUM("google","yandex","microsoft") not null
    )`
  await db.query(query);
}
createTable();