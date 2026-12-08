import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BedDouble, Calendar, Castle, Check, ChefHat, Clock, Heart, MapPin, PlayCircle, Store, Trees, Utensils, Archive } from "lucide-react";
import BookingButton from "@/components/BookingButton";
import AddToCalendarButton from "@/components/AddToCalendarButton";
import TicketsSection from "@/components/TicketsSection";
import SpeakersSection from "@/components/SpeakersSection";
import {
  CONTACT_URL,
  FUNDRAISING_HEADING,
  FUNDRAISING_INTRO,
  PROMISE_TEXT,
  YOUTUBE_URL,
} from "@/lib/brand";
import {
  ACCOMMODATION,
  AREA_STYLES,
  BOOKING_URL,
  CONFERENCE_NAME,
  COOKERY_HOSTS,
  CONFERENCE_THEME,
  DATES_LABEL,
  DAYS,
  DINNER,
  DINNER_BOOKING_URL,
  COOKING_CLASS_BOOKING_URL,
  HAS_PROGRAMME,
  PROGRAMME,
  TICKETS_HAVE_LAUNCHED,
  VENUE,
  VENUE_IMAGE,
  WARWICK_IMAGES,
  speakers2027,
} from "@/lib/conference";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-phc-cyan" : "text-phc-navy"
      }`}
    >
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-phc-navy-dark via-phc-navy to-phc-navy px-4 py-16 text-white sm:py-24">
        <div className="relative mx-auto grid max-w-6xl gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
          <img
            src="/images/conference-2027-badge.svg"
            alt=""
            aria-hidden="true"
            width={600}
            height={600}
            className="mx-auto w-40 drop-shadow-xl sm:w-52 md:order-last md:w-72 lg:w-80"
          />
          <div>
            <Eyebrow light>{CONFERENCE_NAME}</Eyebrow>
            <h1 className="font-heading text-6xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-8xl">
              <span className="sr-only">{CONFERENCE_THEME}</span>
              {/* Wordmark: the R of "reverse" is mirrored in cyan */}
              <span aria-hidden="true">
                <span className="block">Prevent</span>
                <span className="block">
                  <span className="inline-block -scale-x-100 text-phc-cyan">R</span>everse
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">{PROMISE_TEXT}</p>

            <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-phc-cyan">When</p>
                <p className="mt-1 font-heading text-lg font-semibold">{DATES_LABEL}</p>
                <ul className="mt-1 space-y-0.5 text-sm text-white/90">
                  {DAYS.map((day) => (
                    <li key={day.id}>
                      {day.label.split(" ")[0]}: {day.start} to {day.end}
                    </li>
                  ))}
                </ul>
                <AddToCalendarButton className="mt-3 text-white" />
              </div>
              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-phc-cyan">Where</p>
                <p className="mt-1 font-heading text-lg font-semibold">
                  {VENUE.name}, {VENUE.town}
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Conference dinner on the Saturday evening
                </p>
                <a
                  href={VENUE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded text-sm font-semibold underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-phc-cyan"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Map<span className="sr-only"> of {VENUE.name} (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookingButton />
              <a
                href="#family"
                className="inline-flex items-center justify-center rounded-full border-2 border-white px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-white hover:text-phc-navy sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-phc-cyan"
              >
                Plan a family weekend
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising event statement */}
      <section className="bg-phc-cyan/15 px-4 py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl gap-4 sm:gap-5">
          <Heart className="mt-1 h-7 w-7 shrink-0 text-phc-navy" aria-hidden="true" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-phc-navy sm:text-3xl">
              {FUNDRAISING_HEADING}
            </h2>
            <p className="mt-3 max-w-4xl text-lg leading-relaxed text-dark-grey">
              {FUNDRAISING_INTRO}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-start">
          <div>
            <Eyebrow>A family conference weekend</Eyebrow>
            <h2 className="font-heading text-3xl font-bold text-phc-navy sm:text-4xl">
              The UK&apos;s conference on prevention
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-dark-grey">
              Doctors, scientists, campaigners and the public, together for two days on how to
              prevent the diseases of modern life, in the historic town of Warwick at the end of
              the Easter holidays. Bring the family and make a weekend of it.
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-phc-navy/15 bg-white p-5 shadow-sm">
              <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                <Calendar className="h-4 w-4" aria-hidden="true" /> When
              </dt>
              <dd className="mt-1 font-heading font-semibold text-phc-navy">10 and 11 April 2027</dd>
            </div>
            <div className="rounded-xl border border-phc-navy/15 bg-white p-5 shadow-sm">
              <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Where
              </dt>
              <dd className="mt-1 font-heading font-semibold text-phc-navy">
                {VENUE.name}, {VENUE.town}
              </dd>
            </div>
            <div className="rounded-xl border border-phc-navy/15 bg-white p-5 shadow-sm">
              <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                <Utensils className="h-4 w-4" aria-hidden="true" /> Dinner
              </dt>
              <dd className="mt-1 font-heading font-semibold text-phc-navy">
                Saturday evening, {DINNER.time}
              </dd>
            </div>
            <div className="rounded-xl border border-phc-navy/15 bg-white p-5 shadow-sm">
              <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                <Clock className="h-4 w-4" aria-hidden="true" /> Tickets
              </dt>
              <dd className="mt-1 font-heading font-semibold text-phc-navy">
                <a
                  href={(TICKETS_HAVE_LAUNCHED && BOOKING_URL) || "#tickets"}
                  className="underline underline-offset-2 hover:no-underline"
                >
                  {TICKETS_HAVE_LAUNCHED && BOOKING_URL ? "Book now" : "Ticket information"}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:mt-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <figure className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
            <img
              src={VENUE_IMAGE.src}
              alt={VENUE_IMAGE.alt}
              width={VENUE_IMAGE.width}
              height={VENUE_IMAGE.height}
              className="aspect-[4/3] w-full object-cover sm:aspect-[2/1] lg:aspect-auto lg:min-h-0 lg:flex-1"
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-sm text-dark-grey">
              {VENUE.name}, {VENUE.town}
              {VENUE_IMAGE.credit && (
                <span className="text-warm-grey"> · Photo: {VENUE_IMAGE.credit}</span>
              )}
            </figcaption>
          </figure>

          <div id="venue" className="flex scroll-mt-4 flex-col rounded-2xl border border-phc-navy/15 bg-white p-5 shadow-sm sm:p-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Venue address
            </p>
            <address className="mt-2 not-italic leading-relaxed text-dark-grey">
              {VENUE.addressLines.map((line, i) => (
                <span key={line} className={i === 0 ? "block font-heading font-semibold text-phc-navy" : "block"}>
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-phc-navy/10 bg-off-white lg:aspect-auto lg:min-h-48 lg:flex-1">
              <iframe
                src={VENUE.mapEmbedUrl}
                title={`Map showing ${VENUE.name}, ${VENUE.postcode}`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={VENUE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 self-start rounded text-sm font-semibold text-phc-navy underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-phc-cyan"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <TicketsSection />

      {/* Programme: hidden until the programme is confirmed */}
      {HAS_PROGRAMME && (
      <section id="programme" className="scroll-mt-4 bg-off-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Programme</Eyebrow>
          <h2 className="font-heading text-3xl font-bold text-phc-navy sm:text-4xl">
            Sessions by prevention area
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-dark-grey">
            Each session focuses on one of our four prevention areas, with opening and closing
            keynotes and a session on our seven asks. Speakers and session times will be added
            here as they are confirmed.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DAYS.map((day) => (
              <div key={day.id} className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-off-white pb-3">
                  <h3 className="font-heading text-xl font-bold text-phc-navy">{day.label}</h3>
                  <p className="text-sm font-semibold text-dark-grey">
                    {day.start} to {day.end}
                  </p>
                </div>
                <ul className="mt-3 space-y-2">
                  {PROGRAMME[day.id].map((session) => (
                    <li
                      key={session.title}
                      className={`border-l-4 ${AREA_STYLES[session.area].bar} py-2 pl-4`}
                    >
                      <p className="font-heading font-semibold text-phc-navy">{session.title}</p>
                      {session.description && (
                        <p className="text-sm text-dark-grey">{session.description}</p>
                      )}
                    </li>
                  ))}
                  {day.id === "saturday" && (
                    <li className="border-l-4 border-l-warm-amber bg-warm-amber/10 py-2 pl-4">
                      <p className="font-heading font-semibold text-phc-navy">
                        {DINNER.time} Conference dinner
                      </p>
                      <p className="text-sm text-dark-grey">
                        <a href="#dinner" className="underline underline-offset-2 hover:no-underline">
                          About the dinner
                        </a>
                      </p>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Speakers: hidden until speakers are confirmed */}
      {speakers2027.length > 0 && (
        <div id="speakers" className="scroll-mt-4 bg-white">
          <SpeakersSection
            speakers={speakers2027}
            heading="Speakers"
            intro="Confirmed speakers for PHC Conference 2027, with more to be announced."
          />
          {/* Book here too, so people don't have to scroll back up to the hero */}
          <div className="flex justify-center px-4 pb-16 sm:pb-20">
            <BookingButton />
          </div>
        </div>
      )}

      {/* Family weekend */}
      <section id="family" className="scroll-mt-4 bg-off-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div>
              <Eyebrow>Bring the family</Eyebrow>
              <h2 className="font-heading text-3xl font-bold text-phc-navy sm:text-4xl">
                A family weekend in Warwick
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-dark-grey">
                Bring the family. Spend the weekend in Warwick. Attend the conference while they
                explore. Come together in the evenings.
              </p>
              <p className="mt-4 leading-relaxed text-dark-grey">
                Health is not something that happens only in the consulting room. It is built
                through the way we eat, move, connect and live together, so we want partners and
                children to feel genuinely welcome.
              </p>
              <p className="mt-4 leading-relaxed text-dark-grey">
                The conference falls on the last weekend of the Easter holidays, with Warwick
                Castle, the river and the old town a short walk away. Arrive on the Friday,
                settle in, and head home on Sunday afternoon in time for school and work on
                Monday.
              </p>
            </div>
            <ul className="grid gap-4">
              {[
                {
                  icon: Castle,
                  title: "Warwick Castle on the doorstep",
                  text: "One of England’s best-loved castles, minutes from the conference, for a day out while the sessions run.",
                },
                {
                  icon: Trees,
                  title: "The river, the town and the outdoors",
                  text: "Riverside walks, parks and a historic market town to explore together.",
                },
                {
                  icon: Heart,
                  title: "Time together in the evenings",
                  text: "Delegates, partners and children, all welcome when the day’s sessions end.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-phc-navy/15 bg-white p-5 shadow-sm"
                  >
                    <Icon className="mt-1 h-6 w-6 shrink-0 text-phc-navy" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading font-bold text-phc-navy">{item.title}</h3>
                      <p className="mt-1 text-sm text-dark-grey">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Where to stay: delegates book the hotel directly, never through our tickets */}
          {ACCOMMODATION.bookingUrl && (
            <div
              id="where-to-stay"
              className="mt-10 scroll-mt-4 grid gap-8 rounded-2xl border border-phc-navy/15 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center"
            >
              <div>
                <BedDouble className="mb-4 h-7 w-7 text-phc-navy" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                  Where to stay
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-phc-navy">
                  {ACCOMMODATION.name}
                </h3>
                <p className="mt-3 leading-relaxed text-dark-grey">
                  A discounted rate for PHC delegates, available only through our booking link. You
                  book and pay the hotel directly.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {ACCOMMODATION.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-dark-grey">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-phc-navy" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-off-white p-5">
                <a
                  href={ACCOMMODATION.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-phc-navy px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-phc-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-phc-cyan focus-visible:ring-offset-2 sm:text-base"
                >
                  Book your room
                  <span className="sr-only"> at {ACCOMMODATION.name} (opens in a new tab)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-4 text-sm text-dark-grey">
                  Choose the <strong>{ACCOMMODATION.rateName}</strong> rate. It is non-refundable
                  and paid when you book. If you might need to cancel, the hotel&rsquo;s flexible
                  rate is also available.
                </p>
              </div>
            </div>
          )}

          {/* Cookery masterclasses: the Caldesis host these and are not conference speakers */}
          {COOKERY_HOSTS.length > 0 && (
            <div id="cookery-masterclasses" className="mt-10 grid scroll-mt-4 gap-8 rounded-2xl border border-phc-navy/15 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
              <div>
                <ChefHat className="mb-4 h-7 w-7 text-phc-navy" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                  Family weekend
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-phc-navy">
                  Cookery masterclasses with Giancarlo and Katie Caldesi
                </h3>
                <p className="mt-3 leading-relaxed text-dark-grey">
                  Italian cooking and practical lower-carbohydrate ideas for enjoyable, nourishing
                  everyday meals, from the founders of La Cucina Caldesi cookery school.
                </p>
                <div className="mt-6">
                  <BookingButton
                    bookLabel="Book the cooking class"
                    href={COOKING_CLASS_BOOKING_URL || undefined}
                  />
                </div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2" aria-label="Masterclass hosts">
                {COOKERY_HOSTS.map((host) => (
                  <li key={host.name} className="overflow-hidden rounded-xl bg-off-white">
                    <img
                      src={host.photo}
                      alt={host.name}
                      className="aspect-[4/3] w-full object-cover object-[50%_25%]"
                      loading="lazy"
                    />
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                        Masterclass host
                      </p>
                      <h4 className="mt-1 font-heading font-bold text-phc-navy">{host.name}</h4>
                      <p className="text-sm font-semibold text-phc-navy">{host.title}</p>
                      <p className="mt-2 text-xs text-dark-grey">{host.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Photo strip: hidden until licensed Warwick photos are added */}
          {WARWICK_IMAGES.length > 0 && (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Warwick">
              {WARWICK_IMAGES.map((img) => (
                <li key={img.src} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <figure>
                    <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    <figcaption className="px-3 py-2 text-xs text-warm-grey">
                      Photo:{" "}
                      {img.creditUrl ? (
                        <a href={img.creditUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline">
                          {img.credit}
                        </a>
                      ) : (
                        img.credit
                      )}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}

          {COOKERY_HOSTS.length > 0 && (
            <p className="mt-8 text-sm text-dark-grey">
              Planning a family weekend? See the{" "}
              <a href="#cookery-masterclasses" className="font-semibold text-phc-navy underline underline-offset-2 hover:no-underline">
                Caldesi cookery masterclasses
              </a>{" "}
              for details and booking.
            </p>
          )}
        </div>
      </section>

      {/* Dinner */}
      <section id="dinner" className="scroll-mt-4 bg-phc-navy-dark px-4 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow light>Saturday evening</Eyebrow>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">The conference dinner</h2>
            <p className="mt-4 text-lg text-white/90">
              A real food dinner with speakers, members and supporters.
            </p>
            <div className="mt-8">
              <BookingButton bookLabel="Book the dinner" href={DINNER_BOOKING_URL || undefined} />
            </div>
          </div>
          <dl className="space-y-4 rounded-2xl bg-white/10 p-6">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-phc-cyan" aria-hidden="true" />
              <div>
                <dt className="sr-only">Date</dt>
                <dd className="font-semibold">{DINNER.label}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-phc-cyan" aria-hidden="true" />
              <div>
                <dt className="sr-only">Time</dt>
                <dd className="font-semibold">From {DINNER.time}</dd>
              </div>
            </div>
            {DINNER.venue && (
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-phc-cyan" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Venue</dt>
                  <dd className="font-semibold">{DINNER.venue}</dd>
                </div>
              </div>
            )}
            {DINNER.price && (
              <div className="flex items-start gap-3">
                <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-phc-cyan" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Price</dt>
                  <dd className="font-semibold">{DINNER.price} per person, booked separately</dd>
                </div>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* Get involved */}
      <section id="get-involved" className="scroll-mt-4 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Get involved</Eyebrow>
          <h2 className="font-heading text-3xl font-bold text-phc-navy sm:text-4xl">
            Be part of the weekend
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Store,
                eyebrow: "Exhibit",
                title: "Exhibit or sponsor",
                text: "Stands for organisations that share our values.",
                cta: "Enquire",
                href: CONTACT_URL,
                external: true,
              },
              {
                icon: PlayCircle,
                eyebrow: "Past conferences",
                title: "Watch past talks",
                text: "Talks from previous PHC conferences on our YouTube channel.",
                cta: "Watch",
                href: YOUTUBE_URL,
                external: true,
              },
              {
                icon: Archive,
                eyebrow: "2026",
                title: "Watch or revisit 2026",
                text: "Speakers, schedule and exhibitors from PHC Conference 2026, Nourish to Flourish.",
                cta: "Revisit 2026",
                href: "/2026/",
                external: false,
              },
            ].map((card) => {
              const Icon = card.icon;
              const linkClass =
                "mt-4 inline-flex items-center gap-1 font-heading font-bold text-phc-navy underline-offset-4 hover:underline after:absolute after:inset-0 after:content-['']";
              return (
                <li
                  key={card.title}
                  className="relative flex flex-col rounded-2xl border border-phc-navy/15 bg-white p-6 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-phc-cyan hover:shadow-md"
                >
                  <Icon className="mb-4 h-7 w-7 text-phc-navy" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-warm-grey">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-phc-navy">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-dark-grey">{card.text}</p>
                  {card.external ? (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {card.cta}
                      <span className="sr-only">: {card.title} (opens in a new tab)</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={card.href} className={linkClass}>
                      {card.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
