import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Phone, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Section, { SectionHeading } from '../components/Section.jsx'
import { site } from '../data/site.js'

const faqs = [
  {
    q: 'Zijn jullie dag en nacht bereikbaar?',
    a: "Ja. Wij zijn 24 uur per dag, 7 dagen per week bereikbaar voor pechhulp en voertuigtransport. Ook in het weekend en 's avonds kunt u ons bellen.",
  },
  {
    q: "Rekenen jullie toeslag in het weekend of 's avonds?",
    a: "Nee. Bij DOS Autotransport & Pechhulpservice betaalt u geen extra toeslag voor ritten in het weekend of in de avond. Onze tarieven zijn helder en transparant.",
  },
  {
    q: 'Hoeveel passagiers mogen mee?',
    a: 'Bij pechhulp mogen maximaal 2 passagiers met ons meerijden. Zo kunnen wij u en uw gezelschap veilig naar de gewenste bestemming brengen.',
  },
  {
    q: 'Vervoeren jullie ook auto\'s zonder geldige APK?',
    a: "Ja. Voertuigen zonder geldige APK of met technische gebreken vervoeren wij zonder problemen. Wij laden het voertuig vakkundig en brengen het naar de keuring, garage of een door u gekozen bestemming.",
  },
  {
    q: 'Kunnen jullie beschadigde auto\'s vervoeren?',
    a: 'Zeker. Wij transporteren beschadigde auto\'s veilig naar de garage, hersteller of sloop. Ook na een aanrijding kunnen wij snel ter plaatse zijn.',
  },
  {
    q: 'In welke landen zijn jullie actief?',
    a: 'Wij verzorgen voertuigtransport in Nederland, Duitsland, België, Frankrijk en Spanje. Voor andere bestemmingen kunt u altijd contact met ons opnemen.',
  },
  {
    q: 'Hoe vraag ik een prijsopgave aan?',
    a: 'Bel ons of stuur een bericht via het contactformulier. Geef uw locatie, bestemming en het type voertuig door, dan ontvangt u snel een heldere prijsopgave.',
  },
  {
    q: 'Zijn jullie verzekerd?',
    a: 'Ja. Al onze transporten zijn volledig verzekerd. Uw voertuig is tijdens het transport bij ons in veilige handen.',
  },
]

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-brand-400/30">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-base font-semibold text-white sm:text-lg">{item.q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-brand-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={2.4}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <>
      <PageHero
        eyebrow="Veelgestelde vragen"
        title="Antwoorden op uw vragen"
        subtitle="Heeft u een vraag over onze pechhulp of voertuigtransport? Hieronder vindt u de meest gestelde vragen. Staat uw vraag er niet tussen? Neem gerust contact op."
      />

      <Section>
        <SectionHeading
          eyebrow="FAQ"
          title="Alles wat u wilt weten"
          subtitle="Van bereikbaarheid tot tarieven en werkgebied — wij zetten het voor u op een rij."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((item, index) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/10">
        <div className="overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-400/15 via-white/[0.03] to-transparent p-8 text-center sm:p-12">
          <span className="eyebrow">Nog vragen?</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            Wij helpen u graag persoonlijk verder
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Bel ons dag en nacht of stuur een bericht. Wij denken graag met u mee en geven u een
            heldere prijsopgave.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
      </Section>
    </>
  )
}
