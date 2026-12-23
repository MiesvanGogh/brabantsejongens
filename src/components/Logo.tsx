import logo from "@/assets/brabantse-jongens-naammerk.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <img
      src={logo.url}
      alt="Brabantse Jongens Automotive"
      width={1759}
      height={244}
      className={cn("h-10 w-auto max-w-full shrink-0 object-contain sm:h-12", className)}
    />
  );
}
