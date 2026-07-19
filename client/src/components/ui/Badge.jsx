const variants = {
  primary: "bg-cyan-500/90 text-slate-950",
  secondary: "bg-white/10 text-white border border-white/10",
  success: "bg-emerald-500/90 text-white",
  warning: "bg-amber-500/90 text-slate-950",
  danger: "bg-red-500/90 text-white",
};

const Badge = ({
  children,
  variant = "primary",
  className = "",
}) => {
  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        backdrop-blur-md
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;