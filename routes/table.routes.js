const express = require("express");
const tables = require("../controllers/tables.controller");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", tables.getTables);
router.get("/:id", tables.getTableById);
router.post("/", auth, tables.createTable);
router.put("/:id", auth, tables.updateTable);
router.delete("/:id", auth, tables.deleteTable);

module.exports = router;
