const express = require('express');
const { Cart, Book, User } = require('../models');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// Get user's cart
router.get('/', authenticateToken, requireRole('buyer'), async (req, res) => {
  try {
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Book,
          as: 'book',
          include: [{ model: User, as: 'seller', attributes: ['name'] }],
        },
      ],
    });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add item to cart
router.post('/add', authenticateToken, requireRole('buyer'), async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    if (!bookId) {
      return res.status(400).json({ error: 'Book ID is required' });
    }

    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const existingCartItem = await Cart.findOne({
      where: { userId: req.user.id, bookId },
    });

    if (existingCartItem) {
      const newQuantity = existingCartItem.quantity + parseInt(quantity);
      if (book.stock < newQuantity) {
        return res.status(400).json({ error: 'Insufficient stock' });
      }
      await existingCartItem.update({ quantity: newQuantity });
      res.json(existingCartItem);
    } else {
      const cartItem = await Cart.create({
        userId: req.user.id,
        bookId,
        quantity: parseInt(quantity),
      });
      res.status(201).json(cartItem);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update cart item quantity
router.put('/:id', authenticateToken, requireRole('buyer'), async (req, res) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Valid quantity is required' });
    }

    const cartItem = await Cart.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [{ model: Book, as: 'book' }],
    });

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    if (cartItem.book.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    await cartItem.update({ quantity: parseInt(quantity) });
    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove item from cart
router.delete('/:id', authenticateToken, requireRole('buyer'), async (req, res) => {
  try {
    const cartItem = await Cart.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    await cartItem.destroy();
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;