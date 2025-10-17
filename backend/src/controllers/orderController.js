import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

// Create Order from Cart
export const createOrder = async (req, res) => {
  const { userId } = req.params;
  try {
    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    const items = cart.items.map(i => ({
      productId: i.productId._id,
      qty: i.qty,
      price: i.productId.price,
    }));

    const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

    const order = await Order.create({
      userId,
      items,
      totalPrice,
      status: "Pending",
      paymentMethod: "QPay",
      paymentStatus: "Unpaid",
    });

    // Optionally clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user's orders
export const getOrders = async (req, res) => {
  const { userId } = req.params;
  try {
    const orders = await Order.find({ userId }).populate("items.productId");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update order status (Admin)
export const updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status, paymentStatus } = req.body;
  try {
    const order = await Order.findByIdAndUpdate(orderId, { status, paymentStatus }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
