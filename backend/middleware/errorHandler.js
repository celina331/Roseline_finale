exports.notFound = (req, res) =>
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });

// eslint-disable-next-line no-unused-vars
exports.errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ success: false, message: "Invalid JSON body" });
  if (err.name === "ValidationError")
    return res.status(400).json({ success: false, message: Object.values(err.errors).map((e) => e.message).join(", ") });
  if (err.name === "CastError")
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  if (err.code === 11000)
    return res.status(409).json({ success: false, message: "Duplicate value" });
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
};
