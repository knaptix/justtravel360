import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Heart,
  Leaf,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Users,
  Waves,
} from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import heroImage from "@/assets/hero-spiti.jpg";
import bhutanImage from "@/assets/destination-bhutan.jpg";
import keralaImage from "@/assets/destination-kerala.jpg";
import rajasthanImage from "@/assets/destination-rajasthan.jpg";
import { bookingLabel, bookingMessage, bookingPriceDisplay, contactNumberDisplay, contactNumberHref, whatsappHref } from "@/lib/justtravel360";

type Region = "India" | "International";

type Destination = {
  name: string;
  region: Region;
  location: string;
  descriptor: string;
  image: string;
  alt: string;
  message: string;
};

const destinations: Destination[] = [
  {
    name: "Spiti Valley",
    region: "India",
    location: "Himachal Pradesh, India",
    descriptor: "High desert roads, quiet monasteries and a sky that seems to go on forever.",
    image: heroImage,
    alt: "A small group of hikers overlooking a Himalayan valley in Spiti",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Spiti Valley. Please share the details.",
  },
  {
    name: "Kerala",
    region: "India",
    location: "South India",
    descriptor: "Palm-lined backwaters, slow mornings and the gentle rhythm of the south.",
    image: keralaImage,
    alt: "A traditional houseboat passing palm trees on the Kerala backwaters at sunrise",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Kerala. Please share the details.",
  },
  {
    name: "Rajasthan",
    region: "India",
    location: "North-west India",
    descriptor: "Courtyard walks, storied architecture and evenings in warm desert light.",
    image: rajasthanImage,
    alt: "Travellers exploring a historic sandstone courtyard in Rajasthan",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Rajasthan. Please share the details.",
  },
  {
    name: "Bhutan",
    region: "International",
    location: "Eastern Himalaya",
    descriptor: "Green valleys, hillside dzongs and a quieter kind of mountain journey.",
    image: bhutanImage,
    alt: "A Bhutanese dzong overlooking a green Himalayan valley",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Bhutan. Please share the details.",
  },
];

const featuredTrips = [
  {
    title: "Into the quiet Himalaya",
    place: "Spiti Valley",
    detail: "For open roads, mountain air and time to take it all in.",
    image: heroImage,
    alt: "Three travellers looking across a sunlit Himalayan valley",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Spiti Valley. Please share the details.",
    category: "India · Adventure",
  },
  {
    title: "The slow-water route",
    place: "Kerala",
    detail: "A softer pace, with green backwaters and mornings on the water.",
    image: keralaImage,
    alt: "A houseboat moving through Kerala backwaters among palms",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Kerala. Please share the details.",
    category: "India · Slow travel",
  },
  {
    title: "A valley beyond the familiar",
    place: "Bhutan",
    detail: "Mountain landscapes and a thoughtful introduction to the Himalaya.",
    image: bhutanImage,
    alt: "A traditional Bhutanese dzong above a forested mountain valley",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Bhutan. Please share the details.",
    category: "International · Culture",
  },
];

const homeDestinations = destinations;

