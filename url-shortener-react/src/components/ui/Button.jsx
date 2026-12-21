const VARIANT_CLASSES = {
  primary:
    "bg-primaryBtn text-white hover:bg-primaryBtnHover border border-transparent",
  accent:
    "bg-brand text-white hover:bg-brandHover border border-transparent",
  secondary:
    "bg-surface text-ink border border-borderSubtle hover:bg-slate-50",
  danger:
    "bg-red-50 text-danger border border-red-200 hover:bg-red-100",
  dangerSolid:
    "bg-danger text-white border border-transparent hover:bg-red-600",
  ghost:
    "bg-transparent text-inkMuted hover:text-ink hover:bg-slate-100 border border-transparent",
};

const SIZE_CLASSES = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2 text-sm rounded-lg",
  lg: "px-5 py-2.5 text-sm rounded-lg",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  onClick,
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand/25 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
