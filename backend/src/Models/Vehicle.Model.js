const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['EV', 'Hybrid', 'Sedan', 'SUV', 'Sports'],
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0, // Note: Price is stored in Indian Rupees (INR)
  },
  specifications: {
    range: String,
    speed: String,
    acceleration: String,
    charging_time: String,
    motor_power: String,
    level: Number
  },
  features: [{
    type: String
  }],
  images: [{
    type: String
  }],
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'reserved', 'discontinued'],
    default: 'available'
  },
  category: {
    type: String,
    enum: ['standard', 'premium', 'luxury'],
    default: 'standard'
  },
  sales_count: {
    type: Number,
    default: 0
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for search
vehicleSchema.index({ name: 'text', model: 'text', type: 'text' });

module.exports = mongoose.model('Vehicle', vehicleSchema);
