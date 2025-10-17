import express from "express";
import { createOrder, getOrders, updateOrderStatus } from "../controllers/orderController.js";

const router = express.Router();

// Create order from user's cart
router.post("/:userId", createOrder);

// Get user's orders
router.get("/:userId", getOrders);

// Update order status (Admin)
router.put("/status/:orderId", updateOrderStatus);

export default router;
