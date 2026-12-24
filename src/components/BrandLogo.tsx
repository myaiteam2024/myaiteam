import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  tone?: "ink" | "white";
};

export function BrandLogo({
  className,
  priority = false,
  tone = "white",
}: BrandLogoProps) {
  return (
    <Image
      src="/images/myai-logo-white.png"
      alt="MyAI Team"
      width={720}
      height={580}
      priority={priority}
      className={`${tone === "ink" ? "logo-ink" : ""} ${className ?? ""}`}
    />
  );
}
