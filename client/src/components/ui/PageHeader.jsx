const PageHeader = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <section className="border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-slate-400">
            {subtitle}
          </p>
        )}

        {children && (
          <div className="mt-8">
            {children}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageHeader;