const Booking = require('../models/Booking');
const Car = require('../models/Car');
const User = require('../models/User');

const bookingController = {
  // Create a new booking
  async createBooking(req, res) {
    try {
      const {
        carId,
        pickupDate,
        returnDate,
        pickupLocation,
        returnLocation,
        firstName,
        lastName,
        email,
        phone,
        drivingLicense,
        passengers,
        additionalRequests
      } = req.body;

      const userId = req.user.id;

      // Validate dates
      const pickup = new Date(pickupDate);
      const returnDt = new Date(returnDate);
      const now = new Date();

      if (pickup < now) {
        return res.status(400).json({
          success: false,
          message: 'Pickup date cannot be in the past'
        });
      }

      if (returnDt <= pickup) {
        return res.status(400).json({
          success: false,
          message: 'Return date must be after pickup date'
        });
      }

      // Check if car exists and is available
      const car = await Car.findByPk(carId);
      if (!car) {
        return res.status(404).json({
          success: false,
          message: 'Car not found'
        });
      }

      if (!car.available) {
        return res.status(400).json({
          success: false,
          message: 'Car is not available for booking'
        });
      }

      // Create booking
      const booking = await Booking.create({
        userId,
        carId,
        pickupDate: pickup,
        returnDate: returnDt,
        pickupLocation,
        returnLocation,
        firstName,
        lastName,
        email,
        phone,
        drivingLicense,
        passengers: passengers || 1,
        additionalRequests,
        status: 'pending'
      });

      // Fetch booking with car details
      const bookingWithDetails = await Booking.findByPk(booking.id, {
        include: [
          { model: Car, as: 'Car' },
          { model: User, as: 'User', attributes: ['id', 'name', 'email'] }
        ]
      });

      res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        data: bookingWithDetails
      });
    } catch (error) {
      console.error('Create booking error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create booking',
        error: error.message
      });
    }
  },

  // Get all bookings (admin only)
  async getAllBookings(req, res) {
    try {
      const bookings = await Booking.findAll({
        include: [
          { model: Car, as: 'Car' },
          { model: User, as: 'User', attributes: ['id', 'name', 'email'] }
        ],
        order: [['createdAt', 'DESC']]
      });

      res.json({
        success: true,
        data: bookings
      });
    } catch (error) {
      console.error('Get all bookings error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch bookings',
        error: error.message
      });
    }
  },

  // Get user's bookings
  async getUserBookings(req, res) {
    try {
      const userId = req.user.id;

      const bookings = await Booking.findAll({
        where: { userId },
        include: [
          { model: Car, as: 'Car' },
          { model: User, as: 'User', attributes: ['id', 'name', 'email'] }
        ],
        order: [['createdAt', 'DESC']]
      });

      res.json({
        success: true,
        data: bookings
      });
    } catch (error) {
      console.error('Get user bookings error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch user bookings',
        error: error.message
      });
    }
  },

  // Get booking by ID
  async getBookingById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const whereClause = { id };
      if (userRole !== 'admin') {
        whereClause.userId = userId;
      }

      const booking = await Booking.findOne({
        where: whereClause,
        include: [
          { model: Car, as: 'Car' },
          { model: User, as: 'User', attributes: ['id', 'name', 'email'] }
        ]
      });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      res.json({
        success: true,
        data: booking
      });
    } catch (error) {
      console.error('Get booking by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch booking',
        error: error.message
      });
    }
  },

  // Update booking
  async updateBooking(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const whereClause = { id };
      if (userRole !== 'admin') {
        whereClause.userId = userId;
      }

      const booking = await Booking.findOne({ where: whereClause });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      // Only allow updates if booking is pending
      if (booking.status !== 'pending' && userRole !== 'admin') {
        return res.status(400).json({
          success: false,
          message: 'Cannot update confirmed or cancelled bookings'
        });
      }

      await booking.update(req.body);

      const updatedBooking = await Booking.findByPk(booking.id, {
        include: [
          { model: Car, as: 'Car' },
          { model: User, as: 'User', attributes: ['id', 'name', 'email'] }
        ]
      });

      res.json({
        success: true,
        message: 'Booking updated successfully',
        data: updatedBooking
      });
    } catch (error) {
      console.error('Update booking error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update booking',
        error: error.message
      });
    }
  },

  // Delete/Cancel booking
  async deleteBooking(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const whereClause = { id };
      if (userRole !== 'admin') {
        whereClause.userId = userId;
      }

      const booking = await Booking.findOne({ where: whereClause });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      if (userRole === 'admin') {
        // Admin can delete completely
        await booking.destroy();
      } else {
        // Users can only cancel
        if (booking.status === 'cancelled') {
          return res.status(400).json({
            success: false,
            message: 'Booking is already cancelled'
          });
        }
        await booking.update({ status: 'cancelled' });
      }

      res.json({
        success: true,
        message: userRole === 'admin' ? 'Booking deleted successfully' : 'Booking cancelled successfully'
      });
    } catch (error) {
      console.error('Delete booking error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete booking',
        error: error.message
      });
    }
  }
};

module.exports = bookingController;