const Notification = require("../models/notification.model");

const createNotification = async ({
  recipient,
  sender,
  type,
  place = null,
  experience = null,
  comment = null,
}) => {
  if (
    recipient.toString() === sender.toString()
  ) {
    return null;
  }

  return await Notification.create({
    recipient,
    sender,
    type,
    place,
    experience,
    comment,
  });
};

const getNotifications = async (
  userId
) => {
  return await Notification.find({
    recipient: userId,
  })
    .populate(
      "sender",
      "fullName username avatar"
    )
    .populate("place", "name")
    .populate("experience", "title")
    .sort({ createdAt: -1 });
};

const markAllAsRead = async (
  userId
) => {
  await Notification.updateMany(
    {
      recipient: userId,
      isRead: false,
    },
    {
      isRead: true,
    }
  );

  return true;
};

module.exports = {
  createNotification,
  getNotifications,
  markAllAsRead,
};