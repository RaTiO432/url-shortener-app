const Input = ({
  label,
  id,
  type = "text",
  placeholder,
  register,
  validation = {},
  error,
  className = "",
}) => {
  const inputProps = register ? register(id, validation) : {};

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-ink">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-surface text-ink placeholder:text-inkSubtle border outline-none transition-colors duration-150 focus:ring-2 ${
          error
            ? "border-danger focus:border-danger focus:ring-danger/20"
            : "border-borderInput focus:border-brand focus:ring-brand/15"
        } ${className}`}
        {...inputProps}
      />
      {error && (
        <p className="text-xs font-medium text-danger">{error}</p>
      )}
    </div>
  );
};

export default Input;
