const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  preferences: {
    budget_min: Number,
    budget_max: Number,
    preferred_type: String,
    usage_pattern: String,
    features: [String]
  },
  purchase_history: [{
    vehicle_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle'
    },
    purchase_date: Date,
    amount: Number
  }],
  service_history: [{
    service_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceRequest'
    },
    date: Date
  }],
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Customer', customerSchema);
