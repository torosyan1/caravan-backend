const Car = require('../models/Car');
// controllers/carController.js
const { Op } = require('sequelize');
// const Car = require('../models/Car');

const carController = {
  // Create a new car
  createCar: async (req, res) => {
    try {
      const car = await Car.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Car created successfully',
        data: car
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Failed to create car',
        error: error.message
      });
    }
  },

  // Get all cars with filtering and search
  getAllCars: async (req, res) => {
    try {
      const { category, minPrice, maxPrice, search, page = 1, limit = 10 } = req.query;
      const where = {};

      if (category) where.category = category;
      if (minPrice) where.price = { ...where.price, [Op.gte]: minPrice };
      if (maxPrice) where.price = { ...where.price, [Op.lte]: maxPrice };
      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { category: { [Op.like]: `%${search}%` } }
        ];
      }

      const offset = (page - 1) * limit;
      const cars = await Car.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      res.status(200).json({
        success: true,
        data: cars.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: cars.count,
          pages: Math.ceil(cars.count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch cars',
        error: error.message
      });
    }
  },

  // Get car by ID
  getCarById: async (req, res) => {
    try {
      const car = await Car.findByPk(req.params.id);
      if (!car) {
        return res.status(404).json({
          success: false,
          message: 'Car not found'
        });
      }
      res.status(200).json({
        success: true,
        data: car
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch car',
        error: error.message
      });
    }
  },

  // Update car
  updateCar: async (req, res) => {
    try {
      const car = await Car.findByPk(req.params.id);
      if (!car) {
        return res.status(404).json({
          success: false,
          message: 'Car not found'
        });
      }
      await car.update(req.body);
      res.status(200).json({
        success: true,
        message: 'Car updated successfully',
        data: car
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Failed to update car',
        error: error.message
      });
    }
  },

  // Delete car
  deleteCar: async (req, res) => {
    try {
      const car = await Car.findByPk(req.params.id);
      if (!car) {
        return res.status(404).json({
          success: false,
          message: 'Car not found'
        });
      }
      await car.destroy();
      res.status(200).json({
        success: true,
        message: 'Car deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete car',
        error: error.message
      });
    }
  }
};

module.exports = carController;