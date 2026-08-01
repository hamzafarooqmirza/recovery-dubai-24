import Image from "next/image";

const sizeMap = {
  sm: { h: 28, w: 120 },
  md: { h: 36, w: 152 },
  lg: { h: 48, w: 200 },
};

export function Logo({
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const s = sizeMap[size];

  return (
    <Image
      src="/images/logo.webp"
      alt="Recovery Dubai 24"
      width={s.w}
      height={s.h}
      className="object-contain"
      priority
    />
  );
}
