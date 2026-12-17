import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Phone,
  Truck,
  KeyRound,
  CarFront,
  Wrench,
  LifeBuoy,
  Globe2,
  Check,
  Star,
  Users,
} from 'lucide-react'
import Section, { SectionHeading } from '../components/Section.jsx'
import { heroImage, aboutImage, serviceImages, site } from '../data/site.js'

const highlights = [
  { icon: Clock, label: '24/7 bereikbaar', text: 'Dag en nacht, ook in het weekend.' },
  { icon: Users, label: 'Max. 2 personen mee', text: 'U rijdt gezellig mee in onze wagen.' },
  { icon: ShieldCheck, label: 'Volledig verzekerd', text: 'Uw voertuig is altijd gedekt.' },
  { icon: Globe2, label: 'Heel Europa', text: 'NL, DE, BE, FR en ES.' },
]

const services = [
  { icon: KeyRound, title: 'Oldtimers & klassiekers', image: serviceImages.classic },
  { icon: CarFront, title: "Beschadigde auto's", image: serviceImages.damaged },
  { icon: Truck, title: 'Bestelbussen & bedrijfswagens', image: serviceImages.van },
  { icon: Wrench, title: "Auto's zonder APK", image: serviceImages.noMot },
  { icon: LifeBuoy, title: 'Pechhulpservice', image: serviceImages.assist },
  { icon: Globe2, title: 'Transport binnen Europa', image: serviceImages.europe },
]

const steps = [
  { n: '01', title: 'Bel of mail ons', text: 'Vertel ons kort wat er aan de hand is en waar het voertuig staat.' },
  { n: '02', title: 'Heldere prijsopgave', text: 'U ontvangt direct een transparante prijs, zonder verrassingen achteraf.' },
  { n: '03', title: 'Wij komen naar u toe', text: 'Onze chauffeur rijdt naar de locatie en laadt uw voertuig vakkundig.' },
  { n: '04', title: 'Veilig op bestemming', text: 'Uw voertuig wordt veilig afgeleverd waar u het wilt hebben.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Voertuigtransport"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--dos-black)]/70 via-[var(--dos-black)]/85 to-[var(--dos-black)]" />
        </div>
        <div className="absolute inset-0 grid-lines opacity-30" aria-hidden="true" />

        <div className="container-x relative">
          <span className="eyebrow">Autotransport &amp; Pechhulpservice</span>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Uw voertuig veilig vervoerd, <span className="text-brand-400">dag en nacht</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Van oldtimer tot beschadigde auto, van bestelbus tot pechgeval onderweg. DOS
            Autotransport &amp; Pechhulpservice staat voor u klaar met vakkennis en heldere tarieven.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-400 px-7 py-4 text-base font-bold text-[var(--dos-black)] transition hover:bg-brand-300"
            >
              <Phone className="h-5 w-5" strokeWidth={2.6} />
              {site.phone}
            </a>
            <Link
              to="/diensten"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 px-7 py-4 text-base font-semibold text-white transition hover:border-brand-400/60 hover:bg-white/5"
            >
              Bekijk onze diensten
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, label, text }) => (
              <div
                key={label}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-400/15 text-brand-400">
                  <Icon className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="font-bold text-white">{label}</p>
                  <p className="mt-1 text-sm text-slate-400">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <Section className="border-t border-white/10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img src={aboutImage} alt="Onze service" className="h-full w-full object-cover" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Over ons"
              title="Vakkundig transport met persoonlijke aandacht"
              subtitle="Wij zijn een familiebedrijf uit Haarlem met jarenlange ervaring in voertuigtransport en pechhulp. Elk voertuig behandelen wij met dezelfde zorg — of het nu een oldtimer is of een auto met pech."
            />
            <ul className="mt-8 space-y-3">
              {[
                'Dag en nacht bereikbaar, ook in het weekend',
                'Geen toeslag voor avond- of weekendritten',
                'Maximaal 2 personen mogen meerijden',
                'Ook auto\'s zonder APK of met gebreken',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-300">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Services grid */}
      <Section className="border-t border-white/10">
        <SectionHeading
          eyebrow="Onze diensten"
          title="Voor elk voertuig de juiste oplossing"
          subtitle="Een compleet dienstenpakket voor particulieren en bedrijven."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, image }) => (
            <Link
              key={title}
              to="/diensten"
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-brand-400/40 hover:bg-white/[0.05]"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--dos-black)] to-transparent" />
              </div>
              <div className="flex items-center gap-3 p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-400/15 text-brand-400">
                  <Icon className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <h3 className="font-bold text-white">{title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Steps */}
      <Section className="border-t border-white/10">
        <SectionHeading
          eyebrow="Hoe het werkt"
          title="In vier stappen geregeld"
          subtitle="Snel, duidelijk en zonder gedoe."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ n, title, text }) => (
            <div key={n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <span className="text-3xl font-extrabold text-brand-400">{n}</span>
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonial */}
      <Section className="border-t border-white/10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
          <div className="flex justify-center gap-1 text-brand-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <p className="mt-6 text-xl font-medium leading-relaxed text-slate-200">
            "Snelle service en een eerlijke prijs. Mijn auto met pech stond binnen een uur op de
            afgesproken plek. Echte aanraders!"
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-400">— Tevreden klant uit Haarlem</p>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-white/10">
        <div className="overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-400/15 via-white/[0.03] to-transparent p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="eyebrow">Direct hulp nodig?</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                Bel ons voor een vrijblijvende prijsopgave
              </h2>
              <p className="mt-4 max-w-xl text-slate-400">
                Wij zijn dag en nacht bereikbaar voor pechhulp en transport. Geen verrassingen
                achteraf: heldere tarieven, ook in het weekend en 's avonds.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-400 px-6 py-4 text-base font-bold text-[var(--dos-black)] transition hover:bg-brand-300"
              >
                <Phone className="h-5 w-5" strokeWidth={2.4} />
                {site.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-base font-semibold text-white transition hover:border-brand-400/60 hover:bg-white/5"
              >
                Naar contact
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
