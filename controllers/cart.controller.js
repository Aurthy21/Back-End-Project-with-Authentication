import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

// 1. Fetch User Cart
export const getUserCart = catchAsync(async (req, res, next) => {
    let cart = await Cart.findOne({ userId: req.user._id })
        .populate('items.productId', 'name price imageUrl stock');
    
    if (!cart) {
        cart = new Cart({ userId: req.user._id, items: [] });
        await cart.save();
    }
    res.status(200).json({ success: true, data: cart });
});

// 2. Add Item to Cart
export const addToCart = catchAsync(async (req, res, next) => {
    const { productId, quantity = 1 } = req.body;
    
    // Product check kora
    const product = await Product.findById(productId);
    if (!product) return next(new ErrorHandler('Product not found', 404));

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) cart = new Cart({ userId: req.user._id, items: [] });

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    
    if (itemIndex > -1) {
        cart.items[itemIndex].quantity += Number(quantity);
    } else {
        cart.items.push({ productId, quantity, price: product.price });
    }

    await cart.save();
    res.status(200).json({ success: true, data: cart });
});

// 3. Update Item Quantity
export const updateCartItem = catchAsync(async (req, res, next) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity === undefined) return next(new ErrorHandler('Quantity is required', 400));

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return next(new ErrorHandler('Cart not found', 404));

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex === -1) return next(new ErrorHandler('Item not in cart', 404));
    
    cart.items[itemIndex].quantity = Number(quantity);
    await cart.save(); 
    
    res.status(200).json({ success: true, data: cart });
});

// 4. Remove Single Item
export const removeFromCart = catchAsync(async (req, res, next) => {
    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return next(new ErrorHandler('Cart not found', 404));

    cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
    await cart.save();
    
    res.status(200).json({ success: true, data: cart });
});

// 5. Clear Entire Cart
export const clearCart = catchAsync(async (req, res, next) => {
    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return next(new ErrorHandler('Cart not found', 404));

    cart.items = [];
    await cart.save();
    
    res.status(200).json({ success: true, message: 'Cart cleared', data: cart });
});