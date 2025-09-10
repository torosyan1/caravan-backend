const Car = require('./Car');
const User = require('./User');
const Booking = require('./Booking');

// Define associations
User.hasMany(Booking, { foreignKey: 'userId', as: 'Bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'User' });

Car.hasMany(Booking, { foreignKey: 'carId', as: 'Bookings' });
Booking.belongsTo(Car, { foreignKey: 'carId', as: 'Car' });

module.exports = {
  Car,
  User,
  Booking
};