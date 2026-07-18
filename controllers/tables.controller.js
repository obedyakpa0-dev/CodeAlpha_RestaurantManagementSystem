const db = require("../config/db");

const getTables = async (req, res) => {
  try {
    const data = await db.query(
      "SELECT * FROM restaurant_tables ORDER BY number",
    );
    res.status(200).json({ data: data.rows });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getTableById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await db.query(
      "SELECT * FROM restaurant_tables WHERE id = $1",
      [id],
    );
    if (!data.rows[0])
      return res.status(404).json({ message: "Table not found" });
    res.status(200).json({ data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const createTable = async (req, res) => {
  try {
    const { number, capacity } = req.body;
    const data = await db.query(
      "INSERT INTO restaurant_tables (number, capacity) VALUES ($1, $2) RETURNING *",
      [number, capacity],
    );
    res.status(201).json({ message: "Table created", data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateTable = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, capacity } = req.body;
    const data = await db.query(
      "UPDATE restaurant_tables SET status = $1, capacity = $2 WHERE id = $3 RETURNING *",
      [status, capacity, id],
    );
    if (!data.rows[0])
      return res.status(404).json({ message: "Table not found" });
    res.status(200).json({ message: "Table updated", data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteTable = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM restaurant_tables WHERE id = $1", [id]);
    res.status(200).json({ message: "Table deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  getTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable,
};
