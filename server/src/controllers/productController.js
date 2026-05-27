const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

const getProducts = asyncHandler(async (req, res) => {
  const { search = '', category = '', featured = '' } = req.query;
  const query = {};

  if (search.trim()) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } }
    ];
  }

  if (category.trim()) {
    query.category = category;
  }

  if (featured === 'true') {
    query.featured = true;
  }

  const products = await Product.find(query).sort({ featured: -1, createdAt: -1 });
  res.json({ products });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ product });
});

module.exports = {
  getProducts,
  getProductById
};
