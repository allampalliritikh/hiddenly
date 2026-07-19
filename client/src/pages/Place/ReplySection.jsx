import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaHeart } from "react-icons/fa";
import { FiHeart, FiTrash2, FiUser } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import UserHoverCard from "../../components/common/UserHoverCard";
import { replyService } from "../../services/reply.service";
import { timeAgo } from "../../utils/timeAgo";

const ReplySection = ({ commentId }) => {
  const { user, isAuthenticated } = useAuth();

  const [replies, setReplies] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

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

      await replyService.createReply(commentId, {
        text,
      });

      setText("");
      await fetchReplies();

      toast.success("Reply added.");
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

  return (
    <div className="relative ml-14 mt-5 border-l border-white/10 pl-6">
      <div className="sticky top-0 z-10 mb-5 flex gap-3 rounded-2xl bg-slate-950/70 p-2 backdrop-blur">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something helpful..."
          className="flex-1 rounded-xl border border-white/10 bg-slate-900/60 p-3 text-white outline-none transition focus:border-cyan-500 placeholder:text-slate-500"
        />

        <button
          onClick={handleReply}
          disabled={loading}
          className="rounded-xl bg-cyan-500 px-5 font-semibold text-slate-950 transition-all duration-300 hover:scale-105 hover:bg-cyan-400 disabled:opacity-60"
        >
          {loading ? "Replying..." : "Reply"}
        </button>
      </div>

      <div className="space-y-4">
        {replies.length === 0 && (
          <div className="rounded-xl border border-dashed border-white/10 py-8 text-center text-sm text-slate-500">
            No replies yet. Be the first to reply.
          </div>
        )}

        {replies.map((reply) => (
          <div
            key={reply._id}
            className="group relative rounded-2xl border border-white/10 bg-slate-900/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:bg-slate-900/70"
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
                    <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-cyan-500/20">
                      <FiUser className="text-cyan-400" />
                    </div>
                  )}
                </UserHoverCard>

                <div>
                  <UserHoverCard username={reply.user.username}>
                    <p className="cursor-pointer font-semibold text-white transition hover:text-cyan-400">
                      {reply.user.fullName}
                    </p>
                  </UserHoverCard>

                  <UserHoverCard username={reply.user.username}>
                    <p className="cursor-pointer text-xs text-slate-500 transition hover:text-cyan-400">
                      @{reply.user.username} •{" "}
                      {timeAgo(reply.createdAt)}
                    </p>
                  </UserHoverCard>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLike(reply._id)}
                  className="flex items-center gap-1 text-rose-400 transition hover:scale-110"
                >
                  {reply.likedBy?.some(
                    (id) =>
                      id.toString() ===
                      (user?._id || user?.id)
                  ) ? (
                    <FaHeart />
                  ) : (
                    <FiHeart />
                  )}

                  <span className="text-xs">
                    {reply.likedBy?.length || 0}
                  </span>
                </button>

                {reply.user._id ===
                  (user?._id || user?.id) && (
                  <button
                    onClick={() =>
                      handleDelete(reply._id)
                    }
                    className="text-red-400 transition hover:scale-110 hover:text-red-300"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>
            </div>

            <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">
              {reply.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReplySection;