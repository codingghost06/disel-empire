import { Link } from 'react-router-dom'
import Logo from './Logo'
import { business } from '../data/business'

export default function Footer() {
  return (
    <footer className="bg-navy text-white pb-24 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="text-white/80 max-w-xs">Diesel generators and commercial trucks catalogue. Contact us for availability.</p>
        </div>
        <nav aria-label="Footer" className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-amber">Quick links</h2>
          <ul className="space-y-2">
            <li><Link className="hover:text-amber underline-offset-4 hover:underline" to="/generators">Generators</Link></li>
            <li><Link className="hover:text-amber underline-offset-4 hover:underline" to="/trucks">Trucks</Link></li>
            <li><Link className="hover:text-amber underline-offset-4 hover:underline" to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-amber">Contact</h2>
          <p>{business.address}</p>
          <p>
            <a className="hover:text-amber underline-offset-4 hover:underline" href={business.telUrl}>{business.phoneDisplay}</a>
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-sm text-white/70">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  )
}
