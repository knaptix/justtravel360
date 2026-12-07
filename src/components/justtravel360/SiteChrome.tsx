import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/justtravel360-logo.png";
import { bookingLabel, bookingMessage, contactNumberDisplay, contactNumberHref, whatsappHref } from "@/lib/justtravel360";

const navigation = [
  { to: "/destinations", label: "Destinations" },
  { to: "/trips", label: "Trips" },
  { to: "/trips", label: "Group travel" },
  { to: "/our-story", label: "Our story" },
  { to: "/contact", label: "Contact" },
] as const;

type SitePath = "/destinations" | "/trips" | "/our-story" | "/contact";

type FooterItem = {
  label: string;
  to?: SitePath;
  message?: string;
};

const exploreLinks: FooterItem[] = [
  { label: "Destinations", to: "/destinations" },
  { label: "All Trips", to: "/trips" },
  { label: "India Holidays", to: "/destinations" },
  { label: "International Holidays", to: "/destinations" },
  { label: "Group Departures", to: "/trips" },
  { label: "Weekend Getaways", to: "/trips" },
  { label: "Adventure Experiences", to: "/trips" },
  { label: "Travel Stories", to: "/our-story" },
];

const companyLinks: FooterItem[] = [
  { label: "About JUSTTRAVEL360", to: "/our-story" },
  { label: "Our Philosophy", to: "/our-story" },
  { label: "Why Travel With Us", to: "/our-story" },
  { label: "Contact Us", to: "/contact" },
  { label: "Careers", message: "Hi JUSTTRAVEL360, I'm interested in career opportunities." },
  { label: "Become a Travel Partner", message: "Hi JUSTTRAVEL360, I'd like to become a travel partner." },
  { label: "Partner With Us", message: "Hi JUSTTRAVEL360, I'd like to discuss a partnership." },
];

const supportLinks: FooterItem[] = [
  { label: "Find My Booking", message: "Hi JUSTTRAVEL360, I need help finding my booking." },
  { label: "Frequently Asked Questions", message: "Hi JUSTTRAVEL360, I have a question about travelling with you." },
  { label: "Booking Assistance", message: "Hi JUSTTRAVEL360, I need booking assistance." },
  { label: "Payment Information", message: "Hi JUSTTRAVEL360, could you share payment information?" },
  { label: "Cancellation & Refunds", message: "Hi JUSTTRAVEL360, could you share your cancellation and refund information?" },
  { label: "Travel Assistance", message: "Hi JUSTTRAVEL360, I need travel assistance." },
  { label: "Customised Trips", message: "Hi JUSTTRAVEL360, I'd like to discuss a customised trip." },
];

const policyLinks: FooterItem[] = [
  { label: "Terms & Conditions", message: "Hi JUSTTRAVEL360, could you share your Terms & Conditions?" },
  { label: "Privacy Policy", message: "Hi JUSTTRAVEL360, could you share your Privacy Policy?" },
  { label: "Booking & Payment Policy", message: "Hi JUSTTRAVEL360, could you share your Booking & Payment Policy?" },
  { label: "Cancellation & Refund Policy", message: "Hi JUSTTRAVEL360, could you share your Cancellation & Refund Policy?" },
  { label: "Rescheduling Policy", message: "Hi JUSTTRAVEL360, could you share your Rescheduling Policy?" },
  { label: "Travel Disclaimer", message: "Hi JUSTTRAVEL360, could you share your Travel Disclaimer?" },
  { label: "Cookie Policy", message: "Hi JUSTTRAVEL360, could you share your Cookie Policy?" },
];

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <section>
      <h2 className="mb-5 text-xs font-semibold uppercase text-gold">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            {item.to ? (
              <Link to={item.to} className="text-sm text-brand-white/75 transition-colors hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <a
                href={whatsappHref(item.message ?? `Hi JUSTTRAVEL360, I have a question about ${item.label}.`)}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-brand-white/75 transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 sm:px-6 lg:flex lg:gap-8 lg:px-8">
        <Link
          to="/"
          aria-label="JUSTTRAVEL360 home"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2"
        >
          <img
            src={logoAsset}
            alt=""
            aria-hidden="true"
            className="size-11 shrink-0 rounded-sm bg-brand-white object-contain p-1 sm:size-12"
          />
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-display text-base font-bold leading-tight text-forest sm:text-lg">JUSTTRAVEL360</span>
            <span className="block whitespace-nowrap text-[8px] font-semibold uppercase leading-tight text-terracotta sm:text-[9px]">We build through travel</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "text-forest" }}
              className="whitespace-nowrap py-3 text-sm text-charcoal/80 transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <Button asChild size="sm" className="hidden bg-forest text-brand-white hover:bg-ocean sm:inline-flex">
            <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp us</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-forest/10 bg-ivory px-4 py-3 shadow-sm lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:px-2">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center justify-between border-b border-forest/10 py-2 text-sm text-charcoal transition-colors hover:text-forest"
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" className="size-4 text-muted-grey" />
              </Link>
            ))}
            <Button asChild className="mt-3 w-full bg-gold text-charcoal hover:bg-gold/90">
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />
                WhatsApp us
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function WhatsAppFloatingButton() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <Button
      asChild
      size="lg"
      className={`fixed bottom-5 right-5 z-50 hidden h-14 w-14 rounded-full bg-forest text-brand-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:bg-ocean sm:inline-flex sm:w-auto sm:gap-3 sm:px-5 ${footerVisible ? "sm:hidden" : ""}`}
    >
      <a
        href={whatsappHref(bookingMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with JUSTTRAVEL360 on WhatsApp"
        title="Chat with JUSTTRAVEL360 on WhatsApp"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        <span className="hidden sm:inline">WhatsApp us</span>
        <span className="sr-only sm:hidden">WhatsApp us</span>
      </a>
    </Button>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest text-brand-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16">
        <div className="grid gap-10 border-b border-brand-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.9fr_1fr_1fr] lg:gap-8">
          <section className="lg:col-span-1">
            <p className="font-display text-3xl">JUSTTRAVEL360</p>
            <p className="mt-2 text-xs font-semibold uppercase text-gold">WE BUILD THROUGH TRAVEL.</p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-brand-white/75">
              We believe the best journeys are built around experiences, connections and stories worth remembering. Discover curated destinations, join like-minded travellers and experience the world differently.
            </p>
            <Button asChild size="sm" className="mt-6 bg-gold text-charcoal hover:bg-gold/90">
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />
                {bookingLabel}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </section>

          <FooterColumn title="Explore" items={exploreLinks} />
          <FooterColumn title="Company" items={companyLinks} />
          <FooterColumn title="Customer support" items={supportLinks} />
          <FooterColumn title="Legal & policies" items={policyLinks} />
        </div>

        <div className="grid gap-6 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase text-gold">Connect with us</p>
            <p className="mt-2 text-sm text-brand-white/75">
              Call or WhatsApp: <a href={contactNumberHref} className="text-brand-white transition-colors hover:text-gold">{contactNumberDisplay}</a>
            </p>
          </div>
          <a
            href={whatsappHref("Hi JUSTTRAVEL360, I'd like to speak with a travel expert.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-brand-white transition-colors hover:text-gold sm:justify-self-end"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Talk to an expert
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="grid gap-2 border-t border-brand-white/15 pt-5 text-xs leading-5 text-brand-white/55 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <p>© 2026 JUSTTRAVEL360. All Rights Reserved.</p>
          <p>Travel responsibly. Explore respectfully. Leave memories, not footprints.</p>
        </div>
      </div>
    </footer>
  );
}