import staticImages from '@/data/gallery'
import type { GalleryImage } from '@/types'

/**
 * La galerie est gérée uniquement dans le frontend, depuis src/data/gallery.ts.
 */
export function useGalleryImages(category?: GalleryImage['category']) {
  return filter(staticImages, category)
}

function filter(images: GalleryImage[], category?: GalleryImage['category']) {
  return category ? images.filter((image) => image.category === category) : images
}
