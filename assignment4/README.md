# Assignment 4 – Secure CRUD API with MVC Architecture and RBAC

## Project Overview
This project is a secure RESTful API built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.  
The application follows the **MVC (Model–View–Controller)** architecture and implements **Role-Based Access Control (RBAC)** using **JWT authentication** and **password hashing**.

The API allows managing two related objects: **Products** and **Categories**, and includes a secure **User authentication system**.

---

##  Project Architecture (MVC)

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
│   ├── authMiddleware.js  
│   └── roleMiddleware.js  
│
│── server.js  
│── package.json  
│── .env  

---

##  Objects & Relationships

### Primary Object: Product
Fields:
- `name` (String, required)
- `price` (Number, required)
- `category` (ObjectId → Category)
- `createdAt`, `updatedAt`

### Secondary Object: Category
Fields:
- `name` (String, required)
- `createdAt`, `updatedAt`

### User Object
Fields:
- `email` (String, required, unique)
- `password` (String, hashed)
- `role` (`user` or `admin`)

---

##  Authentication & RBAC

- Passwords are hashed using **bcrypt**
- Authentication uses **JWT (JSON Web Tokens)**
- Public access:
  - All `GET` routes
- Protected access:
  - `POST`, `PUT`, `DELETE` require authentication
- Admin access:
  - Only users with role `"admin"` can create, update, or delete data

---

## 🚀 API Endpoints

### Authentication
| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /auth/register | Register new user |
| POST | /auth/login | Login and receive JWT |

### Products
| Method | Endpoint | Access |
|------|---------|--------|
| GET | /products | Public |
| GET | /products/:id | Public |
| POST | /products | Admin only |
| PUT | /products/:id | Admin only |
| DELETE | /products/:id | Admin only |

### Categories
| Method | Endpoint | Access |
|------|---------|--------|
| GET | /categories | Public |
| POST | /categories | Admin only |
| PUT | /categories/:id | Admin only |
| DELETE | /categories/:id | Admin only |

---

##  Setup Instructions

### 1️ Install Dependencies
```bash
npm install
