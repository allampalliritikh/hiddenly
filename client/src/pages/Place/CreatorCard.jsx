import { FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const CreatorCard = ({ creator }) => {
  const navigate = useNavigate();

  return (
    <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-3xl font-bold text-slate-900">
        Shared By
      </h2>

      <button
        onClick={() =>
          navigate(`/profile/${creator.username}`)
        }
        className="flex w-full items-center gap-5 rounded-2xl bg-slate-50 p-5 text-left transition hover:bg-slate-100"
      >
        {creator.avatar ? (
          <img
            src={creator.avatar}
            alt={creator.fullName}
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <FiUser
              size={36}
              className="text-blue-600"
            />
          </div>
        )}

        <div>
          <h3 className="text-2xl font-semibold text-slate-900">
            {creator.fullName}
          </h3>

          <p className="text-slate-500">
            @{creator.username}
          </p>

          <p className="mt-2 text-sm text-blue-600">
            View Profile →
          </p>
        </div>
      </button>
    </section>
  );
};

export default CreatorCard;