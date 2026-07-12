const mongoose = require('mongoose');

const expenseLogSchema = new mongoose.Schema(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip' },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
    type: { type: String, enum: ['fuel', 'toll', 'repair', 'other'], required: true },
    amount: { type: Number, required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ExpenseLog', expenseLogSchema);
