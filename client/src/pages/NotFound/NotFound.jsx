import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCompass, FiHome } from "react-icons/fi";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="text-8xl font-black tracking-tight text-blue-600">
          404
        </p>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          This place doesn't exist on the map.
        </h1>

        <p className="mt-3 text-slate-500">
          The page you're looking for might have been
          moved, renamed, or never existed in the first
          place.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <FiArrowLeft />
            Go Back
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <FiHome />
            Go Home
          </Link>

          <Link
            to="/explore"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <FiCompass />
            Explore Places
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;