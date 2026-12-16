
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Introduction() {
  return (
    <section className="border-y border-white/10 bg-[#111f36]/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#83c5ff] uppercase">
            A little about what I do
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Turning ideas into
            <span className="text-[#83c5ff]"> useful digital solutions.</span>
          </h2>
        </div>

        <div>
          <p className="text-base leading-8 text-[#a5b5ca]">
            I work at the intersection of technology, design, and practical
            problem-solving. My focus is on building digital experiences
            that are clear, functional, and aligned with real business needs.
          </p>

          <p className="mt-5 text-base leading-8 text-[#a5b5ca]">
            From business websites and online stores to digital products
            and connected systems, I approach every project with a focus
            on usability, structure, and purpose.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#83c5ff] transition-colors hover:text-white"
          >
            More about me
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
