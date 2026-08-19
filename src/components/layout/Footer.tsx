import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "../../assets/logo.png";
import { footerNavigation, site } from "../../data/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-navy-foreground">
      {/* Brand column — full width on mobile, part of 4-col grid on desktop */}
      <div className="container-page pt-8 pb-4 sm:pt-10 sm:pb-6 lg:pt-14 lg:pb-0">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt={`${site.name} crest`}
            width={44}
            height={44}
            loading="lazy"
            className="size-9 sm:size-11 w-auto"
          />
          <span className="font-heading text-base sm:text-lg font-semibold text-navy-foreground">
            Sirat-e-Mustaqeem
          </span>
        </div>
        <p className="mt-3 max-w-xs text-xs sm:text-sm text-navy-foreground/75">
          A co-educational institution serving students from Play Group to Matriculation since{" "}
          {site.established}, with a focus on academic depth and character.
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-gold">{site.tagline}</p>
      </div>

      {/*
        Phase 5 — Mobile footer nav layout:
        - Mobile: 3-column compact grid (all three nav groups side by side)
        - If 3 columns become too cramped (< 360px), allow horizontal scroll
          within the nav strip; page-level overflow stays hidden.
        - Desktop: keeps original 4-column grid (brand + 3 nav groups).
      */}
      <div className="container-page pb-6 lg:pb-14">
        {/* Mobile 3-col nav — hidden on lg, replaced by desktop grid */}
        <nav
          aria-label="Footer navigation"
          className="mt-5 lg:hidden"
        >
          {/* Outer wrapper clips overflow so page doesn't scroll horizontally */}
          <div className="overflow-x-auto -mx-5 px-5 pb-1">
            <div className="grid grid-cols-3 gap-3 min-w-[280px]">
              {footerNavigation.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
                    {group.title}
                  </p>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="block text-[0.72rem] leading-snug text-navy-foreground/75 smooth-transition hover:text-gold hover:drop-shadow-[0_0_6px_oklch(0.79_0.12_82_/_0.3)]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Desktop nav — visible only on lg+ */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-10 lg:pt-14">
          {footerNavigation.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-navy-foreground smooth-transition hover:text-gold hover:drop-shadow-[0_0_8px_oklch(0.79_0.12_82_/_0.4)]">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-navy-foreground/75 smooth-transition hover:text-gold hover:drop-shadow-[0_0_6px_oklch(0.79_0.12_82_/_0.3)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar — contact info + copyright */}
      <div className="border-t border-navy-foreground/15">
        <div className="container-page flex flex-col gap-3 py-4 sm:py-6 text-xs sm:text-sm text-navy-foreground/75 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-5">
            <li className="flex items-start gap-2 smooth-transition hover:text-gold hover:drop-shadow-[0_0_6px_oklch(0.79_0.12_82_/_0.3)]">
              <MapPin aria-hidden="true" className="mt-0.5 size-3.5 sm:size-4 shrink-0 text-gold" />
              <span className="text-xs sm:text-sm">{site.address}</span>
            </li>
            <li className="flex items-center gap-2 smooth-transition hover:text-gold">
              <Phone aria-hidden="true" className="size-3.5 sm:size-4 shrink-0 text-gold" />
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="text-xs sm:text-sm hover:drop-shadow-[0_0_6px_oklch(0.79_0.12_82_/_0.3)]"
              >
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2 smooth-transition hover:text-gold">
              <Mail aria-hidden="true" className="size-3.5 sm:size-4 shrink-0 text-gold" />
              <a
                href={`mailto:${site.email}`}
                className="text-xs sm:text-sm hover:drop-shadow-[0_0_6px_oklch(0.79_0.12_82_/_0.3)]"
              >
                {site.email}
              </a>
            </li>
          </ul>
          <p className="text-xs sm:text-sm">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
