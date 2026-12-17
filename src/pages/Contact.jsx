import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Loader2,
} from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Section, { SectionHeading } from '../components/Section.jsx'
import { site } from '../data/site.js'
import { emailjsConfig, isEmailjsConfigured } from '../config/emailjs.js'

const contactDetails = [
  {
    icon: Phone,
    label: 'Telefoon',
    value: site.phone,
    href: site.phoneHref,
    note: 'Dag en nacht bereikbaar',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: site.email,
    href: `mailto:${site.email}`,
    note: 'Reactie binnen 24 uur',
  },
  {
    icon: MapPin,
    label: 'Locatie',
    value: site.city,
    href: null,
    note: 'Landelijk en internationaal actief',
  },
  {
    icon: Clock,
    label: 'Beschikbaarheid',
    value: '24/7',
    href: null,
    note: 'Geen toeslag in weekend of avond',
  },
]

const serviceOptions = [
  'Pechhulp',
  'Auto Transport',
  'Oldtimer transport',
  'Beschadigde auto',
  'Bestelbus / bedrijfswagen',
  'Auto zonder APK',
  'Transport binnen Europa',
  'Anders',
]

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  service: 'Pechhulp',
  message: '',
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm] = useState(emptyForm)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      if (isEmailjsConfigured()) {
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.templateId,
          {
            from_name: form.name,
            from_email: form.email,
            phone: form.phone,
            service: form.service,
            message: form.message,
            to_email: site.email,
          },
          { publicKey: emailjsConfig.publicKey },
        )
        setStatus('success')
      } else {
        // Fallback: open het e-mailprogramma met alle gegevens voorgevuld.
        const subject = encodeURIComponent(`Contactaanvraag: ${form.service}`)
        const body = encodeURIComponent(
          `Naam: ${form.name}\n` +
            `E-mail: ${form.email}\n` +
            `Telefoon: ${form.phone}\n` +
            `Waar gaat het om: ${form.service}\n\n` +
            `Bericht:\n${form.message}`,
        )
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
        setStatus('success')
      }
    } catch (error) {
      console.error('Verzenden mislukt:', error)
      setStatus('error')
    }
  }

  const resetForm = () => {
    setForm(emptyForm)
    setStatus('idle')
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Neem direct contact met ons op"
        subtitle="Pech onderweg of een voertuig dat getransporteerd moet worden? Bel ons of stuur een bericht — wij reageren snel en geven u een heldere prijsopgave."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Bereikbaarheid"
              title="Wij staan voor u klaar"
              subtitle="Dag en nacht, in het weekend en op feestdagen. Zonder extra toeslagen."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {contactDetails.map(({ icon: Icon, label, value, href, note }) => {
                const content = (
                  <>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-400/15 text-brand-400">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                    <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {label}
                    </span>
                    <span className="mt-1 block break-all text-sm font-bold text-white sm:text-base">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">{note}</span>
                  </>
                )

                return href ? (
                  <a
                    key={label}
                    href={href}
                    className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand-400/40 hover:bg-white/[0.05]"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={label}
                    className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-brand-400/30 bg-gradient-to-br from-brand-400/15 via-white/[0.03] to-transparent p-6">
              <div className="flex items-start gap-3">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" strokeWidth={2.4} />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white">Spoed? Bel direct</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Voor pechhulp onderweg kunt u ons het beste telefonisch bereiken. Wij zijn
                    dag en nacht beschikbaar.
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-400 px-5 py-3 text-sm font-bold text-[var(--dos-black)] transition hover:bg-brand-300"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2.6} />
                    {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-400/15 text-brand-400">
                  <CheckCircle2 className="h-8 w-8" strokeWidth={2.2} />
                </span>
                <h3 className="mt-6 text-2xl font-bold text-white">Bedankt voor uw bericht</h3>
                <p className="mt-3 max-w-sm text-sm text-slate-400">
                  Wij hebben uw aanvraag ontvangen en nemen zo snel mogelijk contact met u op.
                  Voor spoedgevallen kunt u ons altijd telefonisch bereiken.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-400/60 hover:bg-white/5"
                >
                  Nieuw bericht versturen
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-white">Stuur ons een bericht</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Vul het formulier in en wij nemen zo snel mogelijk contact met u op.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Naam
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Uw naam"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Telefoon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+31 6 ..."
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="uw@email.nl"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Waar gaat het om?
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                    style={{ colorScheme: 'dark' }}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option} className="bg-ink-800 text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Bericht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Beschrijf uw situatie, locatie en gewenste bestemming..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400/60 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.6} />
                    <span>
                      Er ging iets mis bij het verzenden. Probeer het opnieuw of bel ons direct op{' '}
                      <a href={site.phoneHref} className="font-semibold underline">
                        {site.phone}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-brand-400 px-6 py-4 text-base font-bold text-[var(--dos-black)] transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.4} />
                      Versturen...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" strokeWidth={2.4} />
                      Verstuur bericht
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
