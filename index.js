import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { authLimiter } from "./middleware/rateLimit.js";

// Import Routers
import authRoutes from "./routers/auth.router.js";
import userRoutes from "./routers/user.router.js";
import categoryRoutes from "./routers/category.router.js";
import productRoutes from "./routers/product.router.js";
import orderRoutes from "./routers/order.router.js";
import cartRoutes from "./routers/cart.router.js";
import feedbackRoutes from "./routers/feedback.router.js";

dotenv.config();
const app = express();

// --- 1. Global Middleware ---
app.use(helmet());
app.use(cors({ 
  origin: process.env.CORS_ORIGIN || "http://localhost:5173", 
  credentials: true 
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// --- 2. Home Route ---
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Ecommerce API is running",
    environment: process.env.NODE_ENV || "development"
  });
});

// --- 3. API Routes ---
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/feedback", feedbackRoutes);

// --- 4. Fixed Global Error Handler  ---
app.use((err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  console.error(`Error: ${message}`);

  // MongoDB wrong ID error (CastError)
  if (err.name === "CastError") {
    message = "Invalid ID format (Resource not found)";
    statusCode = 400;
  }

  // Duplicate key error (Mongoose)
  if (err.code === 11000) {
    message = `Duplicate ${Object.keys(err.keyValue)} entered`;
    statusCode = 400;
  }

  res.status(statusCode).json({
    success: false,
    message: message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

// --- 5. Database & Server Start ---
const PORT = process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Database Connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at: http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1); 

  });


// © Made by Faria Nowsin Aurthy. All rights reserved.
