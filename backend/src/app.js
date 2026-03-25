const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

// ⚠️ IMPORTANT: All prices and financial amounts in this API are in Indian Rupees (INR)
// Currency: ₹ (Rupee)

// Import routes
const authRoutes = require('./Routes/auth.routes');
const salesRoutes = require('./Routes/sales.routes');
const serviceRoutes = require('./Routes/service.routes');
const ticketRoutes = require('./Routes/ticket.routes');
const aiRoutes = require('./Routes/AI.Routes');
const vehicleRoutes = require('./Routes/vehicle.routes');

const app = express();

// ============= MIDDLEWARE =============
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// ============= ROUTES =============
app.get('/', (req, res) => {
  res.json({
    message: '🚗 AI Smart Showroom API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      sales: '/api/sales',
      service: '/api/service',
      tickets: '/api/tickets',
      ai: '/api/ai'
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/service', serviceRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/vehicles', vehicleRoutes);

// ============= ERROR HANDLING =============
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

module.exports = app;
