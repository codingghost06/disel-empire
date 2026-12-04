import { useEffect } from 'react'
import { business } from '../data/business'

// Sets the page title and meta description for each page.
export function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | ${business.name}`
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', description)
  }, [title, description])
}
