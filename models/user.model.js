import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema({
  street: { type: String, trim: true },
  city: { type: String, trim: true },
  state: { type: String, trim: true },
  postalCode: { type: String, trim: true },
  country: { type: String, default: 'Bangladesh' }
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username required'],
    unique: true,
    trim: true,
    lowercase: true,
    minlength: [3, 'Min 3 chars'],
    maxlength: [30, 'Max 30 chars'],
    match: [/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, underscores']
  },
  name: { type: String, required: [true, 'Name required'], trim: true, maxlength: 50 },
  email: {
    type: String,
    required: [true, 'Email required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email']
  },
  age: { type: Number, required: [true, 'Age required'], min: [13, 'Min age 13'] },
  password: { type: String, required: [true, 'Password required'], minlength: [6, 'Min 6 chars'] },
  address: addressSchema,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isActive: { type: Boolean, default: true },
  avatar: { type: String, default: '' }
}, { timestamps: true });

// FIX: No 'next' parameter. Mongoose handles async throws automatically
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// FIX: Prevent OverwriteModelError
const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;