const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes
router.get('/profile/:id', authenticateToken, userController.getUserById);
router.put('/profile/:id', authenticateToken, userController.updateUser);

// Admin only routes
router.get('/', authenticateToken, requireAdmin, userController.getAllUsers);
router.delete('/:id', authenticateToken, requireAdmin, userController.deleteUser);

module.exports = router;