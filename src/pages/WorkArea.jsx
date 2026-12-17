import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowRight, Check, Globe2 } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Section, { SectionHeading } from '../components/Section.jsx'
import { site } from '../data/site.js'

const regions = [
  {
    country: 'Nederland',
    flag: '🇳🇱',
    description:
      'Ons thuisland en de basis van waaruit wij werken: Haarlem en omstreken. Van daaruit rijden wij door heel Nederland.',
    cities: ['Haarlem', 'Amsterdam', 'Rotterdam', 'Den Haag', 'Utrecht', 'Alkmaar'],
  },
  {
    country: 'België',
    flag: '🇧🇪',
    description:
      'Onze zuiderburen bereiken wij snel en betrouwbaar, voor zowel particulieren als bedrijven.',
    cities: ['Antwerpen', 'Brussel', 'Gent', 'Brugge', 'Luik', 'Leuven'],
  },
  {
    country: 'Duitsland',
    flag: '🇩🇪',
    description:
      'Duitsland is de verste bestemming in ons vaste werkgebied. Wij rijden naar de grensregio\'s en grote steden.',
    cities: ['Keulen', 'Düsseldorf', 'Aken', 'Essen', 'Duisburg', 'Mönchengladbach'],
  },
]

export default function WorkArea() {
  return (
    <>
      <PageHero
        eyebrow="Werkgebied"
        title="Vanuit Haarlem heel Nederland, België en Duitsland"
        subtitle="Wij verzorgen voertuigtransport en pechhulp in heel Nederland, met Haarlem als thuisbasis, en daarnaast in België en Duitsland. Waar u ook bent, wij komen naar u toe."
      />

      <Section>
        <SectionHeading
          eyebrow="Onze regio's"
          title="Drie landen, één betrouwbare service"
          subtitle="Van een ritje binnen de regio Haarlem tot een rit over de grens — wij regelen het."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regions.map(({ country, flag, description, cities }) => (
            <article
              key={country}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-400/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden="true">
                  {flag}
                </span>
                <h3 className="text-xl font-bold text-white">{country}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cities.map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    <MapPin className="h-3 w-3 text-brand-400" strokeWidth={2.6} />
                    {city}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-1">
          <article className="flex flex-col justify-center rounded-2xl border border-brand-400/30 bg-gradient-to-br from-brand-400/15 via-white/[0.03] to-transparent p-6 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-400 text-[var(--dos-black)]">
              <Globe2 className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <h3 className="mt-4 text-xl font-bold text-white">Buiten ons standaard werkgebied?</h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Ons vaste werkgebied is Nederland, België en Duitsland. Heeft u een andere
              bestemming? Neem contact op — dan bekijken we samen wat er mogelijk is.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-400 transition hover:text-brand-300"
            >
              Vraag het ons
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </Section>

      <Section className="border-t border-white/10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Altijd dichtbij"
              title="Haarlem als thuisbasis, de regio als werkterrein"
              subtitle="Onze chauffeurs zijn flexibel inzetbaar en rijden dag en nacht. Zo bent u verzekerd van snelle hulp, waar u zich ook bevindt."
            />
            <ul className="mt-8 space-y-3">
              {[
                'Snelle respons in Haarlem en omstreken',
                'Door heel Nederland, dag en nacht',
                'Transport naar België en Duitsland',
                'Vaste tarieven, ook over de grens',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-300">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-lg font-bold text-white">Direct een rit aanvragen?</h3>
            <p className="mt-2 text-sm text-slate-400">
              Bel ons of stuur een bericht. Wij reageren snel en geven u een heldere prijsopgave.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-400 px-6 py-3.5 text-base font-bold text-[var(--dos-black)] transition hover:bg-brand-300"
              >
                <Phone className="h-5 w-5" strokeWidth={2.4} />
                {site.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 px-6 py-3.5 text-base font-semibold text-white transition hover:border-brand-400/60 hover:bg-white/5"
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
