import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaHeart } from "react-icons/fa";
import {
  FiCornerUpLeft,
  FiHeart,
  FiTrash2,
  FiUser,
  FiX,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import UserHoverCard from "../../components/common/UserHoverCard";
import { replyService } from "../../services/reply.service";
import { timeAgo } from "../../utils/timeAgo";
import { showGamificationToast } from "../../utils/gamificationToast";

const ReplySection = ({ commentId }) => {
  const { user, isAuthenticated } = useAuth();
  const currentUserId = user?.id || user?._id;

  const [replies, setReplies] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null); // { id, username } | null

  const fetchReplies = async () => {
    try {
      const response = await replyService.getReplies(commentId);
      setReplies(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReplies();
  }, [commentId]);

  const handleReply = async () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    if (!text.trim()) return;

    try {
      setLoading(true);

      const response = await replyService.createReply(
        commentId,
        {
          text,
          parentReply: replyingTo?.id || null,
        }
      );

      setText("");
      setReplyingTo(null);
      await fetchReplies();

      toast.success("Reply added.");

      showGamificationToast(response.gamification);
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
          "Unable to add reply."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (replyId) => {
    try {
      await replyService.toggleLike(replyId);
      await fetchReplies();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (replyId) => {
    try {
      await replyService.deleteReply(replyId);

      await fetchReplies();

      toast.success("Reply deleted.");
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
          "Unable to delete reply."
      );
    }
  };

  const startReplyTo = (reply) => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    setReplyingTo({
      id: reply._id,
      username: reply.user.username,
    });
  };

  // All descendants of a root reply, flattened into a
  // single indented list (any depth), sorted by time —
  // avoids runaway visual indentation while still using
  // the full parentReply chain from the backend.
  const getDescendants = (rootId) => {
    const result = [];
    const stack = [rootId];
    const seen = new Set();

    while (stack.length) {
      const current = stack.pop();

      replies.forEach((r) => {
        const parentId =
          r.parentReply?._id || r.parentReply;

        if (
          parentId === current &&
          !seen.has(r._id)
        ) {
          seen.add(r._id);
          result.push(r);
          stack.push(r._id);
        }
      });
    }

    return result.sort(
      (a, b) =>
        new Date(a.createdAt) - new Date(b.createdAt)
    );
  };

  const rootReplies = replies.filter(
    (r) => !r.parentReply
  );

  const replyById = (id) =>
    replies.find((r) => r._id === id);

  const renderReply = (reply, isNested) => {
    const parentId =
      reply.parentReply?._id || reply.parentReply;

    const parentAuthor = parentId
      ? replyById(parentId)?.user?.username
      : null;

    return (
      <div
        key={reply._id}
        className={`group relative rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white ${
          isNested ? "mt-3" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UserHoverCard username={reply.user.username}>
              {reply.user.avatar ? (
                <img
                  src={reply.user.avatar}
                  alt={reply.user.fullName}
                  className="h-9 w-9 cursor-pointer rounded-full object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-50">
                  <FiUser className="text-blue-600" />
                </div>
              )}
            </UserHoverCard>

            <div>
              <UserHoverCard username={reply.user.username}>
                <p className="cursor-pointer font-semibold text-slate-900 transition hover:text-blue-600">
                  {reply.user.fullName}
                </p>
              </UserHoverCard>

              <UserHoverCard username={reply.user.username}>
                <p className="cursor-pointer text-xs text-slate-500 transition hover:text-blue-600">
                  @{reply.user.username} •{" "}
                  {timeAgo(reply.createdAt)}
                </p>
              </UserHoverCard>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => handleLike(reply._id)}
              className="flex items-center gap-1 text-rose-500 transition hover:scale-110"
            >
              {reply.likedBy?.some(
                (id) => id.toString() === currentUserId
              ) ? (
                <FaHeart />
              ) : (
                <FiHeart />
              )}

              <span className="text-xs">
                {reply.likedBy?.length || 0}
              </span>
            </button>

            {reply.user._id === currentUserId && (
              <button
                onClick={() => handleDelete(reply._id)}
                className="text-red-600 transition hover:scale-110 hover:text-red-500"
              >
                <FiTrash2 />
              </button>
            )}
          </div>
        </div>

        {isNested && parentAuthor && (
          <p className="mt-3 text-xs font-medium text-blue-600">
            Replying to @{parentAuthor}
          </p>
        )}

        <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
          {reply.text}
        </p>

        <button
          onClick={() => startReplyTo(reply)}
          className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiCornerUpLeft size={13} />
          Reply
        </button>
      </div>
    );
  };

  return (
    <div className="relative ml-14 mt-5 border-l border-slate-200 pl-6">
      <div className="sticky top-0 z-10 mb-5 rounded-2xl bg-white/90 p-2 backdrop-blur shadow-sm">
        {replyingTo && (
          <div className="mb-2 flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            <span>
              Replying to @{replyingTo.username}
            </span>

            <button
              onClick={() => setReplyingTo(null)}
              className="rounded-full p-1 hover:bg-blue-100"
            >
              <FiX size={14} />
            </button>
          </div>
        )}

        <div className="flex gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              replyingTo
                ? `Reply to @${replyingTo.username}...`
                : "Write something helpful..."
            }
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900 outline-none transition focus:border-blue-500 placeholder:text-slate-400"
          />

          <button
            onClick={handleReply}
            disabled={loading}
            className="rounded-xl bg-blue-600 px-5 font-semibold text-white shadow-sm transition-all duration-300 hover:scale-105 hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Replying..." : "Reply"}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {replies.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-500">
            No replies yet. Be the first to reply.
          </div>
        )}

        {rootReplies.map((root) => (
          <div key={root._id}>
            {renderReply(root, false)}

            {getDescendants(root._id).length > 0 && (
              <div className="ml-8 border-l border-slate-200 pl-4">
                {getDescendants(root._id).map((reply) =>
                  renderReply(reply, true)
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReplySection;