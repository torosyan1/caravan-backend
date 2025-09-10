require('dotenv').config();
const { sequelize } = require('../config/database');
const { Car, User, Booking } = require('../models');
const bcrypt = require('bcrypt');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await Booking.destroy({ where: {} });
    await Car.destroy({ where: {} });
    await User.destroy({ where: {} });

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@caravan.am',
      password: adminPassword,
      role: 'admin'
    });

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10);
    const testUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: userPassword,
      role: 'user'
    });

    // Create sample cars
    const cars = [
      {
        name: 'BMW X5',
        brand: 'BMW',
        model: 'X5',
        category: 'SUV',
        price: 120.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Leather Seats'],
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500',
        rating: 4.8,
        reviewCount: 124,
        available: true,
        popular: true,
        brandLogo: '/images/BMW.jpg'
      },
      {
        name: 'Mercedes C-Class',
        brand: 'Mercedes',
        model: 'C-Class',
        category: 'Sedan',
        price: 95.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Premium Sound'],
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500',
        rating: 4.7,
        reviewCount: 89,
        available: true,
        popular: true,
        brandLogo: 'https://logos-world.net/wp-content/uploads/2020/04/Mercedes-Logo.png'
      },
      {
        name: 'Audi A4',
        brand: 'Audi',
        model: 'A4',
        category: 'Sedan',
        price: 85.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Sunroof'],
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500',
        rating: 4.6,
        reviewCount: 67,
        available: true,
        popular: false,
        brandLogo: '/images/Audi.jpg'
      },
      {
        name: 'Toyota Camry',
        brand: 'Toyota',
        model: 'Camry',
        category: 'Sedan',
        price: 65.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'Bluetooth', 'Backup Camera', 'USB Ports'],
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500',
        rating: 4.5,
        reviewCount: 156,
        available: true,
        popular: true,
        brandLogo: 'https://logos-world.net/wp-content/uploads/2020/03/Toyota-Logo.png'
      },
      {
        name: 'Honda CR-V',
        brand: 'Honda',
        model: 'CR-V',
        category: 'SUV',
        price: 75.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'All-Wheel Drive'],
        image: 'https://images.unsplash.com/photo-1549399736-3b9c2b3f3b0f?w=500',
        rating: 4.4,
        reviewCount: 92,
        available: true,
        popular: false,
        brandLogo: 'https://logos-world.net/wp-content/uploads/2020/04/Honda-Logo.png'
      },
      {
        name: 'Ford Mustang',
        brand: 'Ford',
        model: 'Mustang',
        category: 'Sports',
        price: 150.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'Premium Sound', 'Sport Mode', 'Leather Seats'],
        image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=500',
        rating: 4.9,
        reviewCount: 78,
        available: true,
        popular: true,
        brandLogo: 'https://logos-world.net/wp-content/uploads/2020/03/Ford-Logo.png'
      },
      {
        name: 'Nissan Altima',
        brand: 'Nissan',
        model: 'Altima',
        category: 'Sedan',
        price: 60.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'Bluetooth', 'Backup Camera', 'Keyless Entry'],
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=500',
        rating: 4.3,
        reviewCount: 134,
        available: true,
        popular: false,
        brandLogo: 'https://logos-world.net/wp-content/uploads/2020/04/Nissan-Logo.png'
      },
      {
        name: 'Chevrolet Tahoe',
        brand: 'Chevrolet',
        model: 'Tahoe',
        category: 'SUV',
        price: 140.00,
        currency: 'USD',
        period: 'daily',
        features: ['Air Conditioning', 'GPS Navigation', '3rd Row Seating', '4WD'],
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500',
        rating: 4.6,
        reviewCount: 45,
        available: true,
        popular: false,
        brandLogo: '/images/Chevrolet.jpg'
      }
    ];

    const createdCars = await Car.bulkCreate(cars);
    console.log(`✅ Created ${createdCars.length} cars`);

    // Create sample bookings
    const bookings = [
      {
        userId: testUser.id,
        carId: createdCars[0].id,
        pickupDate: new Date('2025-09-15'),
        returnDate: new Date('2025-09-18'),
        pickupLocation: 'Yerevan Airport',
        returnLocation: 'Yerevan Airport',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+374-99-123456',
        drivingLicense: 'DL123456789',
        passengers: 2,
        additionalRequests: 'Please have the car ready by 10 AM',
        status: 'confirmed'
      },
      {
        userId: testUser.id,
        carId: createdCars[3].id,
        pickupDate: new Date('2025-10-01'),
        returnDate: new Date('2025-10-05'),
        pickupLocation: 'Downtown Yerevan',
        returnLocation: 'Downtown Yerevan',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+374-99-123456',
        drivingLicense: 'DL123456789',
        passengers: 4,
        additionalRequests: '',
        status: 'pending'
      }
    ];

    const createdBookings = await Booking.bulkCreate(bookings);
    console.log(`✅ Created ${createdBookings.length} bookings`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📋 Demo Accounts:');
    console.log('👤 Admin: admin@caravan.am / admin123');
    console.log('👤 User: john@example.com / user123');
    console.log(`\n🚗 Created ${createdCars.length} cars`);
    console.log(`📅 Created ${createdBookings.length} bookings`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Run seeding if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('✅ Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = seedDatabase;