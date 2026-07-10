require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const requireAuth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev')); // Dev-friendly logging

// Public Routes
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date(),
        env: process.env.NODE_ENV || 'development'
    });
});

// Guarded Route Example (Phase 0 Deliverable confirmation)
app.get('/api/protected-demo', requireAuth, (req, res) => {
    res.status(200).json({
        message: 'Successfully reached protected route!',
        user: req.user
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled Server Error:', err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred.'
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`NovaResearch AI Backend running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Health Check: http://localhost:${PORT}/api/health`);
    console.log(`=================================================`);
});

module.exports = app;
