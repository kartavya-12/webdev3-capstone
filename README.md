# WhimsiCart 🍓👁️🌿
*Botanical Pixel Bazaar — Full-Stack Kawaii-Meets-Y2K E-Commerce Application*

**Web Development 3 – Capstone Project**  
*Live Production Deployment:* [https://whimsicart-prachiaswals-projects.vercel.app](https://whimsicart-prachiaswals-projects.vercel.app)  
*Live Backend API:* [https://websem3-capstone.onrender.com/api](https://websem3-capstone.onrender.com/api)

---

## Table of Contents
1. [A. Problem Statement](#a-problem-statement)
2. [B. Solution & Technology Stack](#b-solution--technology-stack)
3. [C. How to Run the Application](#c-how-to-run-the-application)
4. [D. Actors / User Roles](#d-actors--user-roles)
5. [E. Actor-Wise API Documentation](#e-actor-wise-api-documentation)
   - [1. Guest / Public Endpoints](#1-guest--public-endpoints)
   - [2. Customer / Authenticated User Endpoints](#2-customer--authenticated-user-endpoints)
   - [3. Admin Endpoints](#3-admin-endpoints)
6. [Database Schema & Architecture](#database-schema--architecture)
7. [Security & Industry Best Practices Implemented](#security--industry-best-practices-implemented)

---

## A. Problem Statement

### 1. The Core Problem
Conventional e-commerce platforms often feel impersonal, rigid, and sterile. In niche lifestyle markets—such as kawaii aesthetic goods, botanical home decor, uncanny artisan pins, and retro-pixel collectibles—shoppers seek a whimsical, immersive, and playful digital shopping journey. Standard marketplace platforms suffer from:
- Cold, template-driven interfaces lacking personality, gamification, and delight.
- Disconnected inventory causing stock-outs after payment submission.
- Unreliable token-based authentication and vulnerability to token theft or session takeover.
- Opaque order fulfillment statuses and complex checkout funnels that discourage repeat purchases.

### 2. Target Users and Real-World Use Case
- **Lifestyle Enthusiasts, Gen-Z, & Aesthetic Collectors:** Users seeking curated aesthetic stationery, artisan botanical pins, Y2K fashion, cozy plushies, boba kits, and pixel ambient lights with interactive discovery (XP level-up bars, weekly themed drops, quick-view modals, and surprise item selectors).
- **Independent Shop Curators & Store Administrators:** Store managers needing inventory control, real-time product publishing, granular order state fulfillment (`placed` → `confirmed` → `shipped` → `delivered` → `cancelled`), and MongoDB aggregation sales reports (revenue per category, top-selling items, customer metrics).

### 3. Why the Proposed Application is Needed
WhimsiCart transforms everyday online shopping into a cozy, retro-botanical virtual bazaar. It merges nostalgic Y2K desktop aesthetics with an enterprise-grade MERN architecture featuring atomic stock decrementing, dual-token JWT authentication (15m access + 7d rotating refresh tokens), reactive client-side state management, and real-time MongoDB aggregation pipelines.

---

## B. Solution & Technology Stack

### 1. Proposed Solution
WhimsiCart provides a full-stack, responsive, and gamified quick-commerce e-commerce web application:
- **Immersive Botanical Pixel UI:** Retro window styling with custom Fraunces, Silkscreen, and Nunito typography, live interactive XP/reward meter, animated floating mascot emblems, and celebratory confetti checkouts.
- **Interactive Shopping Experience:** Real-time search across titles and tags, categorical filtering, price sorting, sliding Cart Drawer, Wishlist Drawer, Quick-View Modal, and a playable Mini Catch Game.
- **Atomic Stock Management:** Guaranteed inventory consistency; stock is automatically verified and decremented upon order placement with rollback protection.
- **Role-Based Access Control (RBAC):** Strict customer vs. admin authorization on API routes and React protected views.
- **Comprehensive Admin Dashboard:** Aggregate revenue calculations, categorical sales distribution, customer analytics, and one-click order status progression.

### 2. Technology Stack & Justification

| Layer | Technology | Purpose & Justification |
|---|---|---|
| **Frontend Framework** | **React 18 (Vite)** | Declarative component architecture with sub-second Hot Module Replacement (HMR). |
| **Routing** | **React Router DOM v6** | Client-side routing, protected customer layouts, and administrative guards. |
| **Icons & Typography** | **Lucide React, Google Fonts** | Crisp iconography paired with Fraunces (serif), Silkscreen (pixel), and Nunito (body). |
| **State Management** | **React Context API** | Dedicated global contexts: `AuthContext`, `CartContext`, `WishlistContext`, and `ToastContext`. |
| **Backend Runtime** | **Node.js & Express.js** | Modular RESTful API server handling authentication, shopping cart, orders, and products. |
| **Database** | **MongoDB & Mongoose ODM** | Document-oriented cloud database (MongoDB Atlas) with schema validation, indexes, and aggregation pipelines. |
| **Authentication & Security** | **JWT & bcryptjs** | Dual-token authentication (15m access + 7d refresh token rotation) and bcryptjs salted password hashing. |

---

## C. How to Run the Application

### 1. Prerequisites & Software Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: MongoDB Atlas cloud cluster URI or local MongoDB (`mongodb://127.0.0.1:27017/whimsicart`)
- **Git**

### 2. Repository Setup & Cloning
```bash
git clone https://github.com/your-username/whimsicart.git
cd whimsicart
```

### 3. Environment Variable Configuration

#### Backend Configuration (`server/.env`)
Create `server/.env` with the following variables:
```env
PORT=5000
MONGO_URI=mongodb+srv://prachiaswal15_db_user:Prachi12Aswal@cluster0.s6kabvn.mongodb.net/whimsicart?retryWrites=true&w=majority
JWT_ACCESS_SECRET=2f5885df9dc8ba9c4b876450cf9b0295
JWT_REFRESH_SECRET=9a4c71e8b3d2f056a1c9e472d8b3f601
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

#### Frontend Configuration (`client/.env`)
Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Dependency Installation
From the project root:

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 5. Database Setup & Seeding (Optional)
To populate the database with initial catalog products, categories, and default accounts:
```bash
cd server
npm run seed
```

### 6. Running the Application

#### Terminal 1 — Backend API Server:
```bash
cd server
npm run dev
# Server running at http://localhost:5000
```

#### Terminal 2 — Frontend Client:
```bash
cd client
npm run dev
# Frontend running at http://localhost:5173
```

### 7. Demo Accounts

| Role | Email | Password | Access Level |
|---|---|---|---|
| **Admin** | `admin@whimsicart.com` | `admin123` | Full administrative control, catalog editing, orders, and analytics |
| **Customer** | `sakura@whimsicart.com` | `customer123` | Storefront browsing, wishlist, cart, and order placement |

---

## D. Actors / User Roles

| Actor | Responsibilities | Permissions & Access Scope |
|---|---|---|
| **Guest / Visitor** | Explores catalog, discovers aesthetic items, searches products, views product details, filters by category, plays mini-game. | - Public catalog viewing.<br>- Customer registration.<br>- User login. |
| **Customer (User)** | Manages personal cart and wishlist, places Cash on Delivery orders, provides shipping addresses, tracks personal orders, manages profile details. | - All Guest privileges.<br>- Persistent Cart CRUD operations.<br>- Wishlist management.<br>- Place orders with inventory checks.<br>- View personal order tracking and update profile. |
| **Admin** | Oversees catalog inventory, reviews live sales aggregations, manages customer orders, updates order statuses. | - All Customer privileges.<br>- Create, update, and delete products in catalog.<br>- View all orders across all customers.<br>- Change order fulfillment states (`placed` → `confirmed` → `shipped` → `delivered` → `cancelled`).<br>- View aggregation sales reports and customer directories. |

---

## E. Actor-Wise API Documentation

### 1. Guest / Public Endpoints

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new customer | None | `{ name, email, password }` |
| `POST` | `/api/auth/login` | Login user & issue JWT tokens | None | `{ email, password }` |
| `POST` | `/api/auth/refresh` | Refresh access token | None | `{ refreshToken }` |
| `GET` | `/api/products` | Browse catalog with filters & pagination | None | Query: `search`, `category`, `sort`, `featured`, `page`, `limit` |
| `GET` | `/api/products/categories` | Retrieve distinct categories | None | None |
| `GET` | `/api/products/:id` | Get single product details | None | URL Param: `id` |

#### Example: Register Customer
- **Request:** `POST /api/auth/register`
```json
{
  "name": "Sakura Kinomoto",
  "email": "sakura@whimsicart.com",
  "password": "customer123"
}
```
- **Response:** `201 Created`
```json
{
  "success": true,
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6741c0e2b928ec1841029e01",
    "name": "Sakura Kinomoto",
    "email": "sakura@whimsicart.com",
    "role": "customer"
  }
}
```

#### Example: Browse Products
- **Request:** `GET /api/products?category=Food%20%26%20Drinks&page=1&limit=2`
- **Response:** `200 OK`
```json
{
  "success": true,
  "products": [
    {
      "_id": "6b0daaf04db78e2f841278b8",
      "name": "🍓 Strawberry Milk Boba Kit",
      "description": "DIY strawberry boba pearls + oat milk powder + wide pastel straw. Cafe at home!",
      "price": 549,
      "stock": 90,
      "category": "Food & Drinks",
      "image": "https://images.unsplash.com/photo-1558857563-b371033873b8?w=500&auto=format&fit=crop",
      "rating": 4.9,
      "numReviews": 48,
      "featured": false,
      "tags": ["boba", "strawberry", "milk tea"]
    }
  ],
  "pagination": {
    "total": 32,
    "page": 1,
    "pages": 3,
    "limit": 12
  }
}
```

---

### 2. Customer / Authenticated User Endpoints

| Method | Endpoint | Description | Auth Required | Body / Parameters |
|---|---|---|---|---|
| `GET` | `/api/auth/me` | Fetch authenticated user profile | Bearer Token | None |
| `PUT` | `/api/auth/profile` | Update profile information | Bearer Token | `{ name, address, avatar }` |
| `POST` | `/api/auth/logout` | Revoke refresh token | Bearer Token | None |
| `GET` | `/api/cart` | View personal shopping cart | Bearer Token | None |
| `POST` | `/api/cart` | Add product to cart or increment quantity | Bearer Token | `{ productId, quantity }` |
| `PUT` | `/api/cart/:productId` | Update item quantity in cart | Bearer Token | `{ quantity }` |
| `DELETE` | `/api/cart/:productId` | Remove specific product from cart | Bearer Token | URL Param: `productId` |
| `DELETE` | `/api/cart` | Clear entire shopping cart | Bearer Token | None |
| `POST` | `/api/orders` | Place Cash on Delivery order | Bearer Token | `{ shippingAddress, notes }` |
| `GET` | `/api/orders` | View current user's order history | Bearer Token | None |
| `GET` | `/api/orders/:id` | View specific order details | Bearer Token | URL Param: `id` |

#### Example: Add Item to Cart
- **Request:** `POST /api/cart`
- **Headers:** `Authorization: Bearer <accessToken>`
```json
{
  "productId": "6b0daaf04db78e2f841278b8",
  "quantity": 2
}
```
- **Response:** `200 OK`
```json
{
  "success": true,
  "cart": {
    "_id": "6741c0e2b928ec1841029e02",
    "user": "6741c0e2b928ec1841029e01",
    "items": [
      {
        "product": {
          "_id": "6b0daaf04db78e2f841278b8",
          "name": "🍓 Strawberry Milk Boba Kit",
          "price": 549,
          "image": "https://images.unsplash.com/photo-1558857563-b371033873b8?w=500&auto=format&fit=crop"
        },
        "quantity": 2,
        "_id": "6741c0e2b928ec1841029e03"
      }
    ]
  }
}
```

#### Example: Place Order
- **Request:** `POST /api/orders`
- **Headers:** `Authorization: Bearer <accessToken>`
```json
{
  "shippingAddress": {
    "street": "12 Cherry Blossom Lane",
    "city": "Bengaluru",
    "state": "Karnataka",
    "zipCode": "560001",
    "country": "India"
  },
  "notes": "Please call upon arrival"
}
```
- **Response:** `201 Created`
```json
{
  "success": true,
  "message": "Order placed successfully! 🍓",
  "order": {
    "_id": "6741c2a0b928ec1841029e10",
    "user": "6741c0e2b928ec1841029e01",
    "items": [
      {
        "product": "6b0daaf04db78e2f841278b8",
        "name": "🍓 Strawberry Milk Boba Kit",
        "price": 549,
        "quantity": 2,
        "image": "https://images.unsplash.com/photo-1558857563-b371033873b8?w=500&auto=format&fit=crop"
      }
    ],
    "totalAmount": 1098,
    "shippingAddress": {
      "street": "12 Cherry Blossom Lane",
      "city": "Bengaluru",
      "state": "Karnataka",
      "zipCode": "560001"
    },
    "paymentMethod": "Cash on Delivery",
    "status": "placed",
    "createdAt": "2026-11-30T17:30:00.000Z"
  }
}
```

---

### 3. Admin Endpoints

| Method | Endpoint | Description | Auth Required | Body / Parameters |
|---|---|---|---|---|
| `POST` | `/api/products` | Create a new catalog item | Bearer Token (`admin` only) | `{ name, description, price, stock, category, image, tags, featured }` |
| `PUT` | `/api/products/:id` | Update product details | Bearer Token (`admin` only) | Product fields |
| `DELETE` | `/api/products/:id` | Delete product from catalog | Bearer Token (`admin` only) | URL Param: `id` |
| `GET` | `/api/orders/admin/all` | List all orders platform-wide | Bearer Token (`admin` only) | Query: `status`, `page`, `limit` |
| `PUT` | `/api/orders/:id/status` | Update order fulfillment status | Bearer Token (`admin` only) | `{ status }` |
| `GET` | `/api/admin/stats` | Dashboard metrics & counts | Bearer Token (`admin` only) | None |
| `GET` | `/api/admin/sales-report` | MongoDB aggregation sales analytics | Bearer Token (`admin` only) | None |
| `GET` | `/api/admin/users` | List registered customer accounts | Bearer Token (`admin` only) | None |

#### Example: Admin Order Status Transition
- **Request:** `PUT /api/orders/6741c2a0b928ec1841029e10/status`
- **Headers:** `Authorization: Bearer <adminAccessToken>`
```json
{
  "status": "shipped"
}
```
- **Response:** `200 OK`
```json
{
  "success": true,
  "message": "Order status updated to shipped",
  "order": {
    "_id": "6741c2a0b928ec1841029e10",
    "status": "shipped"
  }
}
```

#### Example: Admin Sales Report (Aggregation)
- **Request:** `GET /api/admin/sales-report`
- **Headers:** `Authorization: Bearer <adminAccessToken>`
- **Response:** `200 OK`
```json
{
  "success": true,
  "report": {
    "totalRevenue": 48250,
    "totalOrders": 38,
    "revenueByCategory": [
      { "_id": "Food & Drinks", "total": 14200, "count": 12 },
      { "_id": "Home Decor", "total": 12500, "count": 8 },
      { "_id": "Accessories", "total": 9800, "count": 10 }
    ],
    "topSellingProducts": [
      {
        "_id": "6b0daaf04db78e2f841278b8",
        "name": "🍓 Strawberry Milk Boba Kit",
        "totalSold": 24,
        "revenue": 13176
      }
    ]
  }
}
```

---

## Database Schema & Architecture

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o| CART : owns
    CART ||--|{ CART_ITEM : contains
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : references
    PRODUCT ||--o{ ORDER_ITEM : snapshots

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "customer | admin"
        string avatar
        string refreshToken
        Object address
        Date createdAt
    }

    PRODUCT {
        ObjectId _id PK
        string name
        string description
        number price
        number stock
        string category
        string image
        number rating
        number numReviews
        boolean featured
        Array tags
        Date createdAt
    }

    CART {
        ObjectId _id PK
        ObjectId user FK
        Array items
        Date updatedAt
    }

    ORDER {
        ObjectId _id PK
        ObjectId user FK
        Array items
        number totalAmount
        Object shippingAddress
        string paymentMethod "Cash on Delivery"
        string status "placed | confirmed | shipped | delivered | cancelled"
        Date createdAt
    }
```

---

## Security & Industry Best Practices Implemented

1. **Dual-Token JWT Authentication**:
   - Short-lived 15-minute `accessToken` prevents prolonged vulnerability if intercepted.
   - Long-lived 7-day `refreshToken` with automatic rotation on refresh endpoints.
2. **Password Cryptography**:
   - Salted hashing using `bcryptjs` ensures passwords are never stored in plaintext.
3. **Atomic Stock Decrementing**:
   - Conditional MongoDB updates ensure inventory cannot drop below zero even during high concurrent ordering.
4. **Historical Price Snapshotting**:
   - Product pricing is snapshotted inside order records at checkout time, ensuring past transactions remain immutably accurate.
