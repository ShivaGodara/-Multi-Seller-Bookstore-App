# Bookstore Backend API

A Node.js/Express backend for a multi-seller bookstore application with JWT authentication, role-based access control, and SQLite/PostgreSQL support.

## Features

- JWT-based authentication with bcrypt password hashing
- Role-based access control (buyer/seller)
- CRUD operations for books with image upload
- Shopping cart management
- Order placement and tracking
- SQLite for development, PostgreSQL for production

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Database Setup
```bash
# Run migrations (creates tables)
npm run migrate

# Seed with sample data
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Get all books (public)
- `GET /api/books/:id` - Get book by ID (public)
- `POST /api/books` - Create book (seller only)
- `GET /api/books/seller/my-books` - Get seller's books
- `PUT /api/books/:id` - Update book (seller only)

### Cart (Buyer only)
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart

### Orders
- `POST /api/orders/place` - Place order (buyer)
- `GET /api/orders/my-orders` - Get buyer's orders
- `GET /api/orders/seller/orders` - Get seller's orders
- `PUT /api/orders/:id/status` - Update order status (seller)

## Database Configuration

### SQLite (Default)
```env
DATABASE_URL=sqlite:./database.sqlite
```

### PostgreSQL
```env
DATABASE_URL=postgresql://username:password@localhost:5432/bookstore_db
```

## File Uploads

Images are stored in `/uploads` directory and served statically at `/uploads/:filename`

## Testing

```bash
npm test
```

## Sample Accounts (after seeding)

**Sellers:**
- seller1@example.com / password123
- seller2@example.com / password123

**Buyers:**
- buyer1@example.com / password123
- buyer2@example.com / password123

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── middleware/
│   └── auth.js             # Authentication middleware
├── models/
│   ├── User.js             # User model
│   ├── Book.js             # Book model
│   ├── Cart.js             # Cart model
│   ├── Order.js            # Order model
│   └── index.js            # Model associations
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── books.js            # Book CRUD routes
│   ├── cart.js             # Cart management routes
│   └── orders.js           # Order management routes
├── scripts/
│   ├── migrate.js          # Database migration
│   └── seed.js             # Sample data seeding
├── tests/
│   └── api.test.js         # API tests
├── uploads/                # Image upload directory
└── app.js                  # Main application file
```