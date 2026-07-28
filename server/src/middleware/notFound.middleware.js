// Catches any request that didn't match a defined route.
// Must be registered AFTER all other app.use(...) routes.
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

module.exports = notFound;