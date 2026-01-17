import Product from '../models/product.model.js';
import catchAsync from '../middleware/catchAsync.js'; // Import catchAsync
import ErrorHandler from '../utils/errorHandler.js'; // Import ErrorHandler

// 1. Get All Products (Advanced Filtering, Sorting & Pagination)
export const getProducts = catchAsync(async (req, res, next) => {
    const {
        search,
        category,
        minPrice,
        maxPrice,
        inStock,
        sort,
        page = 1,
        limit = 12
    } = req.query;

    const query = {};

    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (inStock === 'true') {
        query.stock = { $gt: 0 };
        query.isAvailable = true;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_low') sortOption = { price: 1 };
    else if (sort === 'price_high') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { 'ratings.rating': -1 };
    else if (sort === 'sold') sortOption = { soldCount: -1 };

    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(query)
        .populate('category', 'name')
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.status(200).json({
        success: true,
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
        data: products
    });
});

// 2. Create Product (Direct Image Links)
export const createProduct = catchAsync(async (req, res, next) => {
    // try-catch charai direct save
    const product = new Product(req.body); 
    await product.save();
    
    res.status(201).json({ 
        success: true, 
        message: "Product created successfully!",
        data: product 
    });
});

// 3. Get Single Product
export const getProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findById(req.params.id).populate('category', 'name');
    
    if (!product) {
        // next-e error pathiye dilei hobe
        return next(new ErrorHandler('Product not found', 404));
    }
    
    res.status(200).json({ success: true, data: product });
});

// 4. Update Product
export const updateProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true, runValidators: true }
    );
    
    if (!product) {
        return next(new ErrorHandler('Product not found', 404));
    }
    
    res.status(200).json({ success: true, data: product });
});

// 5. Delete Product
export const deleteProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
        return next(new ErrorHandler('Product not found', 404));
    }
    
    res.status(200).json({ success: true, message: 'Product deleted successfully' });
});