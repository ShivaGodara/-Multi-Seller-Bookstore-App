# 7-Day Implementation Plan

## Day 1: Backend Foundation
**Milestone**: Core backend API with authentication

### Tasks:
- [x] Set up Node.js/Express project structure
- [x] Configure database (SQLite/PostgreSQL)
- [x] Create User model with authentication
- [x] Implement JWT-based auth endpoints (register/login)
- [x] Set up middleware for authentication and role-based access

### Acceptance Criteria:
- User can register as buyer or seller
- User can login and receive JWT token
- Protected routes require valid JWT
- Role-based access control works

### Testing:
```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
# Test auth endpoints with Postman/curl
```

## Day 2: Book Management API
**Milestone**: Complete book CRUD operations

### Tasks:
- [x] Create Book model with seller relationship
- [x] Implement book CRUD endpoints
- [x] Add image upload with multer
- [x] Set up static file serving for images
- [x] Add seller-specific book management

### Acceptance Criteria:
- Sellers can create, read, update books
- Image upload works for book covers
- Public endpoints for browsing books
- Proper authorization (sellers can only edit their books)

### Testing:
```bash
# Test book creation, image upload, and retrieval
curl -X POST http://localhost:3000/api/books \
  -H "Authorization: Bearer <seller_token>" \
  -F "title=Test Book" \
  -F "description=Test Description" \
  -F "price=19.99" \
  -F "stock=10"
```

## Day 3: Shopping Cart & Orders API
**Milestone**: Complete e-commerce backend functionality

### Tasks:
- [x] Create Cart and Order models
- [x] Implement cart management endpoints
- [x] Add order placement with inventory management
- [x] Create order status tracking
- [x] Add seller order management

### Acceptance Criteria:
- Buyers can add/remove items from cart
- Order placement reduces inventory
- Sellers can view and update order status
- Proper transaction handling for order placement

### Testing:
```bash
# Test complete purchase flow
# 1. Add to cart
# 2. Place order
# 3. Verify inventory reduction
# 4. Update order status
```

## Day 4: React Native App Setup
**Milestone**: Mobile app foundation with authentication

### Tasks:
- [x] Set up React Native Expo project
- [x] Install navigation and HTTP dependencies
- [x] Create authentication context
- [x] Build login/register screens
- [x] Set up API service layer

### Acceptance Criteria:
- App runs on iOS/Android simulators
- User can register and login
- JWT tokens are stored and used for API calls
- Navigation works between auth screens

### Testing:
```bash
cd frontend
npm install
npx expo start
# Test on simulator/device
```

## Day 5: Buyer Interface
**Milestone**: Complete buyer shopping experience

### Tasks:
- [x] Create storefront with book feed
- [x] Build book detail screen
- [x] Implement shopping cart functionality
- [x] Add cart context for state management
- [x] Create order history screen

### Acceptance Criteria:
- Instagram-like vertical scroll for books
- Add to cart functionality works
- Cart shows items with quantity controls
- Order placement and history viewing

### Testing:
- Browse books as buyer
- Add items to cart
- Place order
- View order history

## Day 6: Seller Interface
**Milestone**: Complete seller management panel

### Tasks:
- [x] Create seller book management screen
- [x] Build add/edit book forms
- [x] Implement image picker for book covers
- [x] Create sales dashboard
- [x] Add order status management

### Acceptance Criteria:
- Sellers can add new books with images
- Book inventory management works
- Sales dashboard shows orders
- Order status updates work

### Testing:
- Login as seller
- Add new book with image
- View sales orders
- Update order status

## Day 7: Testing & Documentation
**Milestone**: Production-ready application

### Tasks:
- [x] Write comprehensive API tests
- [x] Create detailed README files
- [x] Add API documentation/examples
- [x] Performance testing and optimization
- [x] Final bug fixes and polish

### Acceptance Criteria:
- All API endpoints have test coverage
- Documentation is complete and accurate
- App handles edge cases gracefully
- Performance is acceptable

### Testing:
```bash
# Backend tests
cd backend
npm test

# Manual testing of complete user flows
# 1. Seller adds books
# 2. Buyer browses and purchases
# 3. Seller manages orders
```

## Acceptance Test Scenarios

### Scenario 1: Complete Seller Flow
1. Register as seller
2. Login to mobile app
3. Add new book with image
4. View book in inventory
5. Receive order notification
6. Update order status to shipped

### Scenario 2: Complete Buyer Flow
1. Register as buyer
2. Login to mobile app
3. Browse book feed
4. View book details
5. Add multiple books to cart
6. Adjust quantities in cart
7. Place order
8. View order in history

### Scenario 3: Multi-Seller Marketplace
1. Multiple sellers add books
2. Buyer sees books from all sellers
3. Buyer places order with books from different sellers
4. Each seller sees only their orders
5. Order status updates work independently

## Performance Targets
- API response time < 500ms
- Mobile app startup < 3 seconds
- Image upload < 10 seconds
- Smooth scrolling in book feed
- Offline capability for viewing cart

## Security Checklist
- [x] JWT tokens expire appropriately
- [x] Password hashing with bcrypt
- [x] Role-based access control
- [x] Input validation on all endpoints
- [x] File upload restrictions (images only)
- [x] SQL injection prevention (Sequelize ORM)
- [x] CORS configuration