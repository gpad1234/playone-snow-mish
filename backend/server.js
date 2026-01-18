const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { initDatabase } = require('./src/config/database');

// Load environment variables from root directory
dotenv.config({ path: path.join(__dirname, '../.env') });

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize SQLite database
initDatabase().then(() => {
  // Routes
  app.use('/api/auth', require('./src/routes/authRoutes'));
  app.use('/api/behaviors', require('./src/routes/behaviorRoutes'));
  app.use('/api/scrape', require('./src/routes/scrapeRoutes'));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Animal Behavior API is running' });
  });

  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
      error: 'Something went wrong!', 
      message: err.message 
    });
  });

  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

module.exports = app;
