
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import SocialLinks from "@/components/ui/SocialLinks";

export const metadata: Metadata = {
  title: "Contact | King Providence",
  description:
    "Get in touch with King Providence to discuss website development, e-commerce, digital products, landing pages, and practical digital solutions.",
  alternates: {
    canonical: "https://kingprovidence.com/contact",
  },
  openGraph: {
    title: "Contact King Providence",
    description:
      "Have a project or idea in mind? Let's discuss how to bring it to life with useful digital solutions.",
    url: "https://kingprovidence.com/contact",
    siteName: "King Providence",
    type: "website",
  },
};

const contactMethods = [
  {
    title: "Email",
    description: "For project inquiries and detailed discussions.",
    action: "Send an email",
    href: "mailto:providence@kingprovidence.com",
    icon: Mail,
  },
  {
    title: "WhatsApp",
    description: "For a direct conversation about your project.",
    action: "Chat on WhatsApp",
    href: "https://wa.me/2349059359339",
    icon: MessageCircle,
  },
  {
    title: "Telegram",
    description: "Connect with me directly on Telegram.",
    action: "Message on Telegram",
    href: "https://t.me/+2348075906431",
    icon: Send,
  },
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10 px-5 py-24 sm:px-8 lg:px-10">
        <div className="absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#287dd2]/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#83c5ff] uppercase">
            Contact
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's talk about
            <span className="text-[#83c5ff]"> what you're building.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#a5b5ca] sm:text-lg">
            Have an idea, a business challenge, or a project in mind?
            I'd like to hear about it. Share what you're working on,
            and let's explore how I can help.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Contact information */}
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff] uppercase">
              Get in touch
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
              Start a conversation.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#a5b5ca]">
              Whether you need a website, an online store, a digital
              product, or a more effective digital system, the first
              step is understanding what you need.
            </p>

            <div className="mt-10 space-y-4">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                const isEmail = method.href.startsWith("mailto:");

                return (
                  <a
                    key={method.title}
                    href={method.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#111f36] p-5 transition-all duration-300 hover:border-[#83c5ff]/30 hover:bg-[#172b49]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#83c5ff]/15 bg-[#287dd2]/10 text-[#83c5ff]">
                      <Icon size={21} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-white">
                        {method.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-[#a5b5ca]">
                        {method.description}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#83c5ff]">
                        {method.action}
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="text-sm font-semibold text-white">
                Connect with me
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#a5b5ca]">
                Follow my work, projects, and professional updates.
              </p>

              <SocialLinks className="mt-5 flex-wrap" />
            </div>
          </div>

          {/* Inquiry form */}
          <div className="rounded-3xl border border-white/10 bg-[#111f36] p-6 sm:p-9 lg:p-10">
            <div className="mb-8">
              <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff] uppercase">
                Project inquiry
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Tell me about your idea.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#a5b5ca]">
                A few details will help me understand what you're
                looking to build.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="border-t border-white/10 bg-[#091121] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-[#83c5ff] uppercase">
              King Providence
            </p>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Good ideas deserve thoughtful execution.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#a5b5ca]">
              Let's turn your next idea into something useful.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#83c5ff] transition-colors hover:text-white"
          >
            Explore services
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
