import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create unique index for department within a faculty
departmentSchema.index({ name: 1, faculty: 1 }, { unique: true });

export default mongoose.model('Department', departmentSchema);
