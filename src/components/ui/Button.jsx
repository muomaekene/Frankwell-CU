export default function Button({ children, variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-[#b9dfc2] text-[#17351f] hover:bg-[#a9d5b4]",
    secondary: "bg-white border border-gray-200 text-gray-800 hover:bg-gray-50",
    ghost: "text-gray-600 hover:bg-gray-100",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-700 transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}