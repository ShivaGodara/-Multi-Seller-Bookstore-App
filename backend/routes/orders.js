const express = require('express');
const { Order, Cart, Book, User } = require('../models');
const { authenticateToken, requireRole } = require('../middleware/auth');
const sequelize = require('../config/database');
const router = express.Router();

// Place order (buyer)
router.post('/place', authenticateToken, requireRole('buyer'), async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [{ model: Book, as: 'book' }],
    });

    if (cartItems.length === 0) {
      await transaction.rollback();
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const orders = [];

    for (const cartItem of cartItems) {
      const book = cartItem.book;
      
      if (book.stock < cartItem.quantity) {
        await transaction.rollback();
        return res.status(400).json({ 
          error: `Insufficient stock for ${book.title}` 
        });
      }

      // Create order
      const order = await Order.create({
        buyerId: req.user.id,
        sellerId: book.sellerId,
        bookId: book.id,
        quantity: cartItem.quantity,
        price: book.price,
      }, { transaction });

      // Update book stock
      await book.update({
        stock: book.stock - cartItem.quantity,
      }, { transaction });

      orders.push(order);
    }

    // Clear cart
    await Cart.destroy({
      where: { userId: req.user.id },
      transaction,
    });

    await transaction.commit();
    res.status(201).json({ message: 'Order placed successfully', orders });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
});

// Get buyer's orders
router.get('/my-orders', authenticateToken, requireRole('buyer'), async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { buyerId: req.user.id },
      include: [
        { model: Book, as: 'book' },
        { model: User, as: 'seller', attributes: ['name'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get seller's orders
router.get('/seller/orders', authenticateToken, requireRole('seller'), async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { sellerId: req.user.id },
      include: [
        { model: Book, as: 'book' },
        { model: User, as: 'buyer', attributes: ['name', 'email'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status (seller)
router.put('/:id/status', authenticateToken, requireRole('seller'), async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'shipped', 'delivered'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findOne({
      where: { id: req.params.id, sellerId: req.user.id },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found or not authorized' });
    }

    await order.update({ status });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;