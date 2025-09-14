const sequelize = require('../config/database');
const { User, Book, Cart, Order } = require('../models');

const migrate = async () => {
  try {
    console.log('Starting database migration...');
    
    // Sync all models
    await sequelize.sync({ force: true });
    
    console.log('Database migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

migrate();