import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { 
    expiresIn: process.env.JWT_EXPIRES_IN || '7d' 
  });
};

export const register = catchAsync(async (req, res, next) => {
    const { username, name, email, password, age, role = 'user' } = req.body;
    
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
        return next(new ErrorHandler('User already exists', 409));
    }

    const user = await User.create({ username, name, email, password, age, role });
    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { user: { id: user._id, username, email, role }, token }
    });
});

export const login = catchAsync(async (req, res, next) => {
    const { identifier, password } = req.body;
    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { username: identifier }]
    });
    
    if (!user || !(await user.comparePassword(password))) {
        return next(new ErrorHandler('Invalid credentials', 401));
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: { user: { id: user._id, username: user.username, role: user.role }, token }
    });
});

export const getProfile = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return next(new ErrorHandler('User not found', 404));

    res.status(200).json({ success: true, data: user });
});

export const logout = catchAsync(async (req, res, next) => {
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });
    res.status(200).json({ success: true, message: 'Logged out successfully' });
});