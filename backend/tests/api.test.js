const request = require('supertest');
const app = require('../app');
const sequelize = require('../config/database');
const { User, Book } = require('../models');

describe('Bookstore API', () => {
  let sellerToken, buyerToken, sellerId, bookId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('Authentication', () => {
    test('should register a seller', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'seller@test.com',
          password: 'password123',
          name: 'Test Seller',
          role: 'seller',
        });

      expect(response.status).toBe(201);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.role).toBe('seller');
      
      sellerToken = response.body.token;
      sellerId = response.body.user.id;
    });

    test('should register a buyer', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'buyer@test.com',
          password: 'password123',
          name: 'Test Buyer',
          role: 'buyer',
        });

      expect(response.status).toBe(201);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.role).toBe('buyer');
      
      buyerToken = response.body.token;
    });

    test('should login with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'seller@test.com',
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
    });
  });

  describe('Books', () => {
    test('should create a book (seller)', async () => {
      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({
          title: 'Test Book',
          description: 'A test book description',
          price: 19.99,
          stock: 10,
        });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('Test Book');
      expect(response.body.sellerId).toBe(sellerId);
      
      bookId = response.body.id;
    });

    test('should get all books', async () => {
      const response = await request(app).get('/api/books');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    test('should not allow buyer to create book', async () => {
      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${buyerToken}`)
        .send({
          title: 'Unauthorized Book',
          description: 'Should not be created',
          price: 9.99,
          stock: 5,
        });

      expect(response.status).toBe(403);
    });
  });

  describe('Cart', () => {
    test('should add item to cart (buyer)', async () => {
      const response = await request(app)
        .post('/api/cart/add')
        .set('Authorization', `Bearer ${buyerToken}`)
        .send({
          bookId: bookId,
          quantity: 2,
        });

      expect(response.status).toBe(201);
      expect(response.body.bookId).toBe(bookId);
      expect(response.body.quantity).toBe(2);
    });

    test('should get cart items', async () => {
      const response = await request(app)
        .get('/api/cart')
        .set('Authorization', `Bearer ${buyerToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
    });

    test('should not allow seller to access cart', async () => {
      const response = await request(app)
        .get('/api/cart')
        .set('Authorization', `Bearer ${sellerToken}`);

      expect(response.status).toBe(403);
    });
  });

  describe('Orders', () => {
    test('should place order (buyer)', async () => {
      const response = await request(app)
        .post('/api/orders/place')
        .set('Authorization', `Bearer ${buyerToken}`);

      expect(response.status).toBe(201);
      expect(response.body.message).toBe('Order placed successfully');
      expect(response.body.orders).toBeDefined();
    });

    test('should get seller orders', async () => {
      const response = await request(app)
        .get('/api/orders/seller/orders')
        .set('Authorization', `Bearer ${sellerToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    test('should update order status (seller)', async () => {
      // First get the order ID
      const ordersResponse = await request(app)
        .get('/api/orders/seller/orders')
        .set('Authorization', `Bearer ${sellerToken}`);

      const orderId = ordersResponse.body[0].id;

      const response = await request(app)
        .put(`/api/orders/${orderId}/status`)
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({ status: 'shipped' });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('shipped');
    });
  });
});