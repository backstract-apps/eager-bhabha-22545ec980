const { DataSource } = require('typeorm');
const { Notes } = require('../models/models');

let dataSourceOptions = {};

dataSourceOptions = {
  type: 'sqlite',
  database: process.env.DB_SQLITE_PATH || './sqlite.db',
  // synchronize: process.env.NODE_ENV === 'production',
  synchronize: true,
  logging: process.env.NODE_ENV === 'production',
  entities: [Notes],
};


const AppDataSource = new DataSource(dataSourceOptions)

const initializeDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('✅ SQLite database connection established successfully');
  } catch (error) {
    console.error('❌ Error during database initialization:', error);
    throw error;
  }
};

module.exports = { AppDataSource, initializeDatabase };