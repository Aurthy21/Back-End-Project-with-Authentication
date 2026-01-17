import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Rating required'],
    min: [1, 'Min 1 star'],
    max: [5, 'Max 5 stars']
  },
  message: {
    type: String,
    required: [true, 'Message required'],
    trim: true,
    minlength: [10, 'Min 10 chars'],
    maxlength: [500, 'Max 500 chars']
  },
  images: [String], // Review images
  isApproved: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
feedbackSchema.index({ user: 1, product: 1 });
feedbackSchema.index({ product: 1, rating: 1 });
feedbackSchema.index({ isApproved: 1 });

export default mongoose.model('Feedback', feedbackSchema);
