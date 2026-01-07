const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { validateUpdateUser } = require('../validators/user.validator');

// All routes require authentication
router.use(authenticate);

// User routes
router.get('/profile', userController.getProfile);
router.put('/profile', validateUpdateUser, userController.updateProfile);
router.delete('/profile', userController.deleteProfile);

// Admin routes
router.get('/', authorize('admin'), userController.getAllUsers);
router.get('/:id', authorize('admin'), userController.getUserById);
router.put('/:id', authorize('admin'), validateUpdateUser, userController.updateUser);
router.delete('/:id', authorize('admin'), userController.deleteUser);

module.exports = router;


