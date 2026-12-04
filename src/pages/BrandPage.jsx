import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import ButtonLink from '../components/ButtonLink'
import { business } from '../data/business'
import { getBrand } from '../data/catalog'
import { asset } from '../lib/paths'
import { brandMessage, buildWhatsAppUrl } from '../lib/whatsapp'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import NotFoundPage from './NotFoundPage'

export default function BrandPage() {
  const { category: categorySlug, brand: brandSlug } = useParams()
  const brand = getBrand(categorySlug, brandSlug)

  useDocumentMeta(
    brand ? `${brand.name} ${brand.category.noun}` : 'Brand',
    brand ? `${brand.name} ${brand.category.noun} at ${business.name}, Badamibagh, Lahore. ${brand.intro}` : '',
  )

  if (!brand) return <NotFoundPage />
  const { category } = brand
  const isTruck = category.slug === 'trucks'

  return (
    <>
      <section className="bg-offwhite px-4 pt-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: category.name, to: `/${category.slug}` },
              { label: brand.name },
            ]}
          />
        </div>
      </section>

      <section className="bg-offwhite px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl bg-charcoal/5 shadow-lg ring-1 ring-charcoal/10">
            <img
              src={asset(brand.image ?? category.image)}
              alt={`${brand.name} ${isTruck ? 'truck' : 'diesel generator'} illustration`}
              width="800"
              height="600"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-sm text-charcoal/70">
              Illustration for {brand.name}. It is not a photo of a specific model.
            </figcaption>
          </figure>

          <div className="space-y-6">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-deep">{category.title}</p>
            <h1 className="text-4xl font-black text-charcoal sm:text-5xl">{brand.name}</h1>
            <p className="text-lg text-charcoal/85">{brand.intro}</p>
            {brand.askAbout && (
              <div>
                <h2 className="text-lg font-bold text-charcoal">Ask us about</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-charcoal/85">
                  {brand.askAbout.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}
            <p className="font-semibold text-charcoal">Contact us for availability.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={buildWhatsAppUrl(brandMessage({ ...brand, category }))} newTab variant="primary">
                Ask on WhatsApp
              </ButtonLink>
              <ButtonLink href={business.telUrl} variant="light">Call us</ButtonLink>
            </div>
            <Link to={`/${category.slug}`} className="inline-block rounded-sm font-semibold text-navy underline underline-offset-4 hover:text-amber-deep focus-visible:outline-3 focus-visible:outline-amber">
              ← Back to {category.name}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
