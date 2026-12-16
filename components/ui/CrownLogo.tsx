
import Link from "next/link";
import { Crown } from "lucide-react";

export default function CrownLogo() {
  return (
    <Link
      href="/"
      aria-label="King Providence homepage"
      className="group inline-flex items-center gap-3"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#83c5ff]/20 bg-[#287dd2]/10 transition-all duration-300 group-hover:border-[#83c5ff]/50 group-hover:bg-[#287dd2]/20">
        <Crown
          className="h-6 w-6 text-[#83c5ff]"
          strokeWidth={1.8}
        />
      </span>

      <span className="text-sm font-bold tracking-[0.16em] text-white sm:text-base">
        KING <span className="text-[#83c5ff]">PROVIDENCE</span>
      </span>
    </Link>
  );
}
