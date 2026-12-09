import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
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

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImage from "@/assets/hero-spiti.jpg";
import bhutanImage from "@/assets/destination-bhutan.jpg";
import keralaImage from "@/assets/destination-kerala.jpg";
import rajasthanImage from "@/assets/destination-rajasthan.jpg";
import {
  bookingLabel,
  bookingMessage,
  bookingPriceDisplay,
  contactNumberDisplay,
  contactNumberHref,
  whatsappHref,
} from "@/lib/justtravel360";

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
    descriptor: "High desert roads, quiet monasteries, and a sky that seems to go on forever.",
    image: heroImage,
    alt: "Travellers looking out across a wide Himalayan valley in Spiti",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Spiti Valley. Please share the details.",
  },
  {
    name: "Kerala",
    region: "India",
    location: "South India",
    descriptor: "Palm-lined backwaters, slow mornings, and the gentle rhythm of the south.",
    image: keralaImage,
    alt: "A traditional houseboat passing palm trees on the Kerala backwaters",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Kerala. Please share the details.",
  },
  {
    name: "Rajasthan",
    region: "India",
    location: "North-west India",
    descriptor: "Storied courtyards, architectural details, and warm desert light.",
    image: rajasthanImage,
    alt: "Travellers exploring a historic sandstone courtyard in Rajasthan",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Rajasthan. Please share the details.",
  },
  {
    name: "Bhutan",
    region: "International",
    location: "Eastern Himalaya",
    descriptor: "Green valleys, hillside dzongs, and a quieter kind of mountain journey.",
    image: bhutanImage,
    alt: "A Bhutanese dzong overlooking a green Himalayan valley",
    message: "Hi JUSTTRAVEL360, I'm interested in a curated journey to Bhutan. Please share the details.",
  },
];

