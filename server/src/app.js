const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const {
  apiLimiter,
} = require("./middleware/rateLimit.middleware");
const sanitizeInput = require("./middleware/sanitize.middleware");
const placeRoutes = require("./routes/place.routes");
const experienceRoutes = require("./routes/experience.routes");
const authRoutes = require("./routes/auth.routes");
const uploadRoutes = require("./routes/upload.routes");
const userRoutes = require("./routes/user.routes");
const commentRoutes = require("./routes/comment.routes");
const notificationRoutes = require("./routes/notification.routes");
const replyRoutes = require("./routes/reply.routes");
const reportRoutes = require("./routes/report.routes");
const searchRoutes = require("./routes/search.routes");
const collectionRoutes = require("./routes/collection.routes");
const adminRoutes = require("./routes/admin.routes");
const gamificationRoutes = require("./routes/gamification.routes");
const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/errorHandler.middleware");

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(sanitizeInput);
app.use("/api", apiLimiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/experiences", experienceRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/replies", replyRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/gamification", gamificationRoutes);

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Hiddenly API 🚀",
  });
});

// 404 handler — must come after all routes
app.use(notFound);

// Global error handler — must be registered last
app.use(errorHandler);

module.exports = app;