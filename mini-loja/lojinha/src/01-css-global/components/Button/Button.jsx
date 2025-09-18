export default function Button({
  children,
  variant = "solid",
  size = "medium",
  disabled = false,
  loading = false,
  ...props
}) {
  return (
    <button
      className={`btn btn-${variant} btn-${size} ${
        loading ? "btn-loading" : ""
      }`}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
}
