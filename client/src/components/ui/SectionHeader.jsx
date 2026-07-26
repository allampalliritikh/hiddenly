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
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            {eyebrow}
          </p>
        )}

        <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mt-4 text-slate-500">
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