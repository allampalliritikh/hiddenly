import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { notificationService } from "../../services/notification.service";

const Notifications = () => {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response =
          await notificationService.getNotifications();

        setNotifications(response.data);

        await notificationService.markAllAsRead();
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const getMessage = (notification) => {
    switch (notification.type) {
      case "follow":
        return "started following you";

      case "place_like":
        return "liked your place";

      case "experience_like":
        return "liked your experience";

      case "experience_comment":
        return "commented on your experience";

      case "comment_reply":
        return "replied to your comment";

      default:
        return "sent a notification";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-10 text-4xl font-bold text-slate-900">
        Notifications
      </h1>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
            No notifications yet.
          </div>
        ) : (
          notifications.map((notification) => (
            <Link
              key={notification._id}
              to={`/profile/${notification.sender.username}`}
              className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              {notification.sender.avatar ? (
                <img
                  src={notification.sender.avatar}
                  alt=""
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="h-14 w-14 rounded-full bg-blue-600" />
              )}

              <div className="flex-1">
                <p className="text-slate-900">
                  <span className="font-semibold">
                    {notification.sender.fullName}
                  </span>{" "}
                  {getMessage(notification)}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {new Date(
                    notification.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
};

export default Notifications;