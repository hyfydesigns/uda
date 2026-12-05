import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Heart, Images } from "lucide-react";
import EventCard from "@/components/site/EventCard";
import MemberCard from "@/components/site/MemberCard";
import SectionHeading from "@/components/site/SectionHeading";
import ContactSection from "@/components/site/ContactSection";
import { getAlbums, getMembers, getServices, getSettings, getUpcomingEvents } from "@/lib/data";
import { paragraphs } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [site, home, about, contact] = await Promise.all([
    getSettings("site"),
    getSettings("home"),
    getSettings("about"),
    getSettings("contact"),
  ]);
  const [events, services, executives, albums] = await Promise.all([
    getUpcomingEvents(3, site.timezone),
    getServices(),
    getMembers("executive"),
    getAlbums(6),
  ]);
  const aboutParas = paragraphs(about.paragraphs);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        {home.heroImage && (
          <Image src={home.heroImage} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/90 via-brand-900/60 to-brand-900/20" />
        <div className="container-site flex min-h-[78vh] flex-col justify-center py-24">
          <p className="eyebrow text-gold-300">Non-profit socio-cultural organization</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight font-bold sm:text-6xl">{home.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-xl text-brand-100">{home.heroSubtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            {home.heroPrimaryLabel && (
              <Link href={home.heroPrimaryHref || "/about"} className="btn-gold px-8">
                {home.heroPrimaryLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {home.heroSecondaryLabel && (
              <Link href={home.heroSecondaryHref || "/donate"} className="btn-outline px-8 text-white">
                <Heart className="h-4 w-4" /> {home.heroSecondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-sand py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Events" title={home.eventsTitle} />
            <Link href="/events" className="text-sm font-semibold text-brand-700 hover:underline">
              View all events →
            </Link>
          </div>
          {events.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((e) => (
                <EventCard key={e.id} event={e} timeZone={site.timezone} />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-brand-200 bg-white p-10 text-center">
              <CalendarDays className="h-10 w-10 text-brand-300" />
              <p className="mt-3 font-semibold text-brand-900">No upcoming events right now</p>
              <p className="mt-1 text-slate-600">Check back soon, or browse our past events.</p>
              <Link href="/events" className="btn-primary mt-5">
                See past events
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title={about.title} />
            <div className="prose-site mt-6 text-lg text-slate-700">
              {aboutParas.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link href="/about" className="btn-primary mt-8">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {about.image && (
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rotate-2 rounded-3xl bg-gold-100" />
              <Image
                src={about.image}
                alt="Members of the Uruan Development Association"
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl object-cover shadow-xl"
              />
            </div>
          )}
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section id="services" className="bg-brand-900 py-20 text-white">
          <div className="container-site">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-gold-300">What we do</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{home.servicesTitle}</h2>
              {home.servicesIntro && <p className="mt-4 text-lg text-brand-100">{home.servicesIntro}</p>}
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {services.map((s) => (
                <article key={s.id} className="overflow-hidden rounded-2xl bg-white text-ink shadow-lg">
                  {s.image && (
                    <div className="relative aspect-[4/3]">
                      <Image src={s.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-brand-900">{s.title}</h3>
                    <p className="mt-3 text-slate-600">{s.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Executives */}
      {executives.length > 0 && (
        <section className="py-20">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Leadership" title={about.executivesTitle} />
              <Link href="/about#leadership" className="text-sm font-semibold text-brand-700 hover:underline">
                Meet the Board of Trustees →
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {executives.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery preview */}
      {albums.length > 0 && (
        <section className="bg-sand py-20">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Memories" title={home.galleryTitle} />
              <Link href="/gallery" className="text-sm font-semibold text-brand-700 hover:underline">
                View full gallery →
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((a) => (
                <Link key={a.id} href={`/gallery/${a.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100">
                  {a.cover ? (
                    <Image src={a.cover} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <Images className="absolute inset-0 m-auto h-12 w-12 text-brand-300" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 text-white">
                    <p className="font-display text-lg font-bold">{a.title}</p>
                    <p className="text-sm text-brand-100">{a.photoCount} photos</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Donate CTA */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-800 to-brand-950 py-20 text-white">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{home.donateTitle}</h2>
            <p className="mt-4 text-lg text-brand-100">{home.donateText}</p>
          </div>
          <Link href="/donate" className="btn-gold px-8 py-4 text-base">
            <Heart className="h-5 w-5" /> Donate Today
          </Link>
        </div>
      </section>

      <ContactSection site={site} contact={contact} />
    </>
  );
}
