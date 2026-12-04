import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import BrandCard from '../components/BrandCard'
import BrandSearch from '../components/BrandSearch'
import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import { getCategory } from '../data/catalog'
import { buildWhatsAppUrl, categoryMessage } from '../lib/whatsapp'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import NotFoundPage from './NotFoundPage'

export default function CategoryPage() {
  const { category: categorySlug } = useParams()
  const category = getCategory(categorySlug)
  const [query, setQuery] = useState('')

  useDocumentMeta(
    category?.title ?? 'Catalog',
    category ? `${category.title}: browse supported ${category.noun} brands. ${category.description}` : '',
  )

  const brands = useMemo(() => {
    if (!category) return []
    const q = query.trim().toLowerCase()
    if (!q) return category.brands
    return category.brands.filter((b) => b.name.toLowerCase().includes(q))
  }, [category, query])

  if (!category) return <NotFoundPage />

  return (
    <>
      <section className="bg-navy px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: category.name }]} />
          <h1 className="mt-6 text-4xl font-black sm:text-5xl">{category.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{category.intro}</p>
          <div className="mt-8">
            <ButtonLink href={buildWhatsAppUrl(categoryMessage(category))} newTab variant="primary">
              Ask about {category.noun} on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-offwhite px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <BrandSearch value={query} onChange={setQuery} count={brands.length} total={category.brands.length} noun={category.noun} />

          {brands.length > 0 ? (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {brands.map((brand) => (
                <Reveal key={brand.slug} as="li">
                  <BrandCard brand={brand} category={category} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="mt-10 rounded-xl border border-dashed border-charcoal/30 bg-white p-8 text-center">
              <h2 className="text-xl font-bold text-charcoal">No brands match “{query.trim()}”</h2>
              <p className="mt-2 text-charcoal/80">Try another name, or contact us for availability of other brands.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setQuery('')} className="inline-flex items-center justify-center rounded-md border-2 border-navy px-5 py-3 font-bold text-navy hover:bg-navy hover:text-white focus-visible:outline-3 focus-visible:outline-amber">Show all brands</button>
                <ButtonLink href={buildWhatsAppUrl(categoryMessage(category))} newTab variant="primary">Ask on WhatsApp</ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
