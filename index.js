const express = require('express');
const productRoutes = require('./src/routes/productRoutes');

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Product routes
app.use('/products', productRoutes);

// Basic error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

module.exports = app;
