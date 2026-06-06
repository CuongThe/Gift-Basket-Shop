const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/orders", orderController.createOrder);

router.get("/orders/track/:orderId", orderController.getOrderByOrderId);

router.get("/orders", authMiddleware, orderController.getAllOrders);
router.get("/orders/:id", authMiddleware, orderController.getOrderById);
router.patch("/orders/:id/status", authMiddleware, orderController.updateOrderStatus);

module.exports = router;