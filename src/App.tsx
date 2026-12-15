import { Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Rooms from '@/pages/Rooms'
import Restaurant from '@/pages/Restaurant'
import Spa from '@/pages/Spa'
import Events from '@/pages/Events'
import Discover from '@/pages/Discover'
import Contact from '@/pages/Contact'
import PrivacyPolicy from '@/pages/PrivacyPolicy'

/**
 * Le back-office est chargé à la demande.
 *
 * Tableau de bord, formulaires et panneaux ne servent qu'aux quelques
 * personnes qui s'y connectent : les inclure dans le bundle principal ferait
 * payer leur poids à tous les visiteurs du site.
 */
const AdminLogin = lazy(() => import('@/pages/AdminLogin'))
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const pageSeo = {
  fr: {
    '/': ['Hôtel Royal Palace Antsirabe | Séjour, restaurant & spa', 'Séjournez au Royal Palace, hôtel 3 étoiles à Antsirabe : chambres, restaurant, piscine, spa et salles de réception au cœur de Madagascar.'],
    '/chambres-suites': ['Chambres & Suites à Antsirabe | Hôtel Royal Palace', 'Découvrez les chambres et suites du Royal Palace à Antsirabe : confort, élégance et équipements pour un séjour reposant sur la RN7.'],
    '/restaurant': ['Restaurant à Antsirabe | Hôtel Royal Palace', 'Savourez une cuisine aux inspirations malgaches et internationales au restaurant de l’Hôtel Royal Palace, au cœur d’Antsirabe.'],
    '/piscine-bien-etre': ['Piscine & Bien-être à Antsirabe | Hôtel Royal Palace', 'Profitez de la piscine, du jardin et des soins bien-être de l’Hôtel Royal Palace pour une pause détente à Antsirabe.'],
    '/reunions-evenements': ['Réunions & Événements à Antsirabe | Hôtel Royal Palace', 'Organisez séminaires, mariages et réceptions dans les espaces événementiels de l’Hôtel Royal Palace à Antsirabe.'],
    '/decouvrir-antsirabe': ['Découvrir Antsirabe | Hôtel Royal Palace', 'Préparez votre séjour à Antsirabe et découvrez les activités, paysages et lieux à visiter autour de l’Hôtel Royal Palace.'],
    '/contact': ['Contact & Accès | Hôtel Royal Palace Antsirabe', 'Contactez l’Hôtel Royal Palace pour préparer votre séjour, réserver une chambre ou obtenir l’itinéraire vers Antsirabe.'],
    '/politique-confidentialite': ['Politique de confidentialité | Royal Palace Antsirabe', 'Consultez la politique de confidentialité du Royal Palace Antsirabe et les informations relatives au traitement de vos données personnelles.'],
  },
  en: {
    '/': ['Royal Palace Hotel Antsirabe | Stay, Dining & Spa', 'Stay at Royal Palace, a 3-star hotel in Antsirabe, Madagascar, with rooms, dining, a pool, spa and event spaces.'],
    '/chambres-suites': ['Rooms & Suites in Antsirabe | Royal Palace Hotel', 'Explore comfortable, elegant rooms and suites at Royal Palace Hotel in Antsirabe, Madagascar, with amenities for a relaxing stay.'],
    '/restaurant': ['Restaurant in Antsirabe | Royal Palace Hotel', 'Enjoy Malagasy flavors and international cuisine at the restaurant of Royal Palace Hotel in the heart of Antsirabe.'],
    '/piscine-bien-etre': ['Pool & Wellness in Antsirabe | Royal Palace Hotel', 'Relax by the pool, in the garden or with wellness treatments at Royal Palace Hotel in Antsirabe, Madagascar.'],
    '/reunions-evenements': ['Meetings & Events in Antsirabe | Royal Palace Hotel', 'Host meetings, weddings and receptions in the event spaces at Royal Palace Hotel in Antsirabe, Madagascar.'],
    '/decouvrir-antsirabe': ['Discover Antsirabe | Royal Palace Hotel', 'Plan your stay in Antsirabe and explore activities, scenery and places to visit near Royal Palace Hotel.'],
    '/contact': ['Contact & Directions | Royal Palace Hotel Antsirabe', 'Contact Royal Palace Hotel to plan your stay, book a room or get directions to Antsirabe, Madagascar.'],
    '/politique-confidentialite': ['Privacy Policy | Royal Palace Antsirabe', 'Read the Royal Palace Antsirabe privacy policy and learn how personal information is handled.'],
  },
} as const

function PageSeo() {
  const { pathname } = useLocation()
  const { i18n } = useTranslation()
  useEffect(() => {
    const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'
    const [title, description] = pageSeo[language][pathname as keyof typeof pageSeo.fr] || pageSeo[language]['/']
    document.title = title
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }
    setMeta('meta[name="description"]', 'name', 'description')
    document.head.querySelector('meta[name="description"]')?.setAttribute('content', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title')
    document.head.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description')
    document.head.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title')
    document.head.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description')
    document.head.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [pathname, i18n.resolvedLanguage])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const adminArea = pathname.startsWith('/admin')

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <PageSeo />
      {!adminArea && <Header />}
      {adminArea ? (
        <Suspense fallback={
          <main className="grid min-h-screen place-items-center text-gray-600">
            Chargement de l’administration…
          </main>
        }>
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
      ) : (
        <main className="flex-1">
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chambres-suites" element={<Rooms />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/piscine-bien-etre" element={<Spa />} />
          <Route path="/reunions-evenements" element={<Events />} />
          <Route path="/decouvrir-antsirabe" element={<Discover />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/politique-confidentialite" element={<PrivacyPolicy />} />
          </Routes>
        </main>
      )}
      {!adminArea && <Footer />}
    </div>
  )
}
