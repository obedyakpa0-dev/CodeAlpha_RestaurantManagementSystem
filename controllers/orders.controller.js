const db = require("../config/db");

// Place a new order
const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { table_id, items } = req.body;
    // items = [{ menu_item_id: 1, quantity: 2 }, ...]

    // 1. Create the order
    const order = await db.query(
      "INSERT INTO orders (user_id, table_id) VALUES ($1, $2) RETURNING *",
      [userId, table_id],
    );
    const orderId = order.rows[0].id;

    // 2. Insert each item and calculate total
    let total = 0;
    for (const item of items) {
      const menuItem = await db.query(
        "SELECT price FROM menu_items WHERE id = $1",
        [item.menu_item_id],
      );
      const price = menuItem.rows[0].price;
      total += price * item.quantity;

      await db.query(
        "INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES ($1,$2,$3,$4)",
        [orderId, item.menu_item_id, item.quantity, price],
      );
    }

    // 3. Update total on the order
    const updated = await db.query(
      "UPDATE orders SET total = $1 WHERE id = $2 RETURNING *",
      [total, orderId],
    );

    res.status(201).json({ message: "Order placed", data: updated.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all orders for logged in user
const getAllOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = await db.query(
      "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
      [userId],
    );
    res.status(200).json({ data: data.rows });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get single order with items
const getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await db.query(
      "SELECT * FROM orders WHERE id = $1 AND user_id = $2",
      [id, userId],
    );
    if (!order.rows[0])
      return res.status(404).json({ message: "Order not found" });

    const items = await db.query(
      "SELECT oi.*, mi.name FROM order_items oi JOIN menu_items mi ON oi.menu_item_id = mi.id WHERE oi.order_id = $1",
      [id],
    );

    res.status(200).json({ order: order.rows[0], items: items.rows });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Update order status
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const data = await db.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id],
    );
    if (!data.rows[0])
      return res.status(404).json({ message: "Order not found" });

    res
      .status(200)
      .json({ message: "Order status updated", data: data.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { placeOrder, getAllOrders, getOrder, updateStatus };