function WhatsAppCta({
  message,
  children,
  variant = "default",
  className,
  size = "lg",
}: {
  message: string;
  children: React.ReactNode;
  variant?: ButtonProps["variant"];
  className?: string;
  size?: ButtonProps["size"];
}) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <a href={whatsappHref(message)} target="_blank" rel="noreferrer">
        <MessageCircle aria-hidden="true" />
        {children}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`mb-3 text-xs font-semibold uppercase ${light ? "text-gold" : "text-terracotta"}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-4xl font-semibold leading-[1.05] sm:text-5xl ${light ? "text-brand-white" : "text-forest"}`}>
        {title}
      </h2>
      {copy ? (
        <p className={`mt-4 max-w-xl text-base leading-7 ${light ? "text-brand-white/75" : "text-charcoal/75"}`}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="group relative isolate flex min-h-72 overflow-hidden rounded-lg bg-forest sm:min-h-80">
        <img
          src={destination.image}
          alt={destination.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-charcoal/10" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold uppercase text-forest">
          {destination.region}
        </span>
        <div className="relative mt-auto w-full p-5 text-brand-white sm:p-6">
          <p className="flex items-center gap-2 text-xs uppercase text-brand-white/80">
            <MapPin aria-hidden="true" className="size-3.5 text-gold" />
            {destination.location}
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold">{destination.name}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-brand-white/85">{destination.descriptor}</p>
          <a
            href={whatsappHref(destination.message)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-white transition-colors hover:text-gold"
          >
            Ask about {destination.name}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
    </article>
  );
}

function TripCard({ trip }: { trip: (typeof featuredTrips)[number] }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-forest/10 bg-brand-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest/10">
        <img
          src={trip.image}
          alt={trip.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold text-forest">
          {trip.category}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-brand-white sm:p-6">
          <p className="text-xs font-semibold uppercase text-gold">{trip.place}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">{trip.title}</h3>
          <p className="mt-3 text-sm leading-6 text-brand-white/85">{trip.detail}</p>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <a
          href={whatsappHref(trip.message)}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-terracotta"
        >
          Ask about this trip
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}

function JourneySteps() {
  const steps = [
    { number: "01", title: "Share your idea", copy: "Tell us what kind of place, pace and experience you have in mind.", icon: MapPin },
    { number: "02", title: "Explore the journey", copy: "Discover destinations and travel styles that fit what you are looking for.", icon: Compass },
    { number: "03", title: "Shape the details", copy: "Talk through the possibilities with our team and decide what feels right.", icon: Heart },
    { number: "04", title: "Make the story", copy: "Take the first step toward a journey built around your own experience.", icon: Leaf },
  ];

  return (
    <div className="relative mt-14 grid gap-x-5 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
      <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-0 hidden border-t border-forest/50 xl:block" />
      {steps.map(({ number, title, copy, icon: Icon }) => (
        <article key={number} className="relative z-10 rounded-lg border border-forest/15 bg-brand-white p-5 pt-0 sm:p-6 sm:pt-0">
          <div className="relative grid h-16 place-items-center">
            <span className={`absolute -top-8 grid size-16 place-items-center rounded-full border-2 font-display text-2xl font-semibold shadow-sm ${number === "04" ? "border-gold bg-gold text-charcoal" : "border-forest bg-brand-white text-forest"}`}>
              {number}
            </span>
          </div>
          <Icon aria-hidden="true" className="size-5 text-terracotta" />
          <h3 className="mt-4 font-display text-xl font-semibold text-forest">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-charcoal/75">{copy}</p>
        </article>
      ))}
    </div>
  );
}

export function HomePage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[680px] items-end overflow-hidden bg-forest text-brand-white sm:min-h-[740px] lg:min-h-[calc(100svh-76px)]">
        <img
          src={heroImage}
          alt="A group of travellers taking in the last light over a Himalayan valley"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/5" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
          <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase text-brand-white">
            <span className="h-px w-9 bg-gold" /> JUSTTRAVEL360
          </p>
          <h1 className="max-w-4xl font-display text-6xl leading-[0.96] text-brand-white sm:text-7xl lg:text-8xl">
            We build through travel.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-brand-white/85 sm:text-lg">
            Curated destinations, meaningful experiences and good company — for journeys that stay with you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppCta
              message="Hi JUSTTRAVEL360, I'd like to talk with a travel expert about my next journey."
              className="bg-gold text-charcoal hover:bg-gold/90"
            >
              Talk to an expert
            </WhatsAppCta>
            <Button asChild size="lg" variant="outline" className="border-brand-white/60 bg-charcoal/20 text-brand-white hover:bg-brand-white/10 hover:text-brand-white">
              <Link to="/trips">
                Explore trips
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs text-brand-white/75 sm:mt-16">
            <span className="grid size-8 place-items-center rounded-full border border-brand-white/40">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
            <span>India · International · Group travel</span>
          </div>
        </div>
        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 text-xs font-medium uppercase text-brand-white/75 xl:block">
          Go a little further
        </div>
      </section>

      <section className="border-b border-forest/10 bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:gap-8 sm:px-8 lg:px-10">
          <p className="flex items-center gap-3 text-sm font-medium text-forest"><Compass aria-hidden="true" className="size-5 text-terracotta" /> Curated destinations</p>
          <p className="flex items-center gap-3 text-sm font-medium text-forest"><Users aria-hidden="true" className="size-5 text-terracotta" /> Like-minded travellers</p>
          <p className="flex items-center gap-3 text-sm font-medium text-forest"><Heart aria-hidden="true" className="size-5 text-terracotta" /> Stories worth remembering</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-9 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-10 lg:py-24">
        <div className="relative min-h-[350px] overflow-hidden sm:min-h-[450px]">
          <img
            src={keralaImage}
            alt="A houseboat drifting along the green Kerala backwaters"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-ivory px-4 py-3 sm:bottom-6 sm:left-6">
            <p className="text-xs font-semibold uppercase text-terracotta">Find your next journey</p>
            <p className="mt-1 font-display text-2xl text-forest">Go a little deeper.</p>
          </div>
        </div>
        <div className="py-2 lg:py-8">
          <p className="mb-3 text-xs font-semibold uppercase text-terracotta">A different way to see the world</p>
          <h2 className="max-w-xl font-display text-5xl leading-[1.03] text-forest sm:text-6xl">
            It’s not only where you go.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-charcoal/75">
            The best journeys are built around experiences, connections and stories worth remembering. Discover a place with intention, travel alongside people who share your curiosity and let the moments between destinations become part of the story.
          </p>
          <Link to="/our-story" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-terracotta">
            The JUSTTRAVEL360 philosophy
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
            <SectionHeading
              eyebrow="A world of possibility"
              title="Places worth getting lost in."
              copy="From the stillness of the high mountains to the softness of the backwaters, find a place that feels like yours."
            />
            <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-terracotta sm:mb-1">
              All destinations <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {homeDestinations.map((destination) => (
              <DestinationCard key={destination.name} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="The journey, together"
            title="A little more connection. A lot more story."
            copy="We believe travel is richer when it brings people together — around new places, shared experiences and the stories that stay long after the journey ends."
          />
          <JourneySteps />
          <div className="mt-10">
            <WhatsAppCta
              message="Hi JUSTTRAVEL360, I'd like to hear about group travel and upcoming departures."
              className="bg-forest text-brand-white hover:bg-ocean"
            >
              Discover group travel
            </WhatsAppCta>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-10 lg:py-24">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase text-terracotta">Start with a conversation</p>
          <h2 className="max-w-3xl font-display text-5xl leading-[1.04] text-forest sm:text-6xl">
            Your next story starts somewhere.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-charcoal/75">
            Tell us what you’re drawn to. We’ll help you explore the possibilities.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button asChild size="lg" className="bg-forest text-brand-white hover:bg-ocean">
            <Link to="/destinations">Browse destinations <ArrowRight aria-hidden="true" /></Link>
          </Button>
          <WhatsAppCta message={bookingMessage} variant="outline" className="border-forest/25 text-forest hover:bg-forest/5 hover:text-forest">
            {bookingLabel}
          </WhatsAppCta>
        </div>
      </section>
    </main>
  );
}

export function OurStoryPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-10 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase text-terracotta">Our story · Our philosophy</p>
          <h1 className="font-display text-5xl leading-[1.03] text-forest sm:text-6xl lg:text-7xl">
            We build through travel.
          </h1>
          <p className="mt-6 text-lg leading-8 text-charcoal/80">
            We believe the best journeys are built around experiences, connections and stories worth remembering.
          </p>
          <p className="mt-4 text-base leading-7 text-charcoal/70">
            JUSTTRAVEL360 is for curious travellers who want to discover curated destinations, join like-minded people and experience the world differently. Every journey is an invitation to look closer, connect more deeply and bring home a story of your own.
          </p>
          <Link to="/destinations" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-terracotta">
            See where you could go <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px]">
          <img
            src={rajasthanImage}
            alt="Two travellers walking through a sunlit Rajasthan courtyard"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 max-w-xs bg-forest p-5 text-brand-white sm:p-6">
            <p className="font-display text-2xl">Experiences. Connections. Stories.</p>
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-brand-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Why travel with us"
            title="The moments are the destination, too."
            copy="Travel is more than a place on a map. It’s what happens when you make room for the experience, the people and the unexpected in between."
            light
          />
          <div className="mt-12 grid gap-8 border-t border-brand-white/20 pt-8 md:grid-cols-3 md:gap-10">
            <article>
              <Mountain aria-hidden="true" className="size-6 text-gold" />
              <h2 className="mt-5 font-display text-2xl">Experience the place</h2>
              <p className="mt-2 text-sm leading-6 text-brand-white/75">Choose the landscapes, local culture and little discoveries that make a destination memorable.</p>
            </article>
            <article>
              <Users aria-hidden="true" className="size-6 text-gold" />
              <h2 className="mt-5 font-display text-2xl">Meet along the way</h2>
              <p className="mt-2 text-sm leading-6 text-brand-white/75">Travel with like-minded people and make space for the connections that grow on the road.</p>
            </article>
            <article>
              <Heart aria-hidden="true" className="size-6 text-gold" />
              <h2 className="mt-5 font-display text-2xl">Bring the story home</h2>
              <p className="mt-2 text-sm leading-6 text-brand-white/75">Return with more than photographs: take home the moments and perspectives worth remembering.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10 lg:py-24">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase text-terracotta">Travel responsibly</p>
          <h2 className="font-display text-4xl text-forest sm:text-5xl">Leave memories, not footprints.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-charcoal/75">
            Travel responsibly. Explore respectfully. Leave memories, not footprints.
          </p>
        </div>
        <WhatsAppCta
          message="Hi JUSTTRAVEL360, I'd like to learn about your travel experiences."
          className="bg-forest text-brand-white hover:bg-ocean"
        >
          Meet the journey
        </WhatsAppCta>
      </section>
    </main>
  );
}

export function DestinationsPage() {
  const filters = ["All", "India", "International"] as const;
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const visibleDestinations = destinations.filter((destination) =>
    activeFilter === "All" ? true : destination.region === activeFilter,
  );

  return (
    <main>
      <section className="bg-forest text-brand-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14 lg:px-10 lg:py-20">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase text-gold">Destinations · India and beyond</p>
            <h1 className="font-display text-5xl leading-[1.03] text-brand-white sm:text-6xl lg:text-7xl">Places worth getting lost in.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-brand-white/75">
              Find a landscape that stays with you — from Himalayan horizons and storied courtyards to calm waters and green valleys.
            </p>
          </div>
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[390px]">
            <img src={bhutanImage} alt="A Bhutanese dzong above a Himalayan valley" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
            <p className="absolute bottom-4 left-4 bg-ivory px-3 py-2 text-xs font-semibold uppercase text-forest">A little further, a little deeper</p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 border-b border-forest/15 pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-terracotta">Choose your landscape</p>
              <h2 className="font-display text-4xl text-forest sm:text-5xl">Find the place that calls.</h2>
            </div>
            <div role="group" aria-label="Filter destinations by region" className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  type="button"
                  variant={activeFilter === filter ? "default" : "outline"}
                  size="sm"
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={activeFilter === filter ? "bg-forest text-brand-white hover:bg-ocean" : "border-forest/20 text-forest hover:bg-forest/5"}
                >
                  {filter === "All" ? "All places" : filter}
                </Button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">Showing {visibleDestinations.length} destinations</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleDestinations.map((destination) => (
              <DestinationCard key={destination.name} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase text-terracotta">Somewhere else on your mind?</p>
            <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">Tell us where you’re dreaming of.</h2>
          </div>
          <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to explore a destination that's not listed on your site.">
            Ask our team
          </WhatsAppCta>
        </div>
      </section>
    </main>
  );
}

export function TripsPage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[500px] items-end overflow-hidden bg-forest text-brand-white sm:min-h-[580px]">
        <img src={heroImage} alt="Travellers standing together above a wide Himalayan valley" className="absolute inset-0 h-full w-full object-cover object-[55%_center]" fetchPriority="high" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/10" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:px-10">
          <p className="mb-4 text-xs font-semibold uppercase text-gold">JUSTTRAVEL360 Trips · Group departures</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.02] text-brand-white sm:text-6xl lg:text-7xl">A trip is the beginning of a story.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-brand-white/85">
            Choose the feeling you’re after — mountain air, slower days by the water, or a new culture to discover. Then talk with us about the details.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-gold text-charcoal hover:bg-gold/90">
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer">{bookingLabel} <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-brand-white/50 bg-charcoal/20 text-brand-white hover:bg-brand-white/10 hover:text-brand-white">
              <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to ask about group departures.")} target="_blank" rel="noreferrer">Ask about group travel <MessageCircle aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
        <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <SectionHeading
            eyebrow="A few ways to begin"
            title="Journeys made for the feeling."
            copy="Explore a few places to start. Every trip enquiry begins with a conversation about the experience you want."
          />
          <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-terracotta sm:mb-1">
            Explore all destinations <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredTrips.map((trip) => <TripCard key={trip.title} trip={trip} />)}
        </div>
      </section>

      <section className="bg-ocean py-14 text-brand-white sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase text-gold">Plan something of your own</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight text-brand-white sm:text-5xl">The best journey starts with your idea.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-white/80">Tell us what you’re imagining — a weekend away, a group adventure or a longer escape.</p>
          </div>
          <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to talk about a customised trip.">
            Talk to an expert
          </WhatsAppCta>
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase text-terracotta">Contact · Booking assistance</p>
          <h1 className="font-display text-5xl leading-[1.03] text-forest sm:text-6xl lg:text-7xl">Your next story starts with a conversation.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-charcoal/75">
            Tell us what you’re hoping to experience. Whether you have a place in mind or are still finding your way, our team is here to help you explore the next step.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to talk with a travel expert about my next journey." className="bg-forest text-brand-white hover:bg-ocean">
              Talk to an expert
            </WhatsAppCta>
            <Button asChild variant="outline" size="lg" className="border-forest/25 text-forest hover:bg-forest/5 hover:text-forest">
              <a href={contactNumberHref}><Phone aria-hidden="true" /> Call {contactNumberDisplay}</a>
            </Button>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden bg-forest sm:min-h-[460px]">
          <img src={keralaImage} alt="A houseboat on Kerala’s quiet backwaters at sunset" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 text-brand-white sm:p-8">
            <p className="text-xs font-semibold uppercase text-gold">GET IN TOUCH</p>
            <p className="mt-2 font-display text-3xl">Let’s plan what’s next.</p>
            <p className="mt-2 text-sm text-brand-white/80">Call or WhatsApp {contactNumberDisplay}</p>
          </div>
        </div>
      </section>

      <section className="bg-brand-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Here for the details"
            title="What can we help you plan?"
            copy="Choose the conversation you need. We’ll start there."
          />
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="border-t border-forest/20 pt-5">
              <MessageCircle aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl text-forest">A new trip</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Ask about destinations, curated trips or the <span className="font-semibold">{bookingPriceDisplay}</span> booking option.</p>
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta">
                Start on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </article>
            <article className="border-t border-forest/20 pt-5">
              <Users aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl text-forest">A group journey</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Get in touch about group departures, weekend getaways and shared adventures.</p>
              <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to hear about group travel and upcoming departures.")} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta">
                Ask about group travel <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </article>
            <article className="border-t border-forest/20 pt-5">
              <Phone aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl text-forest">Booking assistance</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Need help finding a booking or have a question before you go?</p>
              <a href={whatsappHref("Hi JUSTTRAVEL360, I need assistance with an existing booking.")} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta">
                Message our team <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}