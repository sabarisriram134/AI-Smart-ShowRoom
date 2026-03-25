const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer'
  },
  customer_name: {
    type: String
  },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle'
  },
  vehicle_info: {
    type: String
  },
  sale_price: {
    type: Number,
    required: true, // Note: Sale price is stored in Indian Rupees (INR)
  },
  payment_method: {
    type: String,
    enum: ['cash', 'finance', 'lease', 'card'],
    default: 'finance'
  },
  down_payment: {
    type: Number,
    default: 0
  },
  financing_terms: {
    duration_months: Number,
    interest_rate: Number,
    monthly_payment: Number
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending'
  },
  salesperson: {
    type: String
  },
  sale_date: {
    type: Date,
    default: Date.now
  },
  delivery_date: {
    type: Date
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Sale', saleSchema);
