Assignment 4 – Secure REST API with MVC & RBAC
 Project Description
This project is a Node.js + Express REST API built with MongoDB using Mongoose.
The application follows the MVC (Model–View–Controller) architecture and implements authentication and role-based access control (RBAC) using JWT and bcrypt.
The API allows users to view data publicly, while only admins can create, update, or delete resources.
 Project Architecture (MVC)
assignment4/
│── controllers/
│   ├── productController.js
│   ├── categoryController.js
│   └── authController.js
│
│── models/
│   ├── Product.js
│   ├── Category.js
│   └── User.js
│
│── routes/
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── authRoutes.js
│
│── middleware/
│   └── auth.js
│
│── server.js
│── .env
│── package.json
  Objects & Schemas
🔹 Product (Primary Object)
name (String, required)
price (Number, required)
description (String, required)
createdAt, updatedAt (timestamps)
🔹 Category (Secondary Object)
name (String, required)
createdAt, updatedAt (timestamps)
🔹 User
email (String, unique)
password (hashed with bcrypt)
role (user or admin)
  Authentication & RBAC
Passwords are hashed using bcrypt
Authentication is handled with JWT
Public access:
GET /products
GET /categories
Protected access:
Only admins can access POST, PUT, DELETE
JWT is sent via HTTP header:
Authorization: Bearer <token>
 API Endpoints
Auth
POST /auth/register
POST /auth/login
Products
GET /products (public)
POST /products (admin only)
PUT /products/:id (admin only)
DELETE /products/:id (admin only)
Categories
GET /categories (public)
POST /categories (admin only)
PUT /categories/:id (admin only)
DELETE /categories/:id (admin only)
⚙️ Setup Instructions
Install dependencies:
npm install
Create .env file:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Run server:
node server.js
 Testing
All endpoints were tested using Postman, including role-based access restrictions for admin vs user.
  Conclusion
This project demonstrates secure backend development using modern industry practices such as MVC architecture, JWT authentication, password hashing, and RBAC.
