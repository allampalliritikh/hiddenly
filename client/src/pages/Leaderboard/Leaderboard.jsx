import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiAward, FiUser } from "react-icons/fi";

import { gamificationService } from "../../services/gamification.service";
import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/ui/PageHeader";

const RANK_STYLES = {
  1: "bg-amber-400 text-amber-950",
  2: "bg-slate-300 text-slate-800",
  3: "bg-orange-300 text-orange-950",
};

const Leaderboard = () => {
  const { user } = useAuth();
  const currentUsername = user?.username;

  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response =
          await gamificationService.getLeaderboard(50);

        setLeaderboard(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <>
      <PageHeader
        title="Leaderboard"
        subtitle="Top explorers ranked by XP earned across Hiddenly."
      />

      <section className="px-6 py-10">
        <div className="mx-auto max-w-3xl">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
              <FiAward
                size={32}
                className="mx-auto mb-4 text-slate-300"
              />
              <p className="text-lg font-semibold text-slate-900">
                No rankings yet
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {leaderboard.map((entry) => {
                const isSelf =
                  entry.username === currentUsername;

                return (
                  <Link
                    key={entry._id}
                    to={`/profile/${entry.username}`}
                    className={`flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                      isSelf
                        ? "border-blue-300 bg-blue-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${
                        RANK_STYLES[entry.rank] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {entry.rank}
                    </div>

                    {entry.avatar ? (
                      <img
                        src={entry.avatar}
                        alt={entry.fullName}
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50">
                        <FiUser className="text-blue-600" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-900">
                        {entry.fullName}
                        {isSelf && (
                          <span className="ml-2 text-xs font-medium text-blue-600">
                            (You)
                          </span>
                        )}
                      </p>

                      <p className="truncate text-sm text-slate-500">
                        @{entry.username} ·{" "}
                        {entry.levelTitle}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="font-bold text-slate-900">
                        {entry.xp} XP
                      </p>
                      <p className="text-xs text-slate-500">
                        Level {entry.level}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Leaderboard;