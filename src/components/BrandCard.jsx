import { Link } from 'react-router-dom'
import { asset } from '../lib/paths'

export default function BrandCard({ brand, category }) {
  return (
    <Link
      to={`/${category.slug}/${brand.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-charcoal/10 transition-shadow hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber"
    >
      <div className="aspect-[4/3] overflow-hidden bg-charcoal/5">
        <img
          src={asset(brand.image ?? category.image)}
          alt={`${brand.name} ${category.noun === 'trucks' ? 'truck' : 'generator'} illustration`}
          loading="lazy"
          width="800"
          height="600"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-between p-5">
        <h3 className="text-xl font-extrabold text-charcoal">{brand.name}</h3>
        <span className="font-semibold text-navy group-hover:text-amber-deep" aria-hidden="true">View →</span>
      </div>
    </Link>
  )
}
