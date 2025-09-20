// index.js
require('dotenv').config();
const express = require('express');
const db = require('./src/config/database');
const redisClient = require('./src/config/redis');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect to PostgreSQL
    await db.sync();
    console.log('✅ PostgreSQL connected and models synced.');

    // Redis events
    redisClient.on('connect', () => {
      console.log('✅ Redis connected');
    });

    redisClient.on('error', (err) => {
      console.error('❌ Redis connection error:', err);
    });

    // Start Express server (outside of Redis events)
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Error starting server:', err.message);
  }
}

startServer();
