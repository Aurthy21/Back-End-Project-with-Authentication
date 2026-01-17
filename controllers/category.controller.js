import Category from '../models/category.model.js';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

// 1. Get all active categories
export const getCategories = catchAsync(async (req, res, next) => {
    const categories = await Category.find({ isActive: true });
    res.status(200).json({ 
        success: true, 
        data: categories 
    });
});

// 2. Get single category
export const getCategory = catchAsync(async (req, res, next) => {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
        return next(new ErrorHandler('Category not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        data: category 
    });
});

// 3. Create category (Admin Only)
export const createCategory = catchAsync(async (req, res, next) => {
    const { name } = req.body;
    
    const existing = await Category.findOne({ name });
    if (existing) {
        return next(new ErrorHandler('Category already exists', 400));
    }
    
    const category = new Category(req.body);
    await category.save();
    
    res.status(201).json({ 
        success: true, 
        data: category 
    });
});

// 4. Update category (Admin Only)
export const updateCategory = catchAsync(async (req, res, next) => {
    const category = await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    
    if (!category) {
        return next(new ErrorHandler('Category not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        data: category 
    });
});

// 5. Delete category (Admin Only)
export const deleteCategory = catchAsync(async (req, res, next) => {
    const category = await Category.findByIdAndDelete(req.params.id);
    
    if (!category) {
        return next(new ErrorHandler('Category not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        message: 'Category deleted successfully' 
    });
});