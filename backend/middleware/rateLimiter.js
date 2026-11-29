const rateLimit = require("express-rate-limit");

const make = (limit, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ success: false, message }),
  });

// 100 requests / 15 min for the whole API
exports.generalLimiter = make(100, "Too many requests, please try again in 15 minutes.");
// 5 requests / 15 min per IP for login
exports.loginLimiter = make(5, "Too many login attempts, please try again in 15 minutes.");
