const User = require('./User');
const Book = require('./Book');
const Cart = require('./Cart');
const Order = require('./Order');

// Define associations
User.hasMany(Book, { foreignKey: 'sellerId', as: 'books' });
Book.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

User.hasMany(Cart, { foreignKey: 'userId', as: 'cartItems' });
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Cart.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

User.hasMany(Order, { foreignKey: 'buyerId', as: 'purchases' });
User.hasMany(Order, { foreignKey: 'sellerId', as: 'sales' });
Order.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
Order.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
Order.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

module.exports = {
  User,
  Book,
  Cart,
  Order,
};