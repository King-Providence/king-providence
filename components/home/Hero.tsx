
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full bg-[#287dd2]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-[#83c5ff]/10 blur-[110px]" />

      <div className="mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-24 sm:px-8 lg:min-h-[760px] lg:px-10">
        <div className="max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#83c5ff]/20 bg-[#287dd2]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#83c5ff]" />
            <span className="text-xs font-semibold tracking-[0.14em] text-[#b9dcff] uppercase">
              Digital Builder & Developer
            </span>
          </div>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            I build digital
            <br />
            experiences that
            <br />
            <span className="bg-gradient-to-r from-[#83c5ff] via-[#439bea] to-[#287dd2] bg-clip-text text-transparent">
              move ideas forward.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#a5b5ca] sm:text-lg">
            I create modern websites, e-commerce experiences, and practical
            digital systems that help businesses turn ideas into useful
            solutions.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#287dd2] px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#368fe8]"
            >
              Let's Work Together
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-[#83c5ff]/50 hover:bg-white/5"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mt-16 text-xs font-medium tracking-[0.2em] text-[#71849f] uppercase">
            Websites · E-commerce · Digital Products · Systems
          </p>
        </div>
      </div>
    </section>
  );
}
