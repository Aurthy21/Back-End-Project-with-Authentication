<h1>Back-End-Project-with-Authentication</h1>
<hr>
<h2>E-Commerce Order Management API (ECOM-OMA)</h2>

<p>
  This project is a robust, RESTful API designed to serve as the foundational back-end for an e-commerce platform. It handles all core business logic related to User Management and Order Processing, as well as managing Products, Carts, Categories, and Feedback.
</p>

<hr>

<h2>🚀 Getting Started</h2>

<h3>Installation</h3>
<p>Follow these steps to set up the project locally:</p>

<p><strong>1. Initialize the project and install dependencies:</strong></p>
<pre><code class="language-bash">npm init -y
npm install express mongoose dotenv cors helmet cookie-parser jsonwebtoken bcryptjs zod express-rate-limit
npm i -D nodemon</code></pre>

<p><strong>2. Run the Server:</strong></p>
<pre><code class="language-bash">npm start</code></pre>

<hr>

<h2>🌍 API Endpoints Reference</h2>

<p>The API base URL is: <code>http://localhost:8000</code></p>

<hr>

<h2>🔐 Authentication (Auth)</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/auth/register</code></td>
      <td>Register a new user</td>
    </tr>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/auth/login</code></td>
      <td>Login user & set cookie</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/auth/profile</code></td>
      <td>Get current user profile</td>
    </tr>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/auth/logout</code></td>
      <td>Logout user</td>
    </tr>
  </tbody>
</table>

<h4>Register Body Example:</h4>
<pre><code class="language-json">{
  "username": "testuser",
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "age": 25,
  "role": "admin"
}</code></pre>

<h4>Login Body Example:</h4>
<pre><code class="language-json">{
  // Authenticates user using email or username and password.
  "identifier": "test@example.com", 
  "password": "password123"
}</code></pre>

<h4>Logout Body Example:</h4>
<pre><code class="language-json">{
  "success": true,
  "message": "Logged out successfully"
}</code></pre>

<hr>

<h2>👤 Users</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/users</code></td>
      <td>Read all users (Admin only)</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/users/:id</code></td>
      <td>Read specific user profile</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/api/users/:id</code></td>
      <td>Update user profile</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/users/:id</code></td>
      <td>Delete user (Admin only)</td>
    </tr>
  </tbody>
</table>

<h4>Update User Body Example:</h4>
<pre><code class="language-json">{
  "name": "Faria Nowsin Aurthy",
  "age": 20,
  "address": {
    "street": "Nolvog",
    "city": "Dhaka",
    "state": "Dhaka",
    "postalCode": "1230",
    "country": "Bangladesh"
  }
}</code></pre>

<hr>

<h2>🗂️ Categories</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/categories</code></td>
      <td>Create new category (Admin)</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/categories</code></td>
      <td>List all active categories</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/categories/:id</code></td>
      <td>Get single category details</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/api/categories/:id</code></td>
      <td>Update category (Admin)</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/categories/:id</code></td>
      <td>Delete category (Admin)</td>
    </tr>
  </tbody>
</table>

<h4>Create Category Body Example:</h4>
<pre><code class="language-json">{
  "name": "Gadgets",
  "description": "Electronic stuff",
  "isActive": true
}</code></pre>

<h4>Update Category Body Example:</h4>
<pre><code class="language-json">{
  "description": "Electronics",
  "isActive": false
}</code></pre>

<hr>

<h2>🛍️ Products</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/products</code></td>
      <td>Create product (Admin)</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/products</code></td>
      <td>List products (Supports filters)</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/products/:id</code></td>
      <td>Get single product</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/api/products/:id</code></td>
      <td>Update product (Admin)</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/products/:id</code></td>
      <td>Delete product (Admin)</td>
    </tr>
  </tbody>
</table>

<h4>Create Product Body Example:</h4>
<pre><code class="language-json">{
  "name": "Smartphone X",
  "price": 1200,
  "description": "Latest model",
  "category": "category_ID",
  "stock": 50,
  "images": [
    "https://image.made-in-china.com/365f3j00SWBvLwprbtbY/Factory-6-5-Inch-Touch-Screen-32GB-Face-Unlock-4G-Android-Mobile-Phone-Cell-Smartphone.webp"
  ]
}</code></pre>

<h4>Update Product Body Example:</h4>
<pre><code class="language-json">{
  "name": "Smartphone X",
  "price": 1200,
  "description": "Latest model",
  "stock": 20
}</code></pre>

<hr>

