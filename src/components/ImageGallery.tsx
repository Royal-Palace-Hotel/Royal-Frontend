import { useState, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { resolveImageUrl } from '@/utils/api'
import type { GalleryImage } from '@/types'
import OptimizedImage from './OptimizedImage'

interface ImageGalleryProps {
  images: GalleryImage[]
  columns?: 2 | 3 | 4
  centerLastRow?: boolean
}

/**
 * ImageGallery
 * ------------
 * Responsive image grid with a fullscreen lightbox (prev/next/close,
 * keyboard navigation). Lazy-loads images via native `loading="lazy"`.
 */
export default function ImageGallery({ images, columns = 3, centerLastRow = false }: ImageGalleryProps) {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const getAlt = useCallback((image: GalleryImage) => image.altKey ? t(image.altKey) : image.alt, [t])

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(() => setActiveIndex((i) => (i === null ? null : (i + 1) % images.length)), [images.length])
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length]
  )

  useEffect(() => {
    if (activeIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeIndex, close, next, prev])

  const gridCols =
    columns === 2 ? 'grid-cols-2' : columns === 4 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3'

  return (
    <>
      <div className={`grid ${gridCols} gap-3 md:gap-4`}>
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`group relative aspect-[4/3] overflow-hidden rounded-md bg-gray-100 ${
              centerLastRow && columns === 4 && images.length % 3 === 1 && idx === images.length - 1
                ? 'sm:col-start-2'
                : ''
            } ${
              centerLastRow && columns === 4 && images.length % 4 === 1 && idx === images.length - 1
                ? 'lg:col-start-2'
                : ''
            } ${
              centerLastRow && columns === 4 && images.length % 4 === 2 && idx === images.length - 2
                ? 'lg:col-start-2'
                : ''
            } ${
              centerLastRow && columns === 4 && images.length % 4 === 2 && idx === images.length - 1
                ? 'lg:col-start-3'
                : ''
            }`}
          >
            <OptimizedImage
              src={resolveImageUrl(img.src)}
              alt={getAlt(img)}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center px-4"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-6 right-6 text-white/80 hover:text-white"
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-4 md:left-8 text-white/70 hover:text-white p-2"
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>
            <motion.img
              key={images[activeIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={resolveImageUrl(images[activeIndex].src)}
              alt={getAlt(images[activeIndex])}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-4 md:right-8 text-white/70 hover:text-white p-2"
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
