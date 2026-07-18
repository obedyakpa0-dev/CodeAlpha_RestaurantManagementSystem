const db = require('../config/db');


const getMenu = async (req, res) => {
    try {
        const data = await db.query(
            'SELECT * FROM menu_items ORDER BY category'
        )
        res.status(200).json({ data: data.rows });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' })
        }
}


const getMenuById = async (req, res) => {
    try {
        const { id } =req.params;
        const data = await db.query(
            'SELECT * FROM menu_items WHERE id =$1',
            [id]
        )
        if (!data.rows.length) {
            return res.status(404).json({ message: 'Menu item not found' });
        }
        res.status(200).json({ data: data.rows[0] });
    } catch (error) {
         res.status(500).json({message:  'Server Error'})
    }
}

const addItemToMenu = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        const data = await db.query(
          // Fields: name, description, price, category
            "INSERT INTO menu_items (name, description, price, category) VALUES ($1,$2,$3,$4) RETURNING *",
            [name, description, price,  category]
        );
        res.status(201).json({ message: 'Item Added To Menu', data: data.rows });
    } catch (error) {
        res.status(500).json({message:  'Server Error'})
    }
}

const updateMenu = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        const { id } = req.params;
        const data = await db.query(
          "UPDATE menu_items SET name=$1, description=$2, price=$3, category=$4, available=$5 WHERE id=$6 RETURNING *",
          [name, description, price, category, true, id],
        );
        res.status(200).json({ message: 'Menu Item Updated Successfully', data: data.rows[0] });
    } catch (error) {
         res.status(500).json({message:  'Server Error'})
    }
}

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const data =await db.query("DELETE FROM menu_items WHERE id = $1", [id]);
    res.status(200).json({ message: "Menu Item Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  getMenu,
  getMenuById,
  addItemToMenu,
  updateMenu,
  deleteItem,
};
