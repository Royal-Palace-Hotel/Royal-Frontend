import type { GalleryImage } from '@/types'

/**
 * GALLERY IMAGES
 * --------------
 * Central registry of all photos used across the site.
 * EASY TO REPLACE: simply swap the file under /public/images/<category>/
 * keeping the same filename, or update the `src` path here.
 * Recommended format: JPG, landscape 3:2, min. 1600px wide.
 */
export const galleryImages: GalleryImage[] = [
  { id: 'hero-1', src: '/images/Photo-Gallerie-1-1200.jpg', alt: 'Façade du Royal Palace Antsirabe', category: 'hero' },

  { id: 'room-1', src: '/images/galphotochambre_suites/Photo-chambre.jpeg', alt: 'Chambre supérieure avec lit confortable', category: 'rooms' },
  { id: 'room-2', src: '/images/galphotochambre_suites/Photo-Bloc-1.jpeg', alt: 'Chambre deluxe élégante', category: 'rooms' },
  { id: 'room-3', src: '/images/galphotochambre_suites/cocktails-real.jpeg', alt: 'Suite royale avec décoration raffinée', category: 'rooms' },
  { id: 'room-4', src: '/images/Photo-Gallerie-5-1200.jpg', alt: 'Chambre classique lumineuse', category: 'rooms' },
  { id: 'room-1', src: '/images/galphotochambre_suites/rG_RP extension mai-1036.JPG.jpeg', alt: 'Chambre supérieure avec lit confortable', category: 'rooms' },
  { id: 'room-2', src: '/images/galphotochambre_suites/rG_RP extension mai-1038.JPG.jpeg', alt: 'Chambre deluxe élégante', category: 'rooms' },
  { id: 'room-3', src: '/images/galphotochambre_suites/rG_RP extension mai-1049.JPG.jpeg', alt: 'Suite royale avec décoration raffinée', category: 'rooms' },
  { id: 'room-4', src: '/images/galphotochambre_suites/rG_RP extension mai-1016.JPG.jpeg', alt: 'Chambre classique lumineuse', category: 'rooms' },
  { id: 'room-1', src: '/images/galphotochambre_suites/TIB_2881 HD.jpg.jpeg', alt: 'Chambre supérieure avec lit confortable', category: 'rooms' },
  { id: 'room-2', src: '/images/galphotochambre_suites/TIB_2891 HD.jpg.jpeg', alt: 'Chambre deluxe élégante', category: 'rooms' },
  { id: 'room-3', src: '/images/galphotochambre_suites/TIB_2894 HD.jpg.jpeg', alt: 'Suite royale avec décoration raffinée', category: 'rooms' },
  { id: 'room-4', src: '/images/galphotochambre_suites/TIB_2896 HD.jpg.jpeg', alt: 'Chambre classique lumineuse', category: 'rooms' },
  
  

  { id: 'restaurant-1', src: '/images/restaurant/terrace-real.jpg', alt: 'Terrasse du restaurant Royal Palace', category: 'restaurant' },
  { id: 'restaurant-2', src: '/images/restaurant/dish-real.jpg', alt: 'Plat raffiné du restaurant Royal Palace', category: 'restaurant' },
  { id: 'restaurant-3', src: '/images/restaurant/cocktails-real.jpg', alt: 'Cocktails et boissons fraîches', category: 'restaurant' },
  { id: 'restaurant-4', src: '/images/Photo-nourriture-1.jpg', alt: 'Création culinaire du restaurant', category: 'restaurant' },
  { id: 'restaurant-5', src: '/images/Photo-restaurant-1.webp', alt: 'Ambiance du restaurant Royal Palace', category: 'restaurant' },

  { id: 'spa-1', src: '/images/Photo-Gallerie-3-1200.jpg', alt: 'Cabine de soin du spa', category: 'spa' },
  { id: 'spa-2', src: '/images/spa/spa-2.jpg', alt: 'Ambiance zen du spa', category: 'spa' },
  { id: 'spa-3', src: '/images/spa/spa-3.jpg', alt: 'Salle de massage apaisante', category: 'spa' },

  { id: 'events-1', src: '/images/Photo-Evenements-1200.jpg', alt: 'Salle de réunion et événements', category: 'events' },
  { id: 'events-2', src: '/images/Photo-Gallerie-1-1200.jpg', alt: 'Salle de conférence professionnelle', category: 'events' },
  { id: 'events-3', src: '/images/Photo-Gallerie-2-1200.jpg', alt: 'Espace de réception pour événements', category: 'events' },

  { id: 'discover-1', src: '/images/discover/antsirabe-1.jpg', alt: "Rue d'Antsirabe avec architecture coloniale", category: 'discover' },
  { id: 'discover-2', src: '/images/discover/antsirabe-2.jpg', alt: 'Paysage des hauts-plateaux malgaches', category: 'discover' },
  { id: 'discover-3', src: '/images/discover/antsirabe-3.jpg', alt: "Vue d'Antsirabe", category: 'discover' },
  { id: 'discover-4', src: '/images/discover/garden-1.jpg', alt: 'Jardin tropical luxuriant', category: 'discover' },

  { id: 'gallery-1', src: '/images/Photo-Gallerie-4-1200.jpg', alt: "Hall d'accueil élégant du Royal Palace", category: 'gallery' },
  { id: 'gallery-2', src: '/images/Photo-Gallerie-1-1200.jpg', alt: 'Ambiance élégante du Royal Palace', category: 'gallery' },
  { id: 'gallery-3', src: '/images/Photo-Gallerie-2-1200.jpg', alt: 'Espace détente du Royal Palace', category: 'gallery' },
  { id: 'gallery-4', src: '/images/Photo-Gallerie-3-1200.jpg', alt: 'Cadre raffiné du Royal Palace', category: 'gallery' },
  { id: 'gallery-5', src: '/images/Photo-Gallerie-5-1200.jpg', alt: 'Vue intérieure du Royal Palace', category: 'gallery' },
  { id: 'gallery-6', src: '/images/gallery/lobby-1.jpg', alt: "Hall d'accueil du Royal Palace", category: 'gallery' },
  { id: 'gallery-7', src: '/images/Photo-chambre.jpg', alt: 'Chambre confortable du Royal Palace', category: 'gallery' },
  { id: 'gallery-8', src: '/images/Photo-Bloc-1.jpg', alt: 'Espace intérieur du Royal Palace', category: 'gallery' },
]

export const getImagesByCategory = (category: GalleryImage['category']) =>
  galleryImages.filter((img) => img.category === category)

export default galleryImages
