import mongoose from "mongoose";

const entrySchema = new mongoose.Schema({
  habit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true, versionKey: false });

const Entry = mongoose.model('Entry', entrySchema);

export default Entry;