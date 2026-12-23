import logo from "@/assets/brabantse-jongens-naammerk.svg";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <img
      src={logo}
      alt="Brabantse Jongens Automotive"
      width={1758}
      height={243}
      className={cn("h-10 w-auto max-w-full shrink-0 object-contain sm:h-12 lg:h-10 lg:max-w-none xl:h-12", className)}    />
  );
}
