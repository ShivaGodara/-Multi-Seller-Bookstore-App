# Multi-Seller Bookstore MVP

A complete mobile bookstore application with separate interfaces for buyers and sellers, built with React Native (Expo) frontend and Node.js/Express backend.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Expo CLI (`npm install -g @expo/cli`)
- Git

### 1. Clone and Setup
```bash
git clone <repository-url>
cd multi-seller-book-app
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run migrate
npm run seed
npm run dev
```
Backend runs on `http://localhost:3000`

### 3. Frontend Setup
```bash
cd frontend
npm install
npx expo start
```
Scan QR code with Expo Go app or press `i`/`a` for simulators.

## 📱 Features

### Buyer App
- **Storefront Feed**: Instagram-like vertical scroll of all books
- **Book Details**: Full product information with add to cart
- **Shopping Cart**: Quantity management and total calculation
- **Order History**: Track order status and purchase history

### Seller Panel
- **Book Management**: Add/edit books with image upload
- **Inventory Control**: Stock management and pricing
- **Sales Dashboard**: View all orders with buyer information
- **Order Management**: Update order status (pending → shipped → delivered)

## 🏗️ Architecture

### Backend (Node.js/Express)
```
backend/
├── config/database.js      # Database configuration
├── models/                 # Sequelize models (User, Book, Cart, Order)
├── routes/                 # API endpoints
├── middleware/auth.js      # JWT authentication
├── scripts/               # Migration and seeding
└── uploads/               # Image storage
```

### Frontend (React Native/Expo)
```
frontend/
├── src/
│   ├── screens/           # App screens
│   ├── components/        # Reusable components
│   ├── context/          # State management (Auth, Cart)
│   └── services/         # API integration
└── App.js                # Main app component
```

## 🔧 Tech Stack

**Frontend:**
- React Native (Expo)
- React Navigation
- Axios for HTTP requests
- AsyncStorage for local data
- Context API for state management

**Backend:**
- Node.js & Express.js
- Sequelize ORM
- SQLite (dev) / PostgreSQL (prod)
- JWT authentication
- Multer for file uploads
- bcrypt for password hashing

## 🧪 Testing

### Backend API Tests
```bash
cd backend
npm test
```

### Manual Testing
Use the provided test accounts:
- **Seller**: seller1@example.com / password123
- **Buyer**: buyer1@example.com / password123

### API Testing
Import `api-tests.http` into REST Client or use curl commands.

## 📊 Database Schema

```sql
Users (id, email, password, name, role)
Books (id, title, description, price, stock, image, sellerId)
Cart (id, userId, bookId, quantity)
Orders (id, buyerId, sellerId, bookId, quantity, price, status)
```

## 🔐 Authentication Flow

1. User registers/logs in → receives JWT token
2. Token stored in AsyncStorage (mobile) 
3. Token sent in Authorization header for protected routes
4. Role-based UI rendering (buyer vs seller interface)

## 📸 Image Upload

- Sellers can upload book cover images
- Images stored locally in `/uploads` directory
- Served statically at `/uploads/:filename`
- Mobile app uses Expo ImagePicker

## 🚀 Deployment

### Backend (Production)
1. Set up PostgreSQL database
2. Update `DATABASE_URL` in environment
3. Deploy to Heroku/AWS/DigitalOcean
4. Run migrations: `npm run migrate`

### Frontend (Production)
1. Update API URL in `src/services/api.js`
2. Build: `npx expo build:android` or `npx expo build:ios`
3. Submit to app stores

## 🔄 Database Migration (SQLite → PostgreSQL)

```bash
# Install PostgreSQL driver
npm install pg

# Update .env
DATABASE_URL=postgresql://user:pass@localhost:5432/bookstore

# Run migrations
npm run migrate
npm run seed
```

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Books
- `GET /api/books` - List all books (public)
- `POST /api/books` - Create book (seller only)
- `GET /api/books/seller/my-books` - Seller's books

### Cart (Buyer only)
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/:id` - Update quantity
- `DELETE /api/cart/:id` - Remove item

### Orders
- `POST /api/orders/place` - Place order (buyer)
- `GET /api/orders/my-orders` - Buyer's orders
- `GET /api/orders/seller/orders` - Seller's orders
- `PUT /api/orders/:id/status` - Update status (seller)

## 🐛 Troubleshooting

### Backend Issues
- **Database connection**: Check DATABASE_URL in .env
- **Port conflicts**: Change PORT in .env
- **Image uploads**: Ensure uploads/ directory exists

### Frontend Issues
- **API connection**: Update baseURL in api.js for your network
- **Expo issues**: Clear cache with `npx expo start -c`
- **Navigation errors**: Ensure all screens are properly imported

### Common Network Issues
- **Android Emulator**: Use `http://10.0.2.2:3000/api`
- **iOS Simulator**: Use `http://localhost:3000/api`
- **Physical Device**: Use your computer's IP address

## 📈 Performance Optimization

- Images are compressed during upload
- API responses are paginated for large datasets
- JWT tokens have reasonable expiration times
- Database queries use proper indexing
- Mobile app implements pull-to-refresh

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token authentication
- Role-based access control
- Input validation on all endpoints
- File upload restrictions (images only, 5MB limit)
- CORS configuration for cross-origin requests

## 📝 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request