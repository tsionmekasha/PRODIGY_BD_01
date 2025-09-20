// src/controllers/userController.js
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const redisClient = require('../config/redis');
const { registerSchema, loginSchema } = require('../utils/validate');

const saltRounds = 10;

// --- REGISTER ---
const register = async (req, res) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { name, email, age, password } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Force role to 'user'
    const user = await User.create({ name, email, age, password: hashedPassword, role: 'user' });

    res.status(201).json({ id: user.id, name, email, age, role: user.role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- LOGIN ---
const login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN } // e.g., "1h" in your .env
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- GET ALL USERS ---
const getAllUsers = async (req, res) => {
  try {
    const cached = await redisClient.get('all_users');
    if (cached) return res.json(JSON.parse(cached));

    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    await redisClient.setEx('all_users', parseInt(process.env.REDIS_TTL), JSON.stringify(users));
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- GET USER BY ID ---
const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- UPDATE USER ---
const updateUser = async (req, res) => {
  try {
    const { name, email, age, role } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Only admin or owner can update roles
    if (role && !['admin', 'owner'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Only admin/owner can update roles' });
    }

    await user.update({ name, email, age, role });
    await redisClient.del('all_users');
    res.json({ message: 'User updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- DELETE USER ---
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.destroy();
    await redisClient.del('all_users');
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { register, login, getAllUsers, getUserById, updateUser, deleteUser };
