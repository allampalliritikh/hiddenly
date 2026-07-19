import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="py-24 text-center">
      <p className="mb-4 text-cyan-400 font-semibold tracking-wider uppercase">
        Discover • Explore • Experience
      </p>

      <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
        Discover Hidden Gems Around You 🌍
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
        Find hidden cafés, secret viewpoints, underrated restaurants,
        street food, and unforgettable local experiences shared by real
        people.
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <Link
          to="/explore"
          className="rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Explore Now
        </Link>

        <Link
          to="/add-place"
          className="rounded-xl border border-slate-700 px-8 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Share a Place
        </Link>
      </div>
    </section>
  );
}

export default Hero;