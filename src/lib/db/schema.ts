import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  requestorName: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 30,
  },
  itemRequested: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
  },
  createdDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  lastEditedDate: {
    type: Date,
    required: false,
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'completed', 'approved', 'rejected'],
    default: 'pending',
  },
});

export const Request = mongoose.models.Request || mongoose.model('Request', requestSchema);