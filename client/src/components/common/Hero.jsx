import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="py-24 text-center">
      <p className="mb-4 text-blue-600 font-semibold tracking-wider uppercase">
        Discover • Explore • Experience
      </p>

      <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight text-slate-900 md:text-7xl">
        Discover Hidden Gems Around You 🌍
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-500">
        Find hidden cafés, secret viewpoints, underrated restaurants,
        street food, and unforgettable local experiences shared by real
        people.
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <Link
          to="/explore"
          className="rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
        >
          Explore Now
        </Link>

        <Link
          to="/add-place"
          className="rounded-full border border-slate-300 px-8 py-4 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
        >
          Share a Place
        </Link>
      </div>
    </section>
  );
}

export default Hero;