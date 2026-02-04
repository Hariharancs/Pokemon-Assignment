const rateLimit = require('express-rate-limit');

// Rate Limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    message: { error: "Too many requests. Please slow down." }
});

// Guard Middleware: Validates inputs before reaching the controller/business logic
const paginationGuard = (req, res, next) => {
    const page = parseInt(req.query.page);
    if (req.query.page && (isNaN(page) || page < 1)) {
        return res.status(400).json({ error: "Invalid page number. Must be a positive integer." });
    }
    next();
};

module.exports = { apiLimiter, paginationGuard };