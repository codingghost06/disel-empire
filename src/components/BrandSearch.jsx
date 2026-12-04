import { useId } from 'react'

// Simple search box. Shows the result count and a clear empty state.
export default function BrandSearch({ value, onChange, count, total, noun }) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-bold text-charcoal">Search {noun} brands</label>
      <div className="flex gap-2">
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Type a brand name, e.g. ${noun === 'trucks' ? 'Foton' : 'Cummins'}`}
          className="w-full max-w-md rounded-md border border-charcoal/30 bg-white px-4 py-3 text-charcoal focus-visible:outline-3 focus-visible:outline-amber"
        />
        {value && (
          <button type="button" onClick={() => onChange('')} className="rounded-md border border-navy px-4 py-3 font-semibold text-navy hover:bg-navy hover:text-white focus-visible:outline-3 focus-visible:outline-amber">
            Clear
          </button>
        )}
      </div>
      <p aria-live="polite" className="text-sm text-charcoal/70">Showing {count} of {total} brands</p>
    </div>
  )
}
