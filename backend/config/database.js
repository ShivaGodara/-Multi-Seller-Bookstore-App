const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: process.env.DATABASE_URL.includes('postgresql') ? 'postgres' : 'sqlite',
  storage: process.env.DATABASE_URL.includes('sqlite') ? './database.sqlite' : undefined,
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
});

module.exports = sequelize;