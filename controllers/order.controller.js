import Order from '../models/order.model.js';
import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';
import catchAsync from '../middleware/catchAsync.js';
import ErrorHandler from '../utils/errorHandler.js';

// 1. Create New Order
export const createOrder = catchAsync(async (req, res, next) => {
    const { items } = req.body;

    // Stock Check Logic
    for (const item of items) {
        const product = await Product.findById(item.productId);
        if (!product) return next(new ErrorHandler(`Product ${item.productId} not found`, 404));
        if (product.stock < item.quantity) {
            return next(new ErrorHandler(`Stock out! ${product.name} has only ${product.stock} items`, 400));
        }
    }

    const order = new Order({ ...req.body, userId: req.user._id });
    await order.save();

    // Update Stock & Sold Count
    const updatePromises = items.map(item => 
        Product.findByIdAndUpdate(item.productId, { 
            $inc: { stock: -item.quantity, soldCount: item.quantity } 
        })
    );
    await Promise.all(updatePromises);

    // Clear User's Cart after order
    await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [], totalPrice: 0 });

    res.status(201).json({ success: true, data: order });
});

// 2. Get All Orders (Admin sees all, User sees theirs)
export const getOrders = catchAsync(async (req, res, next) => {
    const { status, page = 1, limit = 10 } = req.query;
    
    // Filter logic
    const query = req.user.role !== 'admin' ? { userId: req.user._id } : {};
    if (status) query.orderStatus = status;

    const orders = await Order.find(query)
        .populate('items.productId', 'name price')
        .populate('userId', 'name email')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit));

    const total = await Order.countDocuments(query);

    res.status(200).json({ 
        success: true, 
        total,
        pages: Math.ceil(total / limit),
        data: orders 
    });
});

// 3. Get Single Order Details
export const getOrder = catchAsync(async (req, res, next) => {
    const order = await Order.findById(req.params.id)
        .populate('items.productId', 'name price')
        .populate('userId', 'name email');

    if (!order) return next(new ErrorHandler('Order not found', 404));

    // Security: Only admin or owner can see
    if (req.user.role !== 'admin' && order.userId._id.toString() !== req.user._id.toString()) {
        return next(new ErrorHandler('Unauthorized access to this order', 403));
    }

    res.status(200).json({ success: true, data: order });
});

// 4. Update Order Status (Admin Only)
export const updateOrderStatus = catchAsync(async (req, res, next) => {
    const { orderStatus } = req.body;
    
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { new: true, runValidators: true }
    );

    if (!order) return next(new ErrorHandler('Order not found', 404));

    res.status(200).json({ success: true, message: `Order status updated to ${orderStatus}`, data: order });
});

// 5. Delete Order (Admin only)
export const deleteOrder = catchAsync(async (req, res, next) => {
    const order = await Order.findByIdAndDelete(req.params.id);
    
    if (!order) {
        return next(new ErrorHandler('Order not found', 404));
    }
    
    res.status(200).json({ 
        success: true, 
        message: 'Order deleted successfully' 
    });
});