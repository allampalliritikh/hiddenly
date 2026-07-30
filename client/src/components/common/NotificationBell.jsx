import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiBell } from "react-icons/fi";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { notificationService } from "../../services/notification.service";

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const queryClient = useQueryClient();

  // React Query handles the polling, caching, and
  // dedupes requests if multiple components ever ask
  // for notifications at once — replaces the manual
  // setInterval + useState/useEffect combo.
  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const response =
        await notificationService.getNotifications();
      return response.data;
    },
    refetchInterval: 10000,
  });

  const markAllReadMutation = useMutation({
    mutationFn: notificationService.markAllAsRead,
    onSuccess: () => {
      queryClient.setQueryData(
        ["notifications"],
        (prev = []) =>
          prev.map((n) => ({ ...n, isRead: true }))
      );
    },
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const unreadCount = notifications.filter(
    (n) => !n.isRead
  ).length;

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

  return (
    <div
      className="relative"
      ref={dropdownRef}
    >
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        <FiBell
          size={22}
          className="text-slate-600"
        />

        {unreadCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-4 w-96 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

          <div className="flex items-center justify-between border-b border-slate-100 p-4">

            <h3 className="text-lg font-bold text-slate-900">
              Notifications
            </h3>

            <button
              onClick={() => markAllReadMutation.mutate()}
              className="text-sm font-medium text-blue-600"
            >
              Mark all read
            </button>

          </div>

          <div className="max-h-96 overflow-y-auto">

            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                No notifications
              </div>
            ) : (
              notifications.map(
                (notification) => (
                  <Link
                    key={notification._id}
                    to={`/profile/${notification.sender.username}`}
                    onClick={() =>
                      setOpen(false)
                    }
                    className={`block border-b border-slate-100 p-4 transition hover:bg-slate-50 ${
                      !notification.isRead
                        ? "bg-blue-50/60"
                        : ""
                    }`}
                  >
                    <div className="flex gap-3">

                      {notification.sender.avatar ? (
                        <img
                          src={
                            notification.sender
                              .avatar
                          }
                          alt=""
                          className="h-11 w-11 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-11 w-11 rounded-full bg-blue-600" />
                      )}

                      <div>

                        <p className="text-sm text-slate-900">
                          <span className="font-semibold">
                            {
                              notification.sender
                                .fullName
                            }
                          </span>{" "}
                          {getMessage(
                            notification
                          )}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {new Date(
                            notification.createdAt
                          ).toLocaleString()}
                        </p>

                      </div>

                    </div>
                  </Link>
                )
              )
            )}

          </div>

        </div>
      )}
    </div>
  );
};

export default NotificationBell;