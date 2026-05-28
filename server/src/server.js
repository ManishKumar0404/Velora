require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/error');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const Product = require('./models/Product');
const products = require('./data/products');

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const clientBuildPath = path.resolve(__dirname, '../../client/dist');

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: false
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

const seedProductsIfNeeded = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} starter products`);
  }
};

const startListening = (port, retriesRemaining) =>
  new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      resolve({ server, port });
    });

    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE' && !process.env.PORT && retriesRemaining > 0) {
        resolve(startListening(port + 1, retriesRemaining - 1));
        return;
      }

      reject(error);
    });
  });

const startServer = async () => {
  await connectDB();
  await seedProductsIfNeeded();

  const initialPort = Number(process.env.PORT) || 5000;
  const maxRetries = process.env.PORT ? 0 : 10;
  const { port } = await startListening(initialPort, maxRetries);

  console.log(`Server running on port ${port}`);
};

startServer().catch((error) => {
  console.error('Server failed to start:', error.message);
  process.exit(1);
});
