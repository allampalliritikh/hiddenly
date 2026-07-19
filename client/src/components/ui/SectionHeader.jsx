const SectionHeader = ({
  eyebrow,
  title,
  description,
  action,
}) => {
  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            {eyebrow}
          </p>
        )}

        <h2 className="text-3xl font-bold text-white md:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mt-4 text-slate-400">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div>
          {action}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;