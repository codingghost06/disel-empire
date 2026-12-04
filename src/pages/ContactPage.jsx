import ButtonLink from '../components/ButtonLink'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import { business } from '../data/business'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function ContactPage() {
  useDocumentMeta('Contact', `Contact ${business.name} at ${business.address}. Call ${business.phoneDisplay} or message us on WhatsApp.`)
  return (
    <>
      <section className="bg-navy px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <h1 className="mt-6 text-4xl font-black sm:text-5xl">Contact {business.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">Call or message us on WhatsApp to ask about availability and details.</p>
        </div>
      </section>

      <section className="bg-offwhite px-4 py-14 sm:px-6">
        <Reveal className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="space-y-6 rounded-xl bg-white p-8 shadow-md ring-1 ring-charcoal/10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-amber-deep">Shop address</h2>
              <p className="mt-2 text-lg text-charcoal">{business.address}</p>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-amber-deep">Phone</h2>
              <p className="mt-2 text-lg text-charcoal">{business.phoneDisplay}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={business.telUrl} variant="dark">Call now</ButtonLink>
              <ButtonLink href={buildWhatsAppUrl(generalMessage)} newTab variant="primary">WhatsApp us</ButtonLink>
            </div>
            <ButtonLink href={business.mapsUrl} newTab variant="light">Open in Google Maps</ButtonLink>
          </div>

          <div className="overflow-hidden rounded-xl bg-charcoal/5 p-8 shadow-md ring-1 ring-charcoal/10">
            <h2 className="text-xl font-bold text-charcoal">Find us in Badamibagh</h2>
            <p className="mt-3 text-charcoal/85">
              We are at {business.address}. Use the Google Maps button to search for the shop and get directions.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
