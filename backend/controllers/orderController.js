const Order = require("../models/Order");
const Gift = require("../models/Gift");
const GiftPack = require("../models/GiftPack");
const { sendOrderConfirmationEmail } = require("../utils/emailService");

exports.createOrder = async (req, res) => {
  const deductedItems = [];
  let calculatedSubTotal = 0;
  const finalItems = [];

  try {
    for (let item of req.body.items) {
      const Model = item.sku.includes("HPP") ? GiftPack : Gift;

      const product = await Model.findOneAndUpdate(
        {
          _id: item.productId,
          isDeleted: false,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        { new: true },
      );

      if (!product) {
        for (let rollbackItem of deductedItems) {
          const RollbackModel = rollbackItem.sku.includes("HPP")
            ? GiftPack
            : Gift;
          await RollbackModel.findByIdAndUpdate(rollbackItem.productId, {
            $inc: { stock: rollbackItem.quantity },
          });
        }
        return res.status(400).json({
          message: `Rất tiếc! Sản phẩm ${item.name} đã hết hàng, ngưng bán hoặc không đủ số lượng bạn cần.`,
        });
      }

      deductedItems.push({
        productId: item.productId,
        sku: item.sku,
        quantity: item.quantity,
      });

      const actualPrice = product.salePrice
        ? product.salePrice
        : product.originalPrice;
      calculatedSubTotal += actualPrice * item.quantity;

      finalItems.push({
        productId: product._id,
        name: product.name,
        sku: product.sku,
        quantity: item.quantity,
        price: actualPrice,
        image:
          product.images && product.images.length > 0 ? product.images[0] : "",
        onModel: item.sku.includes("HPP") ? "GiftPack" : "Gift",
      });
    }

    const calculatedVatAmount = calculatedSubTotal * 0.08;
    const calculatedTotal = calculatedSubTotal + calculatedVatAmount;

    const orderCount = await Order.countDocuments();
    const orderId = `HB${1000 + orderCount + 1}`;

    const newOrder = new Order({
      ...req.body,
      orderId,
      items: finalItems,
      subTotal: calculatedSubTotal,
      vatAmount: calculatedVatAmount,
      total: calculatedTotal,
    });

    await newOrder.save();

    sendOrderConfirmationEmail(newOrder).catch((err) => {
      console.error("Lỗi khi gửi email xác nhận đơn hàng:", err.message);
    });

    res.status(201).json(newOrder);
  } catch (error) {
    for (let rollbackItem of deductedItems) {
      const RollbackModel = rollbackItem.sku.includes("HPP") ? GiftPack : Gift;
      await RollbackModel.findByIdAndUpdate(rollbackItem.productId, {
        $inc: { stock: rollbackItem.quantity },
      });
    }
    res
      .status(500)
      .json({ message: "Lỗi hệ thống khi tạo đơn hàng: " + error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Không tìm thấy đơn hàng!" });

    if (
      (status === "cancelled" || status === "returned") &&
      order.status !== "cancelled" &&
      order.status !== "returned"
    ) {
      for (let item of order.items) {
        const Model = item.sku.includes("HPP") ? GiftPack : Gift;
        await Model.findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity },
        });
      }
    }

    order.status = status;
    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Không tìm thấy đơn hàng!" });
    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getOrderByOrderId = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order)
      return res.status(404).json({ message: "Không tìm thấy đơn hàng!" });
    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
