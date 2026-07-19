const notificationService = require("../services/notification.service");

const getNotifications = async (req, res) => {
  try {
    const notifications =
      await notificationService.getNotifications(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const markAllAsRead = async (req, res) => {
  try {
    await notificationService.markAllAsRead(
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Notifications marked as read.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getNotifications,
  markAllAsRead,
};