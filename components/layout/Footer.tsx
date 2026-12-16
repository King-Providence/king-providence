
import Link from "next/link";
import { ArrowUpRight, Crown } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#091121]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Crown className="h-7 w-7 text-[#83c5ff]" strokeWidth={1.8} />
              <span className="text-sm font-bold tracking-[0.16em] text-white">
                KING <span className="text-[#83c5ff]">PROVIDENCE</span>
              </span>
            </Link>

            <div>
  <p className="mt-5 max-w-md text-sm leading-7 text-[#a5b5ca]">
    Building useful digital experiences, websites, and systems
    that help ideas move forward.
  </p>

  <SocialLinks className="mt-6" />
</div>
          </div>

          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-white">Explore</h3>

            <div className="mt-5 grid grid-cols-2 gap-x-10 gap-y-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#a5b5ca] transition-colors hover:text-[#83c5ff]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#8293aa]">
           © 2026 King Providence. All rights reserved.
          </p>

          <a
            href="mailto:providence@kingprovidence.com"
            className="inline-flex items-center gap-2 text-sm text-[#83c5ff] transition-colors hover:text-white"
          >
            Get in touch
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