const featuredTrips = [
  {
    title: "Into the quiet Himalaya",
    place: "Spiti Valley",
    detail: "For open roads, mountain air, and time to take it all in.",
    image: heroImage,
    alt: "Travellers looking across a sunlit Himalayan valley",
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

function WhatsAppCta({
  message,
  children,
  className = "",
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Button asChild size="lg" className={`min-h-11 rounded-full bg-whatsapp text-brand-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-whatsapp/90 ${className}`}>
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
  centered = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-xs font-semibold uppercase ${light ? "text-gold" : "text-terracotta"}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl font-semibold leading-[1.06] sm:text-5xl ${light ? "text-brand-white" : "text-ocean"}`}>{title}</h2>
      {copy ? <p className={`mt-4 text-base leading-7 ${light ? "text-brand-white/75" : "text-charcoal/70"}`}>{copy}</p> : null}
    </div>
  );
}

function TravelRouteOverlay() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 180"
      fill="none"
      className="travel-route-overlay pointer-events-none absolute right-[5%] top-[15%] z-0 hidden w-[min(29rem,38vw)] text-gold/80 md:block"
    >
      <path d="M14 150C72 144 77 73 135 72s69 51 115 24 30-45 56-67" pathLength="1000" className="travel-route-line" />
      <circle cx="14" cy="150" r="4" className="travel-route-origin" />
      <circle cx="306" cy="29" r="4" className="travel-route-marker" />
    </svg>
  );
}

function DestinationCard({ destination, featured = false }: { destination: Destination; featured?: boolean }) {
  return (
    <article className={`group relative isolate flex min-h-72 overflow-hidden rounded-lg bg-ocean ${featured ? "sm:min-h-[30rem] xl:row-span-2" : "sm:min-h-[14rem]"}`}>
      <img
        src={destination.image}
        alt={destination.alt}
        loading="lazy"
        decoding="async"
        className="travel-image absolute inset-0 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-charcoal/5 transition-opacity duration-500 group-hover:opacity-90" />
      <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-semibold uppercase text-ocean">{destination.region}</span>
      <div className="relative mt-auto w-full p-5 text-brand-white sm:p-6">
        <p className="flex items-center gap-2 text-xs uppercase text-brand-white/80">
          <MapPin aria-hidden="true" className="size-3.5 text-gold" />{destination.location}
        </p>
        <h3 className={`mt-2 font-display font-semibold ${featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{destination.name}</h3>
        <p className="mt-2 max-w-lg text-sm leading-6 text-brand-white/85">{destination.descriptor}</p>
        <a href={whatsappHref(destination.message)} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
          Ask about {destination.name} <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}

function TripCard({ trip }: { trip: (typeof featuredTrips)[number] }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-ocean/10 bg-brand-white transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-ocean/10">
        <img src={trip.image} alt={trip.alt} loading="lazy" decoding="async" className="travel-image size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-semibold text-ocean">{trip.category}</span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-brand-white sm:p-6">
          <p className="text-xs font-semibold uppercase text-gold">{trip.place}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">{trip.title}</h3>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm leading-6 text-charcoal/70">{trip.detail}</p>
        <a href={whatsappHref(trip.message)} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">
          Ask about this trip <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}

function JourneySteps() {
  const steps = [
    { number: "01", title: "Share your idea", copy: "Tell us the place, pace, and experience you have in mind.", icon: MessageCircle },
    { number: "02", title: "Explore the possibilities", copy: "Discover destinations and travel styles that fit your curiosity.", icon: Compass },
    { number: "03", title: "Shape the details", copy: "Talk through the possibilities with the travel team.", icon: MapPin },
    { number: "04", title: "Make the story", copy: "Take the first step toward a journey built around you.", icon: Heart },
  ];

  return (
    <div className="relative mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-5 hidden border-t border-ocean/25 xl:block" />
      {steps.map(({ number, title, copy, icon: Icon }) => (
        <article key={number} className="relative z-10 rounded-lg border border-ocean/15 bg-brand-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ocean bg-ivory font-display text-sm font-semibold text-ocean">{number}</span>
            <Icon aria-hidden="true" className="size-5 shrink-0 text-terracotta" />
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold text-ocean">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-charcoal/70">{copy}</p>
        </article>
      ))}
    </div>
  );
}

function ExperiencesSection() {
  const experiences = [
    { icon: Mountain, title: "Change your altitude", copy: "Find the stillness of a high mountain road and the scale of a wider horizon." },
    { icon: Waves, title: "Let the day slow down", copy: "Follow the backwaters, take a longer pause, and settle into a softer rhythm." },
    { icon: Users, title: "Meet along the way", copy: "Travel with curious people and make room for the connections that grow on the road." },
  ];

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div className="relative min-h-[23rem] overflow-hidden rounded-lg bg-ocean sm:min-h-[31rem]">
            <img src={keralaImage} alt="A houseboat drifting through Kerala’s green backwaters" loading="lazy" decoding="async" className="travel-image absolute inset-0 size-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 max-w-xs font-display text-2xl font-semibold text-brand-white sm:bottom-7 sm:left-7 sm:text-3xl">The moments between places are part of the journey.</p>
          </div>
          <div>
            <SectionHeading eyebrow="Experiences, not checklists" title="Travel for the feeling of being there." copy="Choose the landscape, the pace, and the kind of connection that makes a trip feel like your own." />
            <div className="mt-9 divide-y divide-ocean/15 border-y border-ocean/15">
              {experiences.map(({ icon: Icon, title, copy }, index) => (
                <article key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-5">
                  <span className="font-display text-sm font-semibold text-terracotta">0{index + 1}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-ocean" />
                      <h3 className="font-display text-lg font-semibold text-ocean">{title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-charcoal/70">{copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link to="/our-story" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">
              Discover our approach <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyTravelSection() {
  const reasons = [
    { icon: Compass, title: "Travel with intention", copy: "Start with what you want to feel, not just where you want to go." },
    { icon: Users, title: "Find good company", copy: "Make room for shared moments and conversations along the way." },
    { icon: Leaf, title: "Leave room to wander", copy: "A journey can be thoughtfully shaped without scripting every moment." },
  ];

  return (
    <section className="bg-ocean py-16 text-brand-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading eyebrow="Why travel with us" title="A little more connection. A lot more story." copy="The best journeys leave space for the place, the people, and the unexpected in between." light />
        <div className="mt-10 grid gap-8 border-t border-brand-white/20 pt-8 md:grid-cols-3 md:gap-10">
          {reasons.map(({ icon: Icon, title, copy }) => (
            <article key={title}>
              <Icon aria-hidden="true" className="size-6 text-gold" />
              <h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-white/75">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoriesSection() {
  const stories = [
    { title: "Into the wide-open quiet", place: "Spiti Valley", category: "India · Mountain journey", image: heroImage, alt: "Travellers taking in the last light over a wide Himalayan valley", copy: "Follow high roads into the mountains, where the horizon opens wide and the day finds its own pace.", message: "Hi JUSTTRAVEL360, I’d like to explore a journey to Spiti Valley. Please share the details." },
    { title: "Let the water set the pace", place: "Kerala", category: "India · Slow travel", image: keralaImage, alt: "A houseboat drifting through Kerala’s quiet backwaters", copy: "A softer journey through palm-lined canals, warm light, and unhurried hours beside the backwaters.", message: "Hi JUSTTRAVEL360, I’d like to explore a journey to Kerala. Please share the details." },
    { title: "Look closer at the old cities", place: "Rajasthan", category: "India · Culture", image: rajasthanImage, alt: "A sunlit historic courtyard in Rajasthan", copy: "Pause beneath carved arches and sunlit courtyards, where colour and craft reward a slower look.", message: "Hi JUSTTRAVEL360, I’d like to explore a journey to Rajasthan. Please share the details." },
  ];

  return (
    <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
          <SectionHeading eyebrow="Field notes · Journey inspiration" title="Stories that begin with a place." copy="Imagine the landscapes, details, and slower moments that could shape a journey of your own." />
          <Link to="/our-story" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta sm:mb-1">
            More about us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story, index) => {
            const featured = index === 0;
            return (
              <article key={story.title} className={`group relative isolate flex min-h-[24rem] overflow-hidden rounded-lg bg-ocean ${featured ? "min-h-[28rem] md:col-span-2 xl:col-span-2 xl:min-h-[31rem]" : ""}`}>
                <img src={story.image} alt={story.alt} loading="lazy" decoding="async" className="travel-image absolute inset-0 size-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className={`relative mt-auto w-full p-5 text-brand-white sm:p-6 ${featured ? "lg:p-8" : ""}`}>
                  <p className="text-xs font-semibold uppercase text-gold">{story.category}</p>
                  <h3 className={`mt-2 max-w-2xl font-display font-semibold leading-tight ${featured ? "text-3xl sm:text-5xl" : "text-2xl"}`}>{story.title}</h3>
                  <p className={`mt-3 text-sm leading-6 text-brand-white/85 ${featured ? "max-w-2xl" : "max-w-lg"}`}>{story.copy}</p>
                  <a href={whatsappHref(story.message)} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                    Ask about {story.place} <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const faqItems = [
  {
    question: "How do I start planning a trip?",
    answer: "Send a WhatsApp message with a destination, dates, or the kind of experience you have in mind. The travel team can talk through the next steps with you.",
  },
  {
    question: "Can a journey be customised?",
    answer: "Yes. Share the pace, places, and experiences you are drawn to, and start a conversation about a journey shaped around your interests.",
  },
  {
    question: "Which destinations can I explore?",
    answer: "Current featured destinations include Spiti Valley, Kerala, Rajasthan, and Bhutan. You can also ask about a place that is not listed.",
  },
  {
    question: "Is the ₹4,999 booking option an online checkout?",
    answer: "No. It is an enquiry option, not an online checkout. Message the team on WhatsApp to discuss the details.",
  },
];

function FaqSection() {
  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <SectionHeading eyebrow="The useful details" title="A few things you might be wondering." copy="If your question is not here, our travel team is a message away." />
        <Accordion type="single" collapsible className="border-t border-ocean/15">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-ocean/15">
              <AccordionTrigger className="min-h-14 py-4 text-left font-semibold text-ocean hover:no-underline">{item.question}</AccordionTrigger>
              <AccordionContent className="max-w-2xl pr-6 text-sm leading-6 text-charcoal/70">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ConversationBand({
  eyebrow = "Start with a conversation",
  title = "Your next story starts somewhere.",
  copy = "Tell us what you’re drawn to. We’ll help you explore the possibilities.",
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
}) {
  return (
    <section className="bg-gold/15 py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-10">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-terracotta">{eyebrow}</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold leading-tight text-ocean sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-charcoal/70">{copy}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <WhatsAppCta message={bookingMessage}>{bookingLabel}</WhatsAppCta>
          <Button asChild variant="outline" size="lg" className="min-h-11 rounded-full border-ocean/25 bg-brand-white text-ocean hover:bg-ivory hover:text-ocean">
            <Link to="/destinations">Explore destinations <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-ocean text-brand-white sm:min-h-[680px] lg:min-h-[calc(100svh-5rem)]">
        <img src={heroImage} alt="Travellers taking in the final light over a wide Himalayan valley" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover object-[62%_center]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/40 to-charcoal/5" />
        <TravelRouteOverlay />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
          <div className="travel-hero-copy max-w-4xl">
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase text-brand-white">
              <span className="h-px w-9 bg-gold" /> Journeys made personal
            </p>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
              Leave the ordinary.<br />Find your <span className="text-gold">elsewhere.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-brand-white/85 sm:text-lg">
              Curated destinations, meaningful experiences, and good company — for journeys that stay with you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to talk with a travel expert about my next journey.">Plan on WhatsApp</WhatsAppCta>
              <Button asChild size="lg" variant="outline" className="min-h-11 rounded-full border-brand-white/60 bg-charcoal/20 text-brand-white hover:bg-brand-white/10 hover:text-brand-white">
                <Link to="/trips">Explore journeys <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
          <a href="#featured-destinations" className="mt-12 inline-flex min-h-11 items-center gap-3 text-xs font-medium uppercase text-brand-white/80 transition-colors hover:text-gold">
            <span className="grid size-9 place-items-center rounded-full border border-brand-white/40"><ArrowDown aria-hidden="true" className="size-4" /></span>
            India · International · Group travel
          </a>
        </div>
      </section>

      <section aria-label="Travel values" className="border-b border-ocean/10 bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 sm:gap-8 sm:px-8 lg:px-10">
          <p className="flex items-center gap-3 text-sm font-medium text-ocean"><Compass aria-hidden="true" className="size-5 text-terracotta" /> Curated destinations</p>
          <p className="flex items-center gap-3 text-sm font-medium text-ocean"><Users aria-hidden="true" className="size-5 text-terracotta" /> Like-minded travellers</p>
          <p className="flex items-center gap-3 text-sm font-medium text-ocean"><Heart aria-hidden="true" className="size-5 text-terracotta" /> Stories worth remembering</p>
        </div>
      </section>

      <section id="featured-destinations" className="scroll-mt-24 bg-brand-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
            <SectionHeading eyebrow="A world of possibility" title="Places worth getting lost in." copy="From Himalayan horizons to palm-lined backwaters, find a landscape that feels like yours." />
            <Link to="/destinations" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta sm:mb-1">All destinations <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {destinations.map((destination, index) => <DestinationCard key={destination.name} destination={destination} featured={index === 0} />)}
          </div>
        </div>
      </section>

      <ExperiencesSection />

      <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
            <SectionHeading eyebrow="Curated journeys" title="Go somewhere that moves you." copy="A few journeys to begin with. Every enquiry starts with a conversation about the experience you want." />
            <Link to="/trips" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta sm:mb-1">Explore all trips <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredTrips.map((trip) => <TripCard key={trip.title} trip={trip} />)}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="The journey, together" title="A little more connection. A lot more story." copy="A thoughtful trip begins with an idea and grows through a conversation." />
          <JourneySteps />
        </div>
      </section>

      <WhyTravelSection />
      <StoriesSection />
      <FaqSection />
      <ConversationBand />
    </main>
  );
}

export function OurStoryPage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-ocean text-brand-white sm:min-h-[36rem]">
        <img src={rajasthanImage} alt="A sunlit courtyard in Rajasthan, rich with colour and architectural detail" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/5" />
        <TravelRouteOverlay />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:px-10">
          <p className="mb-4 text-xs font-semibold uppercase text-gold">Our story · Our philosophy</p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">We build through travel.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-white/85">Experiences, connections, and stories worth remembering.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16 lg:px-10">
        <SectionHeading eyebrow="A different way to see the world" title="It’s not only where you go." copy="The best journeys are built around experiences, connection, and the stories that stay long after the journey ends." />
        <div className="space-y-5 border-l border-gold pl-6 text-base leading-7 text-charcoal/75 sm:pl-8">
          <p>We are for curious travellers who want to discover a place with intention, travel alongside people who share their curiosity, and look a little closer.</p>
          <p>Every journey is an invitation to connect more deeply and bring home a story of your own.</p>
          <Link to="/destinations" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta">See where you could go <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>

      <WhyTravelSection />
      <JourneyStoryBand />
      <ConversationBand eyebrow="Make room for the unexpected" title="Your next story is out there." copy="Tell us what you’re drawn to and begin with a conversation." />
    </main>
  );
}

function JourneyStoryBand() {
  return (
    <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-10">
        <div className="relative min-h-[23rem] overflow-hidden rounded-lg bg-ocean sm:min-h-[31rem]">
          <img src={bhutanImage} alt="A Bhutanese dzong above a green Himalayan valley" loading="lazy" decoding="async" className="travel-image absolute inset-0 size-full object-cover" />
          <p className="absolute bottom-4 left-4 rounded-sm bg-ivory px-3 py-2 text-xs font-semibold uppercase text-ocean sm:bottom-6 sm:left-6">A little further, a little deeper</p>
        </div>
        <div>
          <SectionHeading eyebrow="Travel responsibly" title="Leave memories, not footprints." copy="Travel responsibly. Explore respectfully. Leave memories, not footprints." />
          <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to learn about your travel experiences." className="mt-7">Meet the journey</WhatsAppCta>
        </div>
      </div>
    </section>
  );
}

export function DestinationsPage() {
  const filters = ["All", "India", "International"] as const;
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const visibleDestinations = destinations.filter((destination) => activeFilter === "All" || destination.region === activeFilter);

  return (
    <main>
      <section className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-ocean text-brand-white sm:min-h-[32rem]">
        <img src={bhutanImage} alt="Mountain valley and a traditional Bhutanese dzong" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/10" />
        <TravelRouteOverlay />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:px-10">
          <p className="mb-4 text-xs font-semibold uppercase text-gold">Destinations · India and beyond</p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] sm:text-6xl lg:text-7xl">Places worth getting lost in.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-brand-white/85">Find a landscape that stays with you — from Himalayan horizons and storied courtyards to calm waters and green valleys.</p>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 border-b border-ocean/15 pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-terracotta">Choose your landscape</p>
              <h2 className="font-display text-4xl font-semibold text-ocean sm:text-5xl">Find the place that calls.</h2>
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
                  className={activeFilter === filter ? "min-h-11 rounded-full bg-ocean px-4 text-brand-white hover:bg-ocean/90" : "min-h-11 rounded-full border-ocean/20 bg-brand-white px-4 text-ocean hover:bg-gold/15"}
                >
                  {filter === "All" ? "All places" : filter}
                </Button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">Showing {visibleDestinations.length} destinations</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleDestinations.map((destination) => <DestinationCard key={destination.name} destination={destination} />)}
          </div>
        </div>
      </section>
      <ConversationBand eyebrow="Somewhere else on your mind?" title="Tell us where you’re dreaming of." copy="Ask about a destination that is not listed here." />
    </main>
  );
}

export function TripsPage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-ocean text-brand-white sm:min-h-[36rem]">
        <img src={heroImage} alt="Travellers standing together above a wide Himalayan valley" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover object-[55%_center]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/10" />
        <TravelRouteOverlay />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:px-10">
          <p className="mb-4 text-xs font-semibold uppercase text-gold">Curated journeys · Group departures</p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">A trip is the beginning of a story.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-brand-white/85">Choose the feeling you’re after — mountain air, slower days by the water, or a new culture to discover.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppCta message={bookingMessage}>{bookingLabel}</WhatsAppCta>
            <Button asChild size="lg" variant="outline" className="min-h-11 rounded-full border-brand-white/50 bg-charcoal/20 text-brand-white hover:bg-brand-white/10 hover:text-brand-white">
              <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to ask about group departures.")} target="_blank" rel="noreferrer">Ask about group travel <MessageCircle aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <SectionHeading eyebrow="A few ways to begin" title="Journeys made for the feeling." copy="Explore a few places to start. Every trip enquiry begins with a conversation about the experience you want." />
            <Link to="/destinations" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-terracotta sm:mb-1">Explore destinations <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{featuredTrips.map((trip) => <TripCard key={trip.title} trip={trip} />)}</div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="How it comes together" title="From first thought to first day." copy="Start with an idea, explore the options, and shape the details through a conversation." />
          <JourneySteps />
        </div>
      </section>
      <FaqSection />
      <ConversationBand eyebrow="Plan something of your own" title="The best journey starts with your idea." copy="Tell us what you’re imagining — a weekend away, a group adventure, or a longer escape." />
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase text-terracotta">Contact · Booking assistance</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.03] text-ocean sm:text-6xl lg:text-7xl">Your next story starts with a conversation.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-charcoal/75">Tell us what you’re hoping to experience. Whether you have a place in mind or are still finding your way, the travel team is here to help you explore the next step.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppCta message="Hi JUSTTRAVEL360, I'd like to talk with a travel expert about my next journey.">Talk to a travel expert</WhatsAppCta>
            <Button asChild variant="outline" size="lg" className="min-h-11 rounded-full border-ocean/25 bg-brand-white text-ocean hover:bg-ivory hover:text-ocean">
              <a href={contactNumberHref}><Phone aria-hidden="true" /> Call {contactNumberDisplay}</a>
            </Button>
          </div>
        </div>
        <div className="relative min-h-[22rem] overflow-hidden rounded-lg bg-ocean sm:min-h-[30rem]">
          <img src={keralaImage} alt="A houseboat on Kerala’s quiet backwaters" fetchPriority="high" decoding="async" className="travel-image absolute inset-0 size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 text-brand-white sm:p-8">
            <p className="text-xs font-semibold uppercase text-gold">Get in touch</p>
            <p className="mt-2 font-display text-3xl font-semibold">Let’s plan what’s next.</p>
            <a href={contactNumberHref} className="mt-2 inline-flex min-h-11 items-center text-sm text-brand-white/85 transition-colors hover:text-gold">Call {contactNumberDisplay}</a>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Here for the details" title="What can we help you plan?" copy="Choose the conversation you need. We’ll start there." />
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            <article className="border-t border-ocean/20 pt-5">
              <MessageCircle aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-ocean">A new trip</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Ask about destinations, curated trips, or the {bookingPriceDisplay} enquiry option.</p>
              <a href={whatsappHref(bookingMessage)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean hover:text-terracotta">Start on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </article>
            <article className="border-t border-ocean/20 pt-5">
              <Users aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-ocean">A group journey</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Get in touch about group departures, weekend getaways, and shared adventures.</p>
              <a href={whatsappHref("Hi JUSTTRAVEL360, I'd like to hear about group travel and upcoming departures.")} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean hover:text-terracotta">Ask about group travel <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </article>
            <article className="border-t border-ocean/20 pt-5">
              <Phone aria-hidden="true" className="size-6 text-terracotta" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-ocean">Booking assistance</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">Need help with a booking or have a question before you go?</p>
              <a href={whatsappHref("Hi JUSTTRAVEL360, I need assistance with an existing booking.")} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean hover:text-terracotta">Message the team <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </article>
          </div>
        </div>
      </section>
      <FaqSection />
    </main>
  );
}
