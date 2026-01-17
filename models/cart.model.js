import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true }
});

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [cartItemSchema],
  totalPrice: { type: Number, default: 0 }
}, { timestamps: true });

// Middleware to calculate that 6000 total
// NO 'next' parameter allowed here in async hooks!
cartSchema.pre('save', async function() {
  if (this.items && this.items.length > 0) {
    this.totalPrice = this.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
  } else {
    this.totalPrice = 0;
  }
});

const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);
export default Cart;