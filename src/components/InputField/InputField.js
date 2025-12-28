const InputField = ({
  label,
  id,
  type = "text",
  errors,
  register,
  required,
  message,
  className,
  min,
  autoFocus,
  readOnly,
}) => {
  const hasError = errors?.[id]?.message;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {/* Label */}
      <label
        htmlFor={id}
        className={`text-sm font-medium ${
          hasError ? "text-red-400" : "text-white/80"
        }`}
      >
        {label}
      </label>

      {/* Input */}
      <input
        id={id}
        type={type}
        autoFocus={autoFocus}
        readOnly={readOnly}
        className={`
          px-4 py-3 rounded-lg
          bg-white/10 backdrop-blur-md
          text-white
          border transition-all duration-300
          focus:outline-none
          ${
            hasError
              ? "border-red-400 focus:ring-2 focus:ring-red-400/40"
              : "border-white/30 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/40"
          }
        `}
        {...register(id, {
          required: required
            ? { value: true, message: message || "This field is required" }
            : false,
          minLength: min
            ? { value: min, message: `Minimum ${min} characters required` }
            : undefined,
        })}
      />

      {/* Error */}
      {hasError && (
        <p className="text-sm text-red-400">
          {hasError}
        </p>
      )}
    </div>
  );
};

export default InputField;
