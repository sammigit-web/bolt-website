import { Link } from 'react-router-dom'
import {
  KeyRound,
  CarFront,
  Wrench,
  LifeBuoy,
  Globe2,
  Check,
  Phone,
  ArrowRight,
} from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Section, { SectionHeading } from '../components/Section.jsx'
import { serviceImages, site } from '../data/site.js'

const services = [
  {
    id: 'oldtimers',
    icon: KeyRound,
    title: 'Oldtimers & klassiekers',
    image: serviceImages.classic,
    intro:
      'Zorgvuldig transport van uw oldtimer of klassieke wagen. Met oog voor detail en de waarde van uw voertuig.',
    points: [
      'Behandeling als een stuk erfgoed',
      'Volledig verzekerd transport',
      'Ophalen en afleveren op locatie',
      'Geschikt voor niet-rijvaardige voertuigen',
    ],
  },
  {
    id: 'beschadigd',
    icon: CarFront,
    title: "Beschadigde auto's",
    image: serviceImages.damaged,
    intro:
      'Schadegeval of aanrijding? Wij transporteren uw beschadigde auto veilig naar de garage of een door u gekozen bestemming.',
    points: [
      'Ook bij ernstige schade',
      'Direct na een ongeval beschikbaar',
      'Afvoer naar hersteller of sloop',
      'Snelle en discrete afhandeling',
    ],
  },
  {
    id: 'zonder-apk',
    icon: Wrench,
    title: "Auto's zonder APK",
    image: serviceImages.noMot,
    intro:
      'Voertuigen zonder geldige APK of met technische gebreken vervoeren wij zonder problemen naar de keuring of garage.',
    points: [
      'Geen geldige APK vereist',
      'Niet-rijdende voertuigen welkom',
      'Naar keuringsstation of werkplaats',
      'Vakkundig geladen en vastgezet',
    ],
  },
  {
    id: 'pechhulp',
    icon: LifeBuoy,
    title: 'Pechhulpservice',
    image: serviceImages.assist,
    intro:
      'Autopech onderweg? Wij bieden snelle en betrouwbare pechhulp en brengen u en uw voertuig veilig verder.',
    points: [
      'Snelle hulp bij pech',
      'Maximaal 2 passagiers mee',
      'Geen toeslag in weekend of avond',
      'Professionele en rustige aanpak',
    ],
  },
  {
    id: 'regio',
    icon: Globe2,
    title: 'Transport in Nederland, België & Duitsland',
    image: serviceImages.region,
    intro:
      'Wij verzorgen voertuigtransport vanuit Haarlem en omstreken door heel Nederland, en over de grens naar België en Duitsland.',
    points: [
      'Vanuit Haarlem heel Nederland door',
      'België en Duitsland op vaste routes',
      'Grensoverschrijdend transport',
      'Vaste, transparante tarieven',
    ],
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Onze diensten"
        title="Voertuigtransport en pechhulp met vakkennis"
        subtitle="Van oldtimer tot beschadigde auto, en van pechgeval onderweg tot een rit over de grens: DOS Autotransport & Pechhulpservice verzorgt het veilig en betrouwbaar."
      />

      <Section>
        <SectionHeading
          eyebrow="Waarvoor wij klaarstaan"
          title="Een compleet dienstenpakket voor elk voertuig"
          subtitle="Kies de dienst die bij uw situatie past. Staat uw geval er niet tussen? Neem gerust contact op — wij denken graag met u mee."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {services.map(({ id, icon: Icon, title, image, intro, points }) => (
            <article
              key={id}
              id={id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-brand-400/40 hover:bg-white/[0.05]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--dos-black)] via-[var(--dos-black)]/30 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-400 text-[var(--dos-black)] shadow-lg">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{intro}</p>

                <ul className="mt-5 space-y-2.5">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" strokeWidth={3} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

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
