const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

// Public routes
router.get('/', carController.getAllCars);
router.get('/:id', carController.getCarById);

// Protected admin routes
router.post('/', authenticateToken, requireAdmin, carController.createCar);
router.put('/:id', authenticateToken, requireAdmin, carController.updateCar);
router.delete('/:id', authenticateToken, requireAdmin, carController.deleteCar);

module.exports = router;