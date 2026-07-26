const variants = {
  primary: "bg-blue-50 text-blue-600 border border-blue-100",
  secondary: "bg-slate-100 text-slate-700 border border-slate-200",
  success: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  warning: "bg-amber-50 text-amber-600 border border-amber-100",
  danger: "bg-red-50 text-red-600 border border-red-100",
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
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;