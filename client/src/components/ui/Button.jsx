const variants = {
  primary:
    "bg-blue-600 text-white shadow-sm hover:bg-blue-700 hover:shadow",

  secondary:
    "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",

  ghost:
    "bg-slate-100 text-slate-700 hover:bg-slate-200",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        font-semibold
        transition-all
        duration-300
        active:scale-95
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;