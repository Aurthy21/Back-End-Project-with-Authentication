import Feedback from '../models/feedback.model.js';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

// 1. Get all feedbacks
export const getFeedbacks = catchAsync(async (req, res, next) => {
    const feedbacks = await Feedback.find()
        .populate('user', 'name username email')
        .sort({ createdAt: -1 });
    
    res.status(200).json({ 
        success: true, 
        data: feedbacks 
    });
});

// 2. Get single feedback
export const getFeedback = catchAsync(async (req, res, next) => {
    const feedback = await Feedback.findById(req.params.id)
        .populate('user', 'name username email');
    
    if (!feedback) {
        return next(new ErrorHandler('Feedback not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        data: feedback 
    });
});

// 3. Create feedback
export const createFeedback = catchAsync(async (req, res, next) => {
    const feedbackData = { ...req.body, user: req.user._id };
    const feedback = new Feedback(feedbackData);
    await feedback.save();
    
    res.status(201).json({ 
        success: true, 
        data: feedback 
    });
});

// 4. Update feedback (Only the owner can update)
export const updateFeedback = catchAsync(async (req, res, next) => {
    const feedback = await Feedback.findOneAndUpdate(
        { _id: req.params.id, user: req.user._id },
        req.body,
        { new: true, runValidators: true }
    );
    
    if (!feedback) {
        return next(new ErrorHandler('Feedback not found or unauthorized', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        data: feedback 
    });
});

// 5. Delete feedback (Only the owner can delete)
export const deleteFeedback = catchAsync(async (req, res, next) => {
    const feedback = await Feedback.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id
    });
    
    if (!feedback) {
        return next(new ErrorHandler('Feedback not found or unauthorized', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        message: 'Feedback deleted successfully' 
    });
});