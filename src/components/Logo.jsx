import { Link } from 'react-router-dom'

// Text wordmark for the business name.
export default function Logo({ onDark = true }) {
  const main = onDark ? 'text-white' : 'text-charcoal'
  const sub = onDark ? 'text-amber' : 'text-navy'
  return (
    <Link to="/" className="inline-flex flex-col leading-none rounded-sm" aria-label="Disel Empire Trading and Co, home">
      <span className={`font-black tracking-wider text-lg sm:text-xl uppercase ${main}`}>Disel Empire</span>
      <span className={`text-[0.65rem] font-semibold tracking-[0.3em] uppercase mt-1 ${sub}`}>Trading &amp; Co</span>
    </Link>
  )
}
