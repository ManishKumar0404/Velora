const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');

const buildOrderItems = async (items = []) => {
  const productIds = items.map((item) => item.product || item._id || item.id).filter(Boolean);
  const products = await Product.find({ _id: { $in: productIds } });

  return items.map((item) => {
    const productId = item.product || item._id || item.id;
    const product = products.find((entry) => entry._id.toString() === productId.toString());

    if (!product) {
      throw new Error(`Product ${productId} not found`);
    }

    const quantity = Math.max(1, Number(item.quantity || 1));

    return {
      product: product._id,
      name: product.title,
      image: product.image,
      price: product.price,
      quantity
    };
  });
};

const calculatePrices = (items) => {
  const itemsPrice = Number(items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2));
  const shippingPrice = itemsPrice > 0 ? 8 : 0;
  const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};

const createOrder = asyncHandler(async (req, res) => {
  const { items = [], shippingAddress = {}, paymentMethod = 'card' } = req.body;

  if (!items.length) {
    res.status(400);
    throw new Error('Order must include at least one item');
  }

  if (!shippingAddress.fullName || !shippingAddress.addressLine1 || !shippingAddress.city || !shippingAddress.postalCode) {
    res.status(400);
    throw new Error('A complete shipping address is required');
  }

  const normalizedItems = await buildOrderItems(items);
  const prices = calculatePrices(normalizedItems);

  const order = await Order.create({
    user: req.user._id,
    items: normalizedItems,
    shippingAddress,
    paymentMethod,
    ...prices,
    isPaid: paymentMethod === 'card',
    paidAt: paymentMethod === 'card' ? new Date() : undefined,
    status: paymentMethod === 'card' ? 'paid' : 'processing',
    paymentResult: paymentMethod === 'card'
      ? {
          id: `demo-${Date.now()}`,
          status: 'succeeded',
          update_time: new Date().toISOString()
        }
      : {
          status: 'pending'
        }
  });

  res.status(201).json({ order });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById
};
