const express = require('express')
const orders = require('../controllers/orders.controller.js')
const auth = require('../middleware/auth.js')

const router = express.Router();

router.post('/',auth, orders.placeOrder)
router.get('/',auth, orders.getAllOrders)
router.get('/:id',auth, orders.getOrder)
router.put('/:id/status',auth, orders.updateStatus)


module.exports = router;
