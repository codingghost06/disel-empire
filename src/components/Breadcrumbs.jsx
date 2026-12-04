import { Link } from 'react-router-dom'

// items: [{ label, to }]. The last item is the current page (no link).
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-charcoal/80">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-semibold text-charcoal">{item.label}</span>
              ) : (
                <Link className="underline-offset-4 hover:underline text-navy font-semibold" to={item.to}>{item.label}</Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
