import creation01 from '../assets/creation-gallery/creation-01.webp'
import creation02 from '../assets/creation-gallery/creation-02.webp'
import creation03 from '../assets/creation-gallery/creation-03.webp'
import creation04 from '../assets/creation-gallery/creation-04.webp'
import creation05 from '../assets/creation-gallery/creation-05.webp'
import creation06 from '../assets/creation-gallery/creation-06.webp'
import creation07 from '../assets/creation-gallery/creation-07.webp'
import creation08 from '../assets/creation-gallery/creation-08.webp'
import creation09 from '../assets/creation-gallery/creation-09.webp'
import creation10 from '../assets/creation-gallery/creation-10.webp'

export interface CreationGalleryImage {
  id: string
  src: string
  alt: string
}

/** Images réservées à la section « Venez découvrir nos créations ». */
export const creationGalleryImages: CreationGalleryImage[] = [
  { id: 'creation-section-01', src: creation01, alt: 'Création du Royal Palace — photo 1' },
  { id: 'creation-section-02', src: creation02, alt: 'Création du Royal Palace — photo 2' },
  { id: 'creation-section-03', src: creation03, alt: 'Création du Royal Palace — photo 3' },
  { id: 'creation-section-04', src: creation04, alt: 'Création du Royal Palace — photo 4' },
  { id: 'creation-section-05', src: creation05, alt: 'Création du Royal Palace — photo 5' },
  { id: 'creation-section-06', src: creation06, alt: 'Création du Royal Palace — photo 6' },
  { id: 'creation-section-07', src: creation07, alt: 'Création du Royal Palace — photo 7' },
  { id: 'creation-section-08', src: creation08, alt: 'Création du Royal Palace — photo 8' },
  { id: 'creation-section-09', src: creation09, alt: 'Création du Royal Palace — photo 9' },
  { id: 'creation-section-10', src: creation10, alt: 'Création du Royal Palace — photo 10' },
]