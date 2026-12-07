import { useEffect, useState, type FocusEvent, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Linkedin, Menu, MessageCircle, Phone, X, Youtube } from "lucide-react";

import logoAsset from "@/assets/justtravel360-logo-final.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { bookingLabel, bookingMessage, contactNumberDisplay, contactNumberHref, whatsappHref } from "@/lib/justtravel360";
import { subscribeToNewsletter } from "@/lib/newsletter.functions";
import { newsletterSubscriptionSchema } from "@/lib/newsletter-schema";

const navigation = [
  { to: "/destinations", label: "Destinations" },
  { to: "/trips", label: "Curated trips" },
  { to: "/our-story", label: "Our story" },
  { to: "/contact", label: "Contact" },
] as const;

const socialIcons = [
  { label: "Instagram", Icon: Instagram },
  { label: "Facebook", Icon: Facebook },
  { label: "YouTube", Icon: Youtube },
  { label: "LinkedIn", Icon: Linkedin },
] as const;

type InternalPath = (typeof navigation)[number]["to"];

function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt=""
      aria-hidden="true"
      className={`block h-auto max-w-full object-contain ${className}`}
      decoding="async"
    />
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ocean/10 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 sm:px-6 lg:flex lg:gap-8 lg:px-8">
        <Link
          to="/"
          aria-label="JUSTTRAVEL360 home"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center"
        >
          <BrandLogo className="w-[clamp(9rem,24vw,15rem)] max-h-14" />
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "text-ocean" }}
              className="group relative whitespace-nowrap py-3 text-sm font-medium text-charcoal/80 transition-colors hover:text-ocean"
            >
              {item.label}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <Button asChild size="icon" className="min-h-11 min-w-11 rounded-full bg-whatsapp text-brand-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-whatsapp/90 md:h-11 md:w-auto md:px-5">
            <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer" aria-label={`Plan your trip on WhatsApp. ${bookingLabel}`}>
              <MessageCircle aria-hidden="true" />
              <span className="hidden md:inline">Plan your trip</span>
              <ArrowUpRight aria-hidden="true" className="hidden md:inline-flex" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="min-h-11 min-w-11 rounded-full border-ocean/20 bg-brand-white lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-ocean/10 bg-ivory px-4 py-3 shadow-sm lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:px-2">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to as InternalPath}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center justify-between border-b border-ocean/10 py-2 text-sm font-medium text-charcoal transition-colors hover:text-ocean"
              >
                {item.label}
                <ArrowRight aria-hidden="true" className="size-4 text-terracotta" />
              </Link>
            ))}
            <Button asChild className="mt-3 min-h-11 w-full rounded-full bg-whatsapp text-brand-white hover:bg-whatsapp/90">
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />
                Plan your trip on WhatsApp
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function NewsletterSignup() {
  const submitSubscription = useServerFn(subscribeToNewsletter);
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = newsletterSubscriptionSchema.safeParse({ email });

    if (!parsed.success) {
      setFeedback(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setFeedback("");

    try {
      const result = await submitSubscription({ data: parsed.data });
      if (result.ok) {
        setEmail("");
        setFeedback("You’re on the list.");
      } else {
        setFeedback("We couldn’t save that just now. Please try again.");
      }
    } catch {
      setFeedback("We couldn’t save that just now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="min-w-0">
      <p className="mb-2 text-xs font-semibold uppercase text-terracotta">Notes from the road</p>
      <h2 id="newsletter-title" className="font-display text-xl font-semibold text-ocean">A little inspiration from the road.</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-charcoal/70">Join the list for future journeys and stories.</p>
      <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <Input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          aria-label="Your email address"
          aria-describedby="newsletter-feedback"
          className="min-h-11 rounded-full border-ocean/20 bg-brand-white px-4"
        />
        <Button type="submit" disabled={submitting} className="min-h-11 rounded-full bg-ocean px-4 text-brand-white hover:bg-ocean/90">
          {submitting ? "Joining…" : "Join"}
          <ArrowRight aria-hidden="true" />
        </Button>
      </form>
      <p id="newsletter-feedback" role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-charcoal/70">
        {feedback}
      </p>
    </section>
  );
}

export function WhatsAppFloatingButton() {
  const [footerVisible, setFooterVisible] = useState(false);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [dismissedByClick, setDismissedByClick] = useState(false);
  const panelOpen = (pointerWithin || focusWithin || pinnedOpen) && !dismissedByClick;

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      setFooterVisible(Boolean(entries[0]?.isIntersecting));
    }, { threshold: 0.02 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setFocusWithin(false);
    }
  }

  return (
    <div
      className={`group fixed bottom-3 right-3 z-50 sm:bottom-5 sm:right-5 ${footerVisible ? "hidden" : ""}`}
      onPointerEnter={() => {
        setPointerWithin(true);
        setDismissedByClick(false);
      }}
      onPointerLeave={() => {
        setPointerWithin(false);
        setDismissedByClick(false);
      }}
      onFocusCapture={() => {
        setFocusWithin(true);
        setDismissedByClick(false);
      }}
      onBlurCapture={handleBlur}
    >
      <section
        id="whatsapp-quick-panel"
        aria-label="Quick travel questions"
        aria-hidden={!panelOpen}
        className={`absolute bottom-[calc(100%+0.75rem)] right-0 w-[min(21rem,calc(100vw-1.5rem))] origin-bottom-right rounded-lg border border-ocean/15 bg-brand-white p-5 text-charcoal shadow-travel transition duration-200 ${panelOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-2 opacity-0"}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-terracotta">A good place to start</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-ocean">Planning a journey?</h2>
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/20 text-ocean" aria-hidden="true">
            <MessageCircle className="size-4" />
          </span>
        </div>
        <div className="mt-4 divide-y divide-ocean/10">
          <details className="group/faq py-3 first:pt-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-charcoal marker:hidden">
              How do I get started?
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-terracotta transition-transform group-open/faq:rotate-90" />
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-charcoal/70">Share a destination, dates, or simply the kind of journey you’re imagining.</p>
          </details>
          <details className="group/faq py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-charcoal marker:hidden">
              Can a trip be tailored?
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-terracotta transition-transform group-open/faq:rotate-90" />
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-charcoal/70">Yes. Tell the team what pace, place, and experience feel right for you.</p>
          </details>
          <details className="group/faq py-3 last:pb-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-charcoal marker:hidden">
              Is the ₹4,999 option checkout?
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-terracotta transition-transform group-open/faq:rotate-90" />
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-charcoal/70">It starts an enquiry, not an online checkout. The team can share the details in chat.</p>
          </details>
        </div>
        <Button asChild className="mt-4 min-h-11 w-full rounded-full bg-whatsapp text-brand-white hover:bg-whatsapp/90">
          <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            Chat with us on WhatsApp
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </section>
      <Button
        type="button"
        size="icon"
        className="min-h-12 min-w-12 rounded-full bg-whatsapp text-brand-white shadow-travel transition-transform duration-300 hover:-translate-y-1 hover:bg-whatsapp/90 sm:min-h-14 sm:min-w-14"
        aria-label={panelOpen ? "Close travel questions" : "Open travel questions and chat on WhatsApp"}
        aria-expanded={panelOpen}
        aria-controls="whatsapp-quick-panel"
        onClick={() => {
          setPinnedOpen((open) => {
            const next = !open;
            setDismissedByClick(!next);
            return next;
          });
        }}
      >
        {panelOpen ? <X aria-hidden="true" className="size-5" /> : <MessageCircle aria-hidden="true" className="size-5" />}
      </Button>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ocean/10 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-10 border-b border-ocean/15 pb-10 md:grid-cols-2 lg:grid-cols-[1.05fr_0.85fr_0.9fr_0.8fr_1.2fr] lg:gap-6">
          <section className="max-w-xs">
            <Link to="/" aria-label="JUSTTRAVEL360 home" className="inline-flex w-52 max-w-full items-center">
              <BrandLogo className="max-h-12" />
            </Link>
            <p className="mt-5 text-xs font-semibold uppercase text-terracotta">We build through travel.</p>
            <p className="mt-2 text-sm leading-6 text-charcoal/70">We believe the best journeys are built around experiences, connections, and stories worth remembering.</p>
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase text-terracotta">Connect with us</h2>
              <ul aria-label="Social profiles; official links coming soon" className="mt-3 flex flex-wrap gap-2">
                {socialIcons.map(({ label, Icon }) => (
                  <li key={label}>
                    <span role="img" aria-label={`${label} profile link coming soon`} title={`${label} link coming soon`} className="grid size-10 place-items-center rounded-full border border-ocean/15 bg-brand-white text-ocean">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-charcoal/60">Official profile links coming soon.</p>
            </div>
          </section>

          <nav aria-label="Footer navigation" className="min-w-0">
            <h2 className="mb-4 text-xs font-semibold uppercase text-terracotta">Find your next journey</h2>
            <ul className="space-y-3">
              <li><Link to="/destinations" className="text-sm text-charcoal/75 transition-colors hover:text-ocean">Destinations</Link></li>
              <li><Link to="/trips" className="text-sm text-charcoal/75 transition-colors hover:text-ocean">Trips</Link></li>
              <li><Link to="/trips" className="text-sm text-charcoal/75 transition-colors hover:text-ocean">Group Travel</Link></li>
              <li><Link to="/our-story" className="text-sm text-charcoal/75 transition-colors hover:text-ocean">Our Story</Link></li>
              <li><Link to="/contact" className="text-sm text-charcoal/75 transition-colors hover:text-ocean">Contact</Link></li>
            </ul>
          </nav>

          <section className="min-w-0">
            <h2 className="mb-4 text-xs font-semibold uppercase text-terracotta">Booking support</h2>
            <Button asChild size="default" className="min-h-11 w-full rounded-full bg-whatsapp px-3 text-brand-white hover:bg-whatsapp/90">
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> {bookingLabel}
              </a>
            </Button>
            <a href={whatsappHref("Hi JUSTTRAVEL360, I need help with an existing booking.")} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">
              Find Booking <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to speak with a travel expert.")} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">
              Talk to an Expert <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </section>

          <section className="min-w-0">
            <h2 className="mb-4 text-xs font-semibold uppercase text-terracotta">Get in touch</h2>
            <a href={contactNumberHref} className="flex items-center gap-2 text-sm text-charcoal/75 transition-colors hover:text-ocean">
              <Phone aria-hidden="true" className="size-4 text-ocean" /> {contactNumberDisplay}
            </a>
            <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to talk about a journey.")} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">
              <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </section>

          <NewsletterSignup />
        </div>

        <div className="grid gap-3 pt-5 text-xs leading-5 text-charcoal/60 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <p>© {new Date().getFullYear()} · Travel responsibly. Explore respectfully.</p>
          <p className="sm:text-right">We build through travel.</p>
        </div>
      </div>
    </footer>
  );
}
