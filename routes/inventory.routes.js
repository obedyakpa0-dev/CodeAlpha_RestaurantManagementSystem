const express = require("express");
const inventory = require("../controllers/inventory.controller");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, inventory.getInventory);
router.post("/", auth, inventory.addItem);
router.put("/:id", auth, inventory.updateItem);
router.delete("/:id", auth, inventory.deleteItem);

module.exports = router;
