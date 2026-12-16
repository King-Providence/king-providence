
import { socialLinks } from "@/components/data/socialLinks";

type SocialLinksProps = {
  className?: string;
  iconSize?: number;
};

export default function SocialLinks({
  className = "",
  iconSize = 20,
}: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((social) => {
        const Icon = social.icon;
        const isEmail = social.href.startsWith("mailto:");

        return (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            title={social.name}
            target={isEmail ? undefined : "_blank"}
            rel={isEmail ? undefined : "noopener noreferrer"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a5b5ca] transition-all duration-300 hover:border-[#83c5ff]/40 hover:bg-[#287dd2]/15 hover:text-[#83c5ff]"
          >
            <Icon size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}
