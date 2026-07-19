import { FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const CreatorCard = ({ creator }) => {
  const navigate = useNavigate();

  return (
    <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="mb-6 text-3xl font-bold text-white">
        Shared By
      </h2>

      <button
        onClick={() =>
          navigate(`/profile/${creator.username}`)
        }
        className="flex w-full items-center gap-5 rounded-2xl bg-slate-900/50 p-5 text-left transition hover:bg-slate-800"
      >
        {creator.avatar ? (
          <img
            src={creator.avatar}
            alt={creator.fullName}
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/20">
            <FiUser
              size={36}
              className="text-cyan-400"
            />
          </div>
        )}

        <div>
          <h3 className="text-2xl font-semibold text-white">
            {creator.fullName}
          </h3>

          <p className="text-slate-400">
            @{creator.username}
          </p>

          <p className="mt-2 text-sm text-cyan-400">
            View Profile →
          </p>
        </div>
      </button>
    </section>
  );
};

export default CreatorCard;