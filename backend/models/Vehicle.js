const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    registrationNumber: { type: String, required: true, unique: true },
    loadCapacity: { type: Number, required: true },
    odometer: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['available', 'assigned', 'in_shop', 'inactive'],
      default: 'available',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
