const express = require('express')
const menus = require('../controllers/menus.controller')
const auth = require('../middleware/auth');

const router = express.Router();


router.get('/', menus.getMenu);
router.get('/:id', menus.getMenuById);
router.post('/', auth, menus.addItemToMenu);
router.put('/:id', auth, menus.updateMenu);
router.delete('/:id', auth, menus.deleteItem);


module.exports = router;