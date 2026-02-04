// backend/src/routes/pokemon.js
const express = require('express');
const router = express.Router();
const pokemonService = require('../services/pokemonService');
const { paginationGuard, apiLimiter } = require('../middleware/guards');

// Apply rate limiting specifically to Pokemon endpoints
router.use(apiLimiter);

// 1. GET All (Sorted & Paginated)
router.get('/', paginationGuard, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 5;

        // Call the service (Singleton)
        const all = await pokemonService.getSortedList();
        
        const start = (page - 1) * limit;
        const data = all.slice(start, start + limit);
        
        if (data.length === 0) {
            return res.status(404).json({ error: "No Pokémon found on this page." });
        }

        res.json({
            data,
            hasNext: start + limit < all.length,
            hasPrev: page > 1
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Pokémon list" });
    }
});

// 2. GET Single Detail
router.get('/:idOrName', async (req, res) => {
    try {
        const data = await pokemonService.getDetails(req.params.idOrName);
        res.json(data);
    } catch (error) {
        res.status(404).json({ error: "Pokémon not found" });
    }
});

module.exports = router;