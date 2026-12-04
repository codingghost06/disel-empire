import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import WhatsAppFab from './components/WhatsAppFab'
import BrandPage from './pages/BrandPage'
import CategoryPage from './pages/CategoryPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

// BASE_URL is '/' locally and '/disel-empire/' on GitHub Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-amber focus:px-4 focus:py-2 focus:font-bold focus:text-charcoal">
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-offwhite font-sans text-charcoal">
        <Header />
        <main id="main" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/:category" element={<CategoryPage />} />
            <Route path="/:category/:brand" element={<BrandPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </BrowserRouter>
  )
}
