import { Link } from 'react-router-dom'
import BrandCard from '../components/BrandCard'
import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import { business } from '../data/business'
import { categoryList, featuredBrandSlugs, getBrand } from '../data/catalog'
import { asset } from '../lib/paths'
import { buildWhatsAppUrl, generalMessage } from '../lib/whatsapp'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function HomePage() {
  useDocumentMeta(
    'Diesel Generators and Commercial Trucks',
    `Browse diesel generator and commercial truck brands at ${business.name}, Badamibagh, Lahore. Contact us for availability.`,
  )

  const featured = featuredBrandSlugs.map(([c, b]) => getBrand(c, b)).filter(Boolean)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <img
          src={asset('images/hero.svg')}
          alt="Diesel generator and commercial trucks, representative illustration"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
          width="1600"
          height="900"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
        <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber">Badamibagh, Lahore</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Diesel Generators &amp; Commercial Trucks
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">
            Explore our brand catalogue, then reach out on WhatsApp or by phone. Contact us for availability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/generators" variant="primary">Explore Generators</ButtonLink>
            <ButtonLink to="/trucks" variant="secondary">Explore Trucks</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-offwhite px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {categoryList.map((c, i) => (
            <Reveal key={c.slug}>
              <Link
                to={`/${c.slug}`}
                className="group block overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-charcoal/10 transition-shadow hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber"
              >
                <div className="aspect-[16/9] overflow-hidden bg-charcoal/5">
                  <img src={asset(c.image)} alt={`${c.name} category, representative image`} width="800" height="450" loading={i ? 'lazy' : 'eager'} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-extrabold text-charcoal">{c.title}</h2>
                  <p className="mt-2 text-charcoal/80">{c.description}</p>
                  <p className="mt-4 font-bold text-navy group-hover:text-amber-deep">{c.brands.length} brands →</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="text-3xl font-black text-charcoal sm:text-4xl">Featured brands</h2>
            <p className="mt-3 max-w-2xl text-charcoal/80">A selection from our generator and truck ranges. See all brands in each category.</p>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((brand) => (
              <li key={`${brand.category.slug}-${brand.slug}`}>
                <BrandCard brand={brand} category={brand.category} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy px-4 py-16 text-white sm:px-6">
        <Reveal className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-black sm:text-4xl">Contact us</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{business.address}</p>
          <p className="mt-2 text-xl font-bold">{business.phoneDisplay}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={business.telUrl} variant="secondary">Call now</ButtonLink>
            <ButtonLink href={buildWhatsAppUrl(generalMessage)} newTab variant="primary">WhatsApp us</ButtonLink>
            <ButtonLink to="/contact" variant="secondary">More contact details</ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  )
}
