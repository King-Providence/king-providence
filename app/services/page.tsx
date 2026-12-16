
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  ShoppingBag,
  Store,
  PanelsTopLeft,
  AppWindow,
  Workflow,
  Compass,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services | Website Development & Digital Solutions",
  description:
    "Explore the digital services offered by King Providence, including website development, WordPress and Shopify, e-commerce, landing pages, digital products, automation, and UI/UX design.",
  alternates: {
    canonical: "https://kingprovidence.com/services",
  },
  openGraph: {
    title: "Services | King Providence",
    description:
      "Practical digital solutions, from websites and e-commerce to digital products and connected systems.",
    url: "https://kingprovidence.com/services",
    siteName: "King Providence",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites built to present your business clearly, establish credibility, and give visitors a useful experience.",
    includes: [
      "Business and personal websites",
      "Responsive page layouts",
      "Website structure and content presentation",
    ],
    icon: Globe,
  },
  {
    number: "02",
    title: "WordPress & Shopify",
    description:
      "Website and online store solutions using platforms that make it easier to manage content, products, and everyday business operations.",
    includes: [
      "WordPress website development",
      "Shopify store setup and customization",
      "Theme and layout adjustments",
    ],
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "E-commerce Solutions",
    description:
      "Practical online shopping experiences that help businesses present products, organize their stores, and guide customers through the buying process.",
    includes: [
      "Online store structure",
      "Product and collection organization",
      "Shopping experience improvements",
    ],
    icon: Store,
  },
  {
    number: "04",
    title: "Landing Pages & Funnels",
    description:
      "Focused landing pages and sales funnels designed to communicate an offer, capture interest, and guide visitors toward a clear next step.",
    includes: [
      "Lead generation pages",
      "Sales and opt-in funnels",
      "Thank-you and follow-up page setup",
    ],
    icon: PanelsTopLeft,
  },
  {
    number: "05",
    title: "Digital Products & Web Applications",
    description:
      "Digital product experiences and web-based tools developed around specific ideas, user needs, and practical functionality.",
    includes: [
      "Digital product platforms",
      "Web application interfaces",
      "Product and feature planning",
    ],
    icon: AppWindow,
  },
  {
    number: "06",
    title: "Automation & Digital Systems",
    description:
      "Connected digital workflows that help organize repetitive tasks, move information between tools, and simplify business processes.",
    includes: [
      "Workflow automation",
      "Tool and platform integrations",
      "Process improvement systems",
    ],
    icon: Workflow,
  },
  {
    number: "07",
    title: "UI/UX Design & Optimization",
    description:
      "Clear, user-focused interfaces and thoughtful improvements that make websites and digital products easier to understand and use.",
    includes: [
      "Page layout and interface design",
      "User experience improvements",
      "Website usability and structure review",
    ],
    icon: Compass,
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="absolute left-1/2 top-0 -z-10 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#287dd2]/10 blur-[130px]" />

        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#83c5ff]">
            What I Can Help Build
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Digital solutions built around{" "}
            <span className="text-[#83c5ff]">real needs.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#a5b5ca] sm:text-lg">
            From business websites and online stores to digital products
            and connected systems, I work on practical digital solutions
            that help ideas take shape and businesses move forward.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#287dd2] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#368fe8]"
          >
            Discuss a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#83c5ff]">
              Services
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Areas of focus
            </h2>

            <p className="mt-5 leading-8 text-[#a5b5ca]">
              Each project is approached with attention to its purpose,
              users, and practical requirements. Here are the areas I
              currently focus on.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group rounded-2xl border border-white/10 bg-[#111f36] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#83c5ff]/30 hover:bg-[#142642]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#83c5ff]/20 bg-[#287dd2]/10 text-[#83c5ff]">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-medium text-[#71849e]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[112px] text-sm leading-7 text-[#a5b5ca]">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#83c5ff]">
                      What this can include
                    </p>

                    <ul className="space-y-3">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-6 text-[#c1cede]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83c5ff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y border-white/10 bg-[#091121] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#83c5ff]">
              The Approach
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Understand the need. Plan the solution. Build with purpose.
            </h2>
          </div>

          <p className="text-base leading-8 text-[#a5b5ca]">
            Good digital work starts with understanding the problem.
            I aim to keep projects clear, practical, and focused on what
            they need to achieve, from the initial idea through to the
            finished solution.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#83c5ff]">
            Have Something in Mind?
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Let's turn your idea into something useful.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#a5b5ca]">
            Tell me what you're working on, what you need, and where
            you'd like to go. We can start with a conversation.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#287dd2] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#368fe8]"
          >
            Start a Conversation
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
