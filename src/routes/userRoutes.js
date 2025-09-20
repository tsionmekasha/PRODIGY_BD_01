// userRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, getAllUsers, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const authenticateJWT = require('../middleware/authenticateJWT');
const authorize = require('../middleware/authorize');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes (remove the extra /users)
router.get('/', authenticateJWT, authorize(['admin', 'owner']), getAllUsers);
router.get('/:id', authenticateJWT, authorize(['admin', 'owner', 'user']), getUserById);
router.put('/:id', authenticateJWT, authorize(['admin', 'owner']), updateUser);
router.delete('/:id', authenticateJWT, authorize(['admin']), deleteUser);

module.exports = router;
