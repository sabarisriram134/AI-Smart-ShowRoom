const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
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
  token_number: {
    type: String,
    required: true,
    unique: true
  },
  service_type: {
    type: String,
    enum: ['maintenance', 'repair', 'inspection', 'test_drive', 'breakdown'],
    required: true
  },
  issue_description: {
    type: String
  },
  issue_severity: {
    type: String,
    enum: ['critical', 'high', 'medium', 'low'],
    default: 'medium'
  },
  priority_score: {
    type: Number,
    default: 0.5
  },
  priority_level: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  scheduled_date: {
    type: Date,
    required: true
  },
  scheduled_time: {
    type: String
  },
  queue_position: {
    type: Number
  },
  estimated_wait_minutes: {
    type: Number
  },
  assigned_technician: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  completed_at: {
    type: Date
  }
}, {
  timestamps: true
});

// Generate token number
serviceRequestSchema.pre('save', async function (next) {
  if (!this.token_number) {
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const random = Math.floor(1000 + Math.random() * 9000);
    this.token_number = `TKN-${date}-${random}`;
  }
  next();
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
