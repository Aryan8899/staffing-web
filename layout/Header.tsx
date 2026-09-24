"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MapPin, Menu, X, LucideProps, ArrowRight, Phone } from "lucide-react";

const FacebookIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.06 5.66 21.2 10.44 22v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22C18.34 21.2 22 17.06 22 12.06z" />
  </svg>
);

const TwitterIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 5.92c-.74.33-1.53.55-2.36.65a4.12 4.12 0 0 0 1.8-2.27c-.8.47-1.68.81-2.62 1A4.1 4.1 0 0 0 11.78 9c0 .32.04.64.1.94-3.41-.17-6.44-1.81-8.47-4.3a4.1 4.1 0 0 0-.56 2.07c0 1.43.73 2.69 1.83 3.43a4.07 4.07 0 0 1-1.86-.51v.05c0 2 1.42 3.66 3.31 4.04-.35.1-.71.15-1.09.15-.27 0-.52-.03-.78-.07.53 1.64 2.05 2.84 3.86 2.87A8.23 8.23 0 0 1 2 19.54a11.6 11.6 0 0 0 6.29 1.85c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.53.8-.58 1.5-1.3 2.04-2.26z" />
  </svg>
);

const InstagramIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77a4.9 4.9 0 0 1 1.77-1.15c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.28 2 12 2zm0 1.8c-2.67 0-2.99.01-4.04.06-.87.04-1.34.18-1.65.3-.42.16-.71.35-1.02.66-.31.31-.5.6-.66 1.02-.12.31-.26.78-.3 1.65C4.28 9.01 4.27 9.33 4.27 12s.01 2.99.06 4.04c.04.87.18 1.34.3 1.65.16.42.35.71.66 1.02.31.31.6.5 1.02.66.31.12.78.26 1.65.3 1.05.05 1.37.06 4.04.06s2.99-.01 4.04-.06c.87-.04 1.34-.18 1.65-.3.42-.16.71-.35 1.02-.66.31-.31.5-.6.66-1.02.12-.31.26-.78.3-1.65.05-1.05.06-1.37.06-4.04s-.01-2.99-.06-4.04c-.04-.87-.18-1.34-.3-1.65a2.75 2.75 0 0 0-.66-1.02 2.75 2.75 0 0 0-1.02-.66c-.31-.12-.78-.26-1.65-.3C14.99 3.81 14.67 3.8 12 3.8zm0 3.05a5.15 5.15 0 1 1 0 10.3 5.15 5.15 0 0 1 0-10.3zm0 1.8a3.35 3.35 0 1 0 0 6.7 3.35 3.35 0 0 0 0-6.7zm5.34-1.99a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" />
  </svg>
);

const LinkedinIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

type IconComponent = React.FC<{ size?: number }> | React.FC<LucideProps>;

const JOB_SEEKER_EMAIL = "info@ascendoratalentsolutions.co.in";
const JOB_SEEKER_MAILTO = `mailto:${JOB_SEEKER_EMAIL}?subject=${encodeURIComponent(
  "Job Seeker Inquiry"
)}`;

// "Jobs" links to a real page (/jobs), everything else scrolls on the
// home page. isPage: true tells the click handler to navigate instead
// of doing scrollIntoView.
const navLinks = [
  { label: "Home", href: "#home", id: "home", isPage: false },
  { label: "About", href: "#about", id: "about", isPage: false },
  { label: "Services", href: "#services", id: "services", isPage: false },
  { label: "Jobs", href: "/jobs", id: "jobs", isPage: true },
  { label: "Contact Us", href: "#contact", id: "contact", isPage: false },
];

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Handles both real page navigation (Jobs) and same-page scroll links.
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string,
    isPage: boolean
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isPage) {
      router.push(href);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (typeof window !== "undefined") {
      // Not on the home page — go there first, then let the hash land.
      router.push(`/${href}`);
    }
  };

  const socials: { icon: IconComponent; href: string; label: string }[] = [
    // { icon: FacebookIcon, href: "https://www.facebook.com/share/18WwNMMwJz/?mibextid=wwXIfr", label: "Facebook" },
    // {
    //   icon: TwitterIcon,
    //   href: "https://x.com/ascendoras?s=11",
    //   label: "Twitter",
    // },
    {
      icon: InstagramIcon,
      href: "https://www.instagram.com/ascendora_talent_solutions?stkn=eTdzeTBrNWp1Y2cx&utm_source=qr",
      label: "Instagram",
    },
    { icon: LinkedinIcon, href: "https://www.linkedin.com/company/ascendora-talent-solutions/", label: "LinkedIn" },
    { icon: MapPin, href: "https://www.google.com/maps/place/Bank+More,+Dhanbad,+Jharkhand+826007/@23.7878335,86.4177972,17z/data=!3m1!4b1!4m6!3m5!1s0x39f6a334a476a3af:0xa9365fe4e3e8b31!8m2!3d23.7880937!4d86.418098!16s%2Fg%2F1hc13rq5t?entry=ttu&g_ep=EgoyMDI2MDkyMC4wIKXMDSoASAFQAw%3D%3D", label: "Location" },
  ];

  return (
    <header className="w-full font-sans sticky top-0 z-50">
      {/* Top info bar */}
      <div className="bg-[#16305c] text-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs md:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-x-5 gap-y-1">
            {/* <a
              href="mailto:recruitment@infotalentnexa.in"
              className="hidden sm:flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Mail size={13} className="shrink-0 text-[#7fa6e3]" />
              <span>recruitment@infotalentnexa.in</span>
            </a> */}
            {/* <span className="hidden md:block h-3 w-px bg-white/20" /> */}
            <a
              href="mailto:info@ascendoratalentsolutions.co.in"
              className="flex min-w-0 items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Mail size={13} className="shrink-0 text-[#7fa6e3]" />
              <span className="truncate">info@ascendoratalentsolutions.co.in</span>
            </a>
            <a
              href="tel:+919296273325"
              className="flex shrink-0 items-center gap-1.5 text-white/80 transition-colors hover:text-white"
>
              <Phone size={13} className="shrink-0 text-[#7fa6e3]" />
              <span>+91 92962 73325</span>
            </a>



          </div>

          <div className="flex shrink-0 items-center gap-2">
            {socials.map(({ icon: Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-6 w-6 items-center justify-center rounded-full text-white/70 transition-all hover:bg-white/10 hover:text-white"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="bg-white shadow-[0_1px_0_rgba(15,30,60,0.08)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-8">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <img
              src="/header.png"
              alt="Ascendora Talent Solutions"
              className="h-16 w-auto object-contain md:h-20"
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id, link.href, link.isPage)}
                className="relative py-1 text-[14.5px] font-medium text-[#334155] transition-colors hover:text-[#16305c] after:absolute after:-bottom-0.5 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-[#3f5fa6] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={JOB_SEEKER_MAILTO}
              className="hidden items-center gap-2 rounded-full bg-[#16305c] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1f3f7a] hover:shadow-lg hover:shadow-[#16305c]/20 sm:inline-flex"
            >
              Job Seeker
              <ArrowRight size={15} />
            </a>
            <button
              className="rounded-md p-1.5 text-[#16305c] transition-colors hover:bg-gray-100 lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="flex flex-col gap-0.5 border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id, link.href, link.isPage)}
                className="w-full rounded-md px-2 py-2.5 text-left text-[15px] font-medium text-[#334155] transition-colors hover:bg-[#16305c]/5 hover:text-[#16305c]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={JOB_SEEKER_MAILTO}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#16305c] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1f3f7a]"
            >
              Job Seeker
              <ArrowRight size={15} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}