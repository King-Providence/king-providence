
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl border border-[#83c5ff]/20 bg-gradient-to-br from-[#172f50] via-[#10223c] to-[#0b1428] px-7 py-16 sm:px-12 lg:px-16">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#287dd2]/20 blur-[90px]" />

        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#83c5ff] uppercase">
            Have something in mind?
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Let's build something useful.
          </h2>

          <p className="mt-6 text-sm leading-7 text-[#b3c3d8] sm:text-base">
            Have a website, digital product, or system you want to bring
            to life? Let's discuss what you're working on.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#287dd2] px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#368fe8]"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
