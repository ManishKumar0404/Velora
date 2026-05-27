require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const products = require('./data/products');

const seedProducts = async () => {
  await connectDB();

  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } else {
    console.log(`Skipped seeding because ${count} products already exist`);
  }

  process.exit(0);
};

seedProducts().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
