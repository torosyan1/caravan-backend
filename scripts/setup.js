const { sequelize } = require('../config/database');
const Car = require('../models/Car');
const User = require('../models/User');
const Booking = require('../models/Booking');

async function setupDatabase() {
  try {
    console.log('Setting up database...');
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync all models
    await sequelize.sync({ force: true });
    console.log('✅ All models were synchronized successfully.');

    console.log('✅ Database setup completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();