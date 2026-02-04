const express = require('express');
const router = express.Router();
const pokemonRoutes = require('./pokemon');
// const adminRoutes = require('./admin'); // Example of future scaling

// Mount sub-routers
router.use('/pokemon', pokemonRoutes);

module.exports = router;