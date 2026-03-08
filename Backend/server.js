const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// load environment variables from .env in root
dotenv.config();

// create app
const app = express();

// middleware
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// database connection (optional)
const connectDB = require('./config/database');
connectDB().catch(err => {
  console.error('Failed to connect to database:', err.message);
});

// routes
app.get('/', (req, res) => res.json({ message: 'API Information' }));
app.use('/auth', require('./routes/authRoutes'));
app.use('/products', require('./routes/productRoutes'));

// error handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
