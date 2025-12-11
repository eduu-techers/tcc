const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE || './bancodedados.sqlite',
  logging: console.log,
});

module.exports = sequelize;