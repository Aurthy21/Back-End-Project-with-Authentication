import User from '../models/user.model.js';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

// 1. Get all users (Admin only)
export const getUsers = catchAsync(async (req, res, next) => {
    const users = await User.find().select('-password');
    res.status(200).json({ 
        success: true, 
        data: users 
    });
});

// 2. Get single user
export const getUser = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
        return next(new ErrorHandler('User not found', 404));
    }

    res.status(200).json({ 
        success: true, 
        data: user 
    });
});

// 3. Update user (Self or Admin)
export const updateUser = catchAsync(async (req, res, next) => {
    // Check permissions: Nijer account ba admin chara keu update korte parbe na
    if (req.user._id.toString() !== req.params.id && req.user.role !== 'admin') {
        return next(new ErrorHandler('Unauthorized action. You can only update your own profile.', 403));
    }

    const updatedUser = await User.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true, runValidators: true }
    ).select('-password');
    
    if (!updatedUser) {
        return next(new ErrorHandler('User not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        data: updatedUser 
    });
});

// 4. Delete user (Admin only)
export const deleteUser = catchAsync(async (req, res, next) => {
    // Admin jate nijeke nije delete na kore fele
    if (req.user._id.toString() === req.params.id) {
        return next(new ErrorHandler('You cannot delete your own admin account', 400));
    }

    const deletedUser = await User.findByIdAndDelete(req.params.id);
    
    if (!deletedUser) {
        return next(new ErrorHandler('User not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        message: 'User deleted successfully' 
    });
});