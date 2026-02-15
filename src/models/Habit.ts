import mongoose from "mongoose";

const habitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: false
  },
  color: {
    type: String,
    default: '#22c55e'
  },
  frequency: {
    type: String,
    default: 'daily',
  },
  streak: {
    type: Number,
    default: 0
  },
}, { timestamps: true, versionKey: false });

const Habit = mongoose.model('Habit', habitSchema);

export default Habit;