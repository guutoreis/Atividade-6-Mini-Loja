import styles from "./Button.module.css";

function Button({
  children,
  variant = "solid",
  size = "medium",
  disabled = false,
  loading = false,
  ...props
}) {
  return (
    <button
      className={`${styles.btn} ${styles[`btn-${variant}`]} ${
        styles[`btn-${size}`]
      } ${loading ? styles["btn-loading"] : ""}`}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
}

export default Button;
