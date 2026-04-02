import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  abstract: {
    type: String,
    required: true
  },
  supervisor: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true,
    default: 2026
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  feedback: String,
  fileOriginalName: String,
  fileUrl: String,
  fileSize: Number,
  fileType: String,
  downloadCount: {
    type: Number,
    default: 0
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: Date,
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
projectSchema.index({ student: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ faculty: 1, department: 1 });
projectSchema.index({ year: 1 });
projectSchema.index({ title: 'text', abstract: 'text' });

export default mongoose.model('Project', projectSchema);
