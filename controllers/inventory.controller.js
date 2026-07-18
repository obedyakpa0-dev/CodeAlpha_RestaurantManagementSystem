const db = require("../config/db");

const getInventory = async (req, res) => {
  try {
    const data = await db.query("SELECT * FROM inventory ORDER BY name");
    res.status(200).json({ data: data.rows });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const addItem = async (req, res) => {
  try {
    const { name, quantity, unit, alert_level } = req.body;
    const data = await db.query(
      "INSERT INTO inventory (name, quantity, unit, alert_level) VALUES ($1,$2,$3,$4) RETURNING *",
      [name, quantity, unit, alert_level],
    );
    res.status(201).json({ message: "Item added", data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, alert_level } = req.body;
    const data = await db.query(
      "UPDATE inventory SET quantity = $1, alert_level = $2, updated_at = NOW() WHERE id = $3 RETURNING *",
      [quantity, alert_level, id],
    );
    if (!data.rows[0])
      return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ message: "Item updated", data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM inventory WHERE id = $1", [id]);
    res.status(200).json({ message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getInventory, addItem, updateItem, deleteItem };
