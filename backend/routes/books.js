const express = require('express');
const multer = require('multer');
const path = require('path');
const { Book, User } = require('../models');
const { authenticateToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Get all books (public)
router.get('/', async (req, res) => {
  try {
    const books = await Book.findAll({
      include: [{ model: User, as: 'seller', attributes: ['name'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get book by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [{ model: User, as: 'seller', attributes: ['name'] }],
    });
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create book (seller only)
router.post('/', authenticateToken, requireRole('seller'), upload.single('image'), async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;

    if (!title || !description || !price) {
      return res.status(400).json({ error: 'Title, description, and price are required' });
    }

    const book = await Book.create({
      title,
      description,
      price: parseFloat(price),
      stock: parseInt(stock) || 0,
      image: req.file ? req.file.filename : null,
      sellerId: req.user.id,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get seller's books
router.get('/seller/my-books', authenticateToken, requireRole('seller'), async (req, res) => {
  try {
    const books = await Book.findAll({
      where: { sellerId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update book (seller only, own books)
router.put('/:id', authenticateToken, requireRole('seller'), upload.single('image'), async (req, res) => {
  try {
    const book = await Book.findOne({
      where: { id: req.params.id, sellerId: req.user.id },
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found or not authorized' });
    }

    const { title, description, price, stock } = req.body;
    const updateData = {};

    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (price) updateData.price = parseFloat(price);
    if (stock !== undefined) updateData.stock = parseInt(stock);
    if (req.file) updateData.image = req.file.filename;

    await book.update(updateData);
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;