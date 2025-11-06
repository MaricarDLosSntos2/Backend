import pool from "./db.js";

export const getAllBooks = async () => {
  const [rows] = await pool.query("SELECT * FROM lms");
  return rows;
};

export const insertBook = async (title, genre, status) => {
  const [result] = await pool.query(
    "INSERT INTO lms(title, genre, status) VALUES(?,?)",
    [title, genre, status]
  );
  return result.insertId;
}

export const updateBook = async (title, genre, status, bookId) =>{
  const [result] = await pool.query(
    "UPDATE lms SET title= ?, genre= ?, status= ? WHERE id= ?",
    [title, genre, status, bookId]
  );
  return result.affectedRows;
}

export const deleteBook = async (bookId) => {
  const [result] = await pool.query(
    "DELETE FROM lms WHERE id= ?", [bookId]
  );
  return result.affectedRows;
}