import ButtonLink from '../components/ButtonLink'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function NotFoundPage() {
  useDocumentMeta('Page not found', 'This page could not be found. Browse our generators and trucks.')
  return (
    <section className="flex min-h-[60vh] items-center bg-offwhite px-4 py-20">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-deep">Error 404</p>
        <h1 className="mt-3 text-4xl font-black text-charcoal sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-charcoal/80">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="primary">Go to home</ButtonLink>
          <ButtonLink to="/generators" variant="light">Generators</ButtonLink>
          <ButtonLink to="/trucks" variant="light">Trucks</ButtonLink>
        </div>
      </div>
    </section>
  )
}
