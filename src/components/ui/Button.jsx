const baseClass =
  "inline-flex w-fit items-center justify-center gap-2 rounded-full px-7 py-3.5 font-ui text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800";

const variants = {
  primary:
    "bg-mauve-800 text-white border border-transparent hover:bg-mauve-700",
  outline:
    "bg-transparent border border-mauve-300 text-mauve-700 hover:border-mauve-600",
  inverse:
    "bg-mauve-50 text-mauve-900 border border-transparent hover:bg-white focus-visible:outline-mauve-50",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const Component = as;
  return (
    <Component
      className={`${baseClass} ${variants[variant]} ${className}`.trim()}
      {...props}
    />
  );
}
