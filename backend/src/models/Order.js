import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      qty: { type: Number, required: true },
      price: { type: Number, required: true },
    }
  ],
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["Pending", "Paid", "Shipped", "Completed", "Cancelled"], default: "Pending" },
  paymentMethod: { type: String, enum: ["QPay"], default: "QPay" },
  paymentStatus: { type: String, enum: ["Unpaid", "Paid"], default: "Unpaid" },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
