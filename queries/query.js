const db = require("../configs/db");

exports.addUser = async (id, name, username, motor = "google") => {
  const query = `INSERT INTO users VALUES 
  (null,?,?,?,?)`
  const { result } = await db.query(query, [id, name, username, motor]);
  return result
}

exports.hasUser = async (id) => {
  const query = `SELECT COUNT(*) AS count FROM users WHERE chat_id=?`;
  const result = await db.query(query, [id]);
  return result[0][0].count;
}

exports.changeMotor = async (id, motor = "google") => {
  const query = `UPDATE users SET motor=? WHERE chat_id=?`;
  const result = await db.query(query, [motor, id]);
  return result[0].changedRows;
}

exports.getMotor = async (id) => {
  const query = `SELECT motor FROM users WHERE chat_id=?`
  const result = await db.query(query, [id]);
  return result[0][0].motor;
}
