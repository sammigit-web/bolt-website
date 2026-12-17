// EmailJS configuratie
//
// Om automatische e-mails te ontvangen op dos.autotransport@gmail.com:
//   1. Maak een gratis account aan op https://www.emailjs.com
//   2. Voeg een e-mailservice toe (bijv. Gmail) -> Service ID
//   3. Maak een e-mailtemplate aan -> Template ID
//      Gebruik in de template de variabelen:
//        {{from_name}} {{from_email}} {{phone}} {{service}} {{message}} {{to_email}}
//   4. Kopieer je Public Key vanuit Account > API Keys
//   5. Vervang hieronder de YOUR_... waarden
//
// Zolang de sleutels niet zijn ingevuld, opent het formulier automatisch
// het e-mailprogramma van de bezoeker met alle gegevens voorgevuld.

export const emailjsConfig = {
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey: 'YOUR_PUBLIC_KEY',
}

export function isEmailjsConfigured() {
  return Object.values(emailjsConfig).every(
    (value) => typeof value === 'string' && value.length > 0 && !value.startsWith('YOUR_'),
  )
}
