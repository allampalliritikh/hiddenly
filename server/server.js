require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

const notificationRoutes = require(
  "./src/routes/notification.routes"
);

const PORT = process.env.PORT || 5000;

app.use(
  "/api/notifications",
  notificationRoutes
);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `🚀 Hiddenly API running on http://localhost:${PORT}`
    );
  });
};

startServer();