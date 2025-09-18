function Button({ children, variant = "solid", size = "medium", ...props }) {
  const base =
    "rounded-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500";

  const variants = {
    solid: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",
    outline:
      "border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 disabled:opacity-50",
    ghost:
      "text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 disabled:opacity-50",
  };

  const sizes = {
    small: "px-2 py-1 text-sm",
    medium: "px-4 py-2",
    large: "px-6 py-3 text-lg",
  };

  return (
    <button
      {...props}
      className={`${base} ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </button>
  );
}

export default Button;
