import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2, FiUser } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import UserHoverCard from "../../components/common/UserHoverCard";
import { commentService } from "../../services/comment.service";
import { timeAgo } from "../../utils/timeAgo";
import { showGamificationToast } from "../../utils/gamificationToast";
import ReplySection from "./ReplySection";

const CommentSection = ({ experienceId }) => {
  const { user, isAuthenticated } = useAuth();

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeReply, setActiveReply] = useState(null);

  const fetchComments = async () => {
    try {
      const response =
        await commentService.getCommentsByExperience(
          experienceId
        );

      setComments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [experienceId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    if (!text.trim()) return;

    try {
      setLoading(true);

      const response = await commentService.createComment(
        experienceId,
        text
      );

      setText("");
      await fetchComments();

      toast.success("Comment added.");

      showGamificationToast(response.gamification);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to add comment."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);

      await fetchComments();

      toast.success("Comment deleted.");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to delete comment."
      );
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="flex items-center gap-3 text-2xl font-semibold text-slate-900">
          Comments

          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600">
            {comments.length}
          </span>
        </h3>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-8 flex gap-3"
      >
        <input
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          placeholder="Share your thoughts..."
          className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500"
        />

        <button
          disabled={loading}
          className="rounded-2xl bg-blue-600 px-6 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </form>

      {comments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-slate-500">
          No comments yet. Be the first to comment.
        </div>
      ) : (
        <div className="space-y-5">
          {comments.map((comment) => (
            <div
              key={comment._id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-blue-300 hover:bg-white"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <UserHoverCard
                    username={comment.user.username}
                  >
                    {comment.user.avatar ? (
                      <img
                        src={comment.user.avatar}
                        alt={comment.user.fullName}
                        className="h-11 w-11 cursor-pointer rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-blue-50">
                        <FiUser className="text-blue-600" />
                      </div>
                    )}
                  </UserHoverCard>

                  <div>
                    <UserHoverCard
                      username={comment.user.username}
                    >
                      <p className="cursor-pointer font-semibold text-slate-900 transition hover:text-blue-600">
                        {comment.user.fullName}
                      </p>
                    </UserHoverCard>

                    <UserHoverCard
                      username={comment.user.username}
                    >
                      <p className="cursor-pointer text-sm text-slate-500 transition hover:text-blue-600">
                        @{comment.user.username} •{" "}
                        {timeAgo(comment.createdAt)}
                      </p>
                    </UserHoverCard>
                  </div>
                </div>

                {user?._id === comment.user._id && (
                  <button
                    onClick={() =>
                      handleDelete(comment._id)
                    }
                    className="text-red-600 transition hover:scale-110 hover:text-red-500"
                  >
                    <FiTrash2 size={18} />
                  </button>
                )}
              </div>

              <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-600">
                {comment.text}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setActiveReply(
                        activeReply === comment._id
                          ? null
                          : comment._id
                      )
                    }
                    className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 transition-all hover:border-blue-300 hover:bg-blue-100"
                  >
                    {activeReply === comment._id
                      ? "Hide Replies"
                      : "Reply"}
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  {activeReply === comment._id
                    ? "Replies are shown below"
                    : "Tap Reply to join the discussion"}
                </p>
              </div>

              {activeReply === comment._id && (
                <ReplySection
                  commentId={comment._id}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;