<h2>🛒 Carts</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/carts</code></td>
      <td>View current user's cart</td>
    </tr>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/carts</code></td>
      <td>Add item to cart</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/api/carts/:productId</code></td>
      <td>Update item quantity</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/carts/:productId</code></td>
      <td>Remove specific item</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/carts</code></td>
      <td>Clear entire cart</td>
    </tr>
  </tbody>
</table>

<h4>Add to Cart Body Example:</h4>
<pre><code class="language-json">{
  "productId": "product_Id",
  "quantity": 2
}</code></pre>

<h4>Update Cart Body Example:</h4>
<pre><code class="language-json">{
  "quantity": 5
}</code></pre>

<hr>

<h2>📦 Orders</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/orders</code></td>
      <td>Place a new order</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/orders</code></td>
      <td>Get my orders (Admin sees all)</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/orders/:id</code></td>
      <td>Get specific order details</td>
    </tr>
    <tr>
      <td><strong>PATCH</strong></td>
      <td><code>/api/orders/:id/status</code></td>
      <td>Update order status (Admin)</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/orders/:id</code></td>
      <td>Delete order</td>
    </tr>
  </tbody>
</table>

<h4>Create Order Body Example:</h4>
<pre><code class="language-json">{
  "items": [
    {
      "productId": "product_Id",
      "quantity": 2,
      "price": 1200
    }
  ],
  "shippingAddress": {
    "street": "Nolvog",
    "city": "Dhaka",
    "state": "Dhaka",
    "postalCode": "1230",
    "country": "Bangladesh"
  },
  "paymentMethod": "cash_on_delivery"
}</code></pre>

<h4>Patch Order Body Example:</h4>
<pre><code class="language-json">{
  "orderStatus": "confirmed"
}

// Allowed Status Values
// ---------------------
// pending | confirmed | processing | shipped | delivered | cancelled</code></pre>

<hr>

<h2>⭐ Feedback</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/api/feedback</code></td>
      <td>Submit feedback</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/feedback</code></td>
      <td>Read all feedbacks</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/api/feedback/:id</code></td>
      <td>Read specific feedback</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/api/feedback/:id</code></td>
      <td>Update feedback (Owner only)</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/api/feedback/:id</code></td>
      <td>Delete feedback (Owner only)</td>
    </tr>
  </tbody>
</table>

<h4>Submit Feedback Body Example:</h4>
<pre><code class="language-json">{
  "product": "696b09c82c25618d3269d664",
  "rating": 5,
  "message": "Excellent product. Totally satisfied!",
  "images": [
    "https://image.made-in-china.com/2f0j00DNVcylpIrKkL/2024-New-Smart-Phone-3GB-64GB-6-5-Inch-Original-Smart-Mobile-Phones-Android9-Cell-Phone-cellular-Low-Price-Mobile-Phone.webp"
  ]
}</code></pre>

<h4>Update Feedback Body Example:</h4>
<pre><code class="language-json">{
  "rating": 4,
  "message": "Updated review after using it for a week."
}</code></pre>

<br />
<hr />

<h2>📂 Project Structure</h2>
<pre>
.
├── controllers/         # Business logic for each route
├── middleware/          # Auth, Validation, and Rate Limiting
├── models/              # Mongoose Schemas (User, Product, etc.)
├── routers/             # Express Route definitions
├── validators/          # Zod schema validation rules
├── .env                 # Environment variables (Ignored by Git)
├── index.js             # Main entry point
└── package.json         # Dependencies and scripts
</pre>

<hr />

<h2>🗂️ Database Schema (ER Diagram)</h2>

<p>The following diagram represents the data models and their relationships within the <strong>ECOM-OMA</strong> system.</p>

erDiagram
    USER ||--o{ ORDER : "places"
    USER ||--o{ FEEDBACK : "writes"
    USER ||--|| CART : "owns"
    
    CATEGORY ||--o{ PRODUCT : "contains"

    PRODUCT ||--o{ FEEDBACK : "receives"
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    PRODUCT ||--o{ CART_ITEM : "added to"

    ORDER ||--|{ ORDER_ITEM : "consists of"
    CART ||--o{ CART_ITEM : "manages"

    USER {
        string _id PK
        string username
        string email
        string role "admin | user"
        object address
    }

    PRODUCT {
        string _id PK
        string categoryId FK
        string name
        number price
        number stock
        array images
    }

    CATEGORY {
        string _id PK
        string name
        string description
        boolean isActive
    }

    ORDER {
        string _id PK
        string userId FK
        string orderStatus
        string paymentMethod
        object shippingAddress
    }

    FEEDBACK {
        string _id PK
        string userId FK
        string productId FK
        number rating "1-5"
        string message
    }
