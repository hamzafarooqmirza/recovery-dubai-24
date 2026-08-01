const sizeMap = {
  sm: { icon: "text-base", text: "text-sm" },
  md: { icon: "text-xl", text: "text-base" },
  lg: { icon: "text-2xl", text: "text-xl" },
};

export function Logo({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const s = sizeMap[size];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
        variant === "light" ? "bg-white" : ""
      }`}
    >
      <i className={`fa-solid fa-truck-pickup text-red ${s.icon}`}></i>
      <span
        className={`font-extrabold leading-tight ${s.text} ${
          variant === "light" ? "text-navy" : "text-white"
        }`}
      >
        Recovery Dubai <span className="text-red">24</span>
      </span>
    </span>
  );
}
