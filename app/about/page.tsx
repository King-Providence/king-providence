
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";

const pageUrl = "https://kingprovidence.com/about";
const portraitUrl = "https://kingprovidence.com/images/king-providence.webp";

export const metadata: Metadata = {
  title: {
    absolute: "Erhovwosere Providence | Founder of King Providence",
  },
  description:
    "Meet Erhovwosere Providence, professionally known as King Providence. Founder, digital builder and developer focused on websites, e-commerce and practical digital solutions.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Erhovwosere Providence | Founder of King Providence",
    description:
      "Discover the person behind King Providence: Erhovwosere Providence, a digital builder and developer.",
    url: pageUrl,
    siteName: "King Providence",
    type: "profile",
    images: [
      {
        url: portraitUrl,
        alt: "Erhovwosere Providence, founder of King Providence",
      },
    ],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${pageUrl}#person`,
  name: "Erhovwosere Providence",
  alternateName: "King Providence",
  url: pageUrl,
  image: portraitUrl,
  jobTitle: "Founder, Digital Builder and Developer",
  description:
    "Erhovwosere Providence, professionally known as King Providence, is the founder of King Providence. His work focuses on website development, e-commerce and practical digital solutions.",
  brand: {
    "@type": "Brand",
    name: "King Providence",
    url: "https://kingprovidence.com",
  },
  sameAs: [
    "https://www.linkedin.com/in/king-providence",
    "https://x.com/KingxProvidence",
    "https://www.tiktok.com/@buildwithprovidence",
    "https://www.fiverr.com/mich_robert9",
    "https://www.upwork.com/freelancers/kingprovidence",
  ],
};

const focusAreas = [
  "Website Development",
  "WordPress & Shopify",
  "E-commerce Solutions",
  "Landing Pages & Funnels",
  "Digital Products & Web Applications",
  "Automation & Digital Systems",
  "UI/UX Design & Optimization",
];

const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Every useful solution starts with understanding what needs to be solved and who it needs to serve.",
  },
  {
    number: "02",
    title: "Think through the system",
    description:
      "I look beyond individual features to consider how design, technology and functionality work together.",
  },
  {
    number: "03",
    title: "Build with purpose",
    description:
      "The goal is to create practical digital experiences that are clear, useful and built around real needs.",
  },
];

export default function AboutPage() {
  const jsonLd = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      {/* Identity Hero */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#287dd2]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#287dd2]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#83c5ff]/20 bg-[#287dd2]/10 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#83c5ff]">
              THE PERSON BEHIND KING PROVIDENCE
            </span>

            <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              I'm{" "}
              <span className="text-[#83c5ff]">
                Erhovwosere Providence.
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
              Founder of King Providence.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#a5b5ca] sm:text-lg">
              Professionally known as King Providence, I'm a digital builder
              and developer interested in using technology, thoughtful design
              and practical problem-solving to turn ideas into useful digital
              experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#287dd2] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#368fe8]"
              >
                Explore what I do
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#83c5ff]/50 hover:bg-white/5"
              >
                Get in touch
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-9">
              <SocialLinks iconSize={18} />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border border-[#83c5ff]/15 rotate-3" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#111f36]">
              <Image
                src="/images/king-providence.webp"
                alt="Portrait of Erhovwosere Providence, founder of King Providence"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-[#83c5ff]/20 bg-[#111f36] px-5 py-4 shadow-2xl">
              <p className="text-xs text-[#a5b5ca]">Known professionally as</p>
              <p className="mt-1 font-bold text-white">
                King <span className="text-[#83c5ff]">Providence</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Story */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff]">
              MY STORY
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
              A curiosity for technology. A drive to build useful things.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#a5b5ca]">
            <p>
              I'm Erhovwosere Providence, the founder of King Providence.
              My professional identity is built around a simple interest:
              understanding how things work and using that understanding to
              create practical solutions.
            </p>

            <p>
              My journey brings together digital development, design,
              business thinking and technology. I work on websites,
              e-commerce experiences, landing pages, digital products and
              connected digital systems.
            </p>

            <p>
              I'm also pursuing a background in Electrical and Electronics
              Engineering. It forms part of how I approach problems:
              with curiosity about systems, logic, functionality and the
              relationship between different parts of a solution.
            </p>

            <p>
              I'm continuously learning, experimenting and improving my
              technical capabilities. I believe meaningful progress comes
              from understanding the fundamentals, putting ideas into
              practice and building with intention.
            </p>
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section className="border-y border-white/10 bg-[#111f36]/55">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff]">
              WHAT I DO
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              Turning ideas into digital experiences and solutions.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#a5b5ca]">
              Through King Providence, I focus on creating and improving
              digital experiences that help individuals and businesses
              communicate, operate and grow online.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#83c5ff] transition-colors hover:text-white"
            >
              Explore my services
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <div
                key={area}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0b1428]/70 p-4"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-[#83c5ff]"
                />
                <span className="text-sm leading-6 text-[#d7e3f2]">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff]">
            HOW I THINK
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Good digital work starts with good thinking.
          </h2>
          <p className="mt-5 text-base leading-8 text-[#a5b5ca]">
            My approach is guided by understanding the need, thinking through
            the details and creating solutions with a clear purpose.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="rounded-2xl border border-white/10 bg-[#111f36]/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#83c5ff]/30"
            >
              <span className="text-sm font-semibold tracking-widest text-[#83c5ff]">
                {principle.number}
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">
                {principle.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#a5b5ca]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#83c5ff]/15 bg-gradient-to-br from-[#172b49] to-[#0e1b30] px-7 py-14 text-center sm:px-12 sm:py-16">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff]">
            LET'S CONNECT
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
            Have an idea worth building?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a5b5ca] sm:text-base">
            I'm always interested in useful ideas, meaningful collaborations
            and opportunities to create practical digital solutions.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#287dd2] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#368fe8]"
          >
            Let's talk
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
