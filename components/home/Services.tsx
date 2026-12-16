
import Link from "next/link";
import {
  Globe,
  ShoppingBag,
  PanelsTopLeft,
  Blocks,
  AppWindow,
  Workflow,
  Compass,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites built to communicate clearly and support business goals.",
    icon: Globe,
  },
  {
    number: "02",
    title: "WordPress & Shopify",
    description:
      "Flexible website and store solutions designed around your business requirements.",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "E-commerce Solutions",
    description:
      "Online shopping experiences focused on usability, product presentation, and customer journeys.",
    icon: PanelsTopLeft,
  },
  {
    number: "04",
    title: "Landing Pages & Funnels",
    description:
      "Purpose-built pages and customer journeys that guide visitors towards meaningful action.",
    icon: Blocks,
  },
  {
    number: "05",
    title: "Digital Products & Web Apps",
    description:
      "Useful digital experiences and web-based products developed around specific problems.",
    icon: AppWindow,
  },
  {
    number: "06",
    title: "Automation & Digital Systems",
    description:
      "Connected workflows and practical systems that help simplify repetitive processes.",
    icon: Workflow,
  },
  {
    number: "07",
    title: "UI/UX Design & Optimization",
    description:
      "Clear, intuitive interfaces and improvements that make digital experiences easier to use.",
    icon: Compass,
  },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#83c5ff] uppercase">
            What I build
          </p>

          <h2 className="mt-5 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Digital solutions designed with purpose.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#a5b5ca] sm:text-base">
            From a strong online presence to functional digital systems,
            here are the areas I work across.
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#83c5ff] hover:text-white"
        >
          Explore services
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.number}
              className="group rounded-2xl border border-white/10 bg-[#111f36]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#83c5ff]/35 hover:bg-[#172b49]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-widest text-[#71849f]">
                  {service.number}
                </span>

                <Icon
                  size={23}
                  strokeWidth={1.7}
                  className="text-[#83c5ff] transition-transform group-hover:scale-110"
                />
              </div>

              <h3 className="mt-8 text-lg font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#a5b5ca]">
                {service.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
