import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import defaultSpaTreatments from '@/data/spa'
import type { GalleryImage, SpaTreatment } from '@/types'

const poolImages: GalleryImage[] = Array.from({ length: 10 }, (_, index) => ({
  id: `pool-${index + 1}`,
  src: `/images/Galerie/pb${index + 1}.jpeg`,
  alt: 'Piscine et jardin',
  category: 'pool',
}))

export default function Spa() {
  const { t, i18n } = useTranslation()
  const english = i18n.resolvedLanguage?.startsWith('en')

  const treatmentName = (tr: SpaTreatment) => {
    const custom = english ? tr.nameEn || tr.name : tr.name
    return custom || t(`spa.${tr.key}`)
  }
  const treatmentDuration = (tr: SpaTreatment) => {
    const custom = english ? tr.durationEn || tr.duration : tr.duration
    return custom || t(`spa.${tr.durationKey}`)
  }
  const description = (tr: SpaTreatment) =>
    (english ? tr.descriptionEn || tr.description : tr.description) || ''

  const spaTreatments = defaultSpaTreatments

  return (
    <>
      <PageHero image="/images/Galerie/pb8.jpeg" title={t('spa.heroTitle')} subtitle={t('spa.heroSubtitle')} />

      {/* Pool section */}
      <AnimatedSection className="container-luxe py-20 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="section-eyebrow">{t('spa.poolEyebrow')}</div>
          <h2 className="section-title mb-5">{t('spa.poolTitle')}</h2>
          <p className="text-gray-600 leading-relaxed">{t('spa.poolText')}</p>
          <div className="mt-6 flex items-center gap-3 text-sm text-charcoal">
            <Clock size={16} className="text-gold-500" /> {t('spa.poolHours')}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="/images/Galerie/pb1.jpeg" alt="Piscine et jardin" className="w-full h-auto rounded-md" loading="lazy" />
          <img src="/images/Galerie/pb3.jpeg" alt="Piscine et jardin" className="w-full h-auto rounded-md mt-8" loading="lazy" />
        </div>
      </AnimatedSection>

      {/* Spa section */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            <img src="/images/Galerie/pb7.jpeg" alt="Spa" className="w-full h-auto rounded-md" loading="lazy" />
            <img src="/images/Galerie/pb4.jpeg" alt="Ambiance spa" className="w-full h-auto rounded-md mt-8" loading="lazy" />
          </div>
          <div className="order-1 lg:order-2">
            <div className="section-eyebrow">{t('spa.spaEyebrow')}</div>
            <h2 className="section-title mb-5">{t('spa.spaTitle')}</h2>
            <p className="text-gray-600 leading-relaxed">{t('spa.spaText')}</p>
            <div className="mt-6 flex items-center gap-3 text-sm text-charcoal">
              <Clock size={16} className="text-gold-500" /> {t('spa.spaHours')}
            </div>
          </div>
        </div>
      </section>

      {/* Treatments menu */}
      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('spa.treatmentsTitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14 max-w-4xl mx-auto">
          {spaTreatments.length > 0 ? spaTreatments.map((tr, index) => (
            <div
              key={tr.id}
              className={`border border-gray-200 rounded-md p-5 hover:border-gold-500 transition-colors ${
                spaTreatments.length % 2 === 1 && index === spaTreatments.length - 1
                  ? 'sm:col-span-2 sm:w-1/2 sm:justify-self-center'
                  : ''
              }`}
            >
              <div>
                <div className="font-medium text-charcoal">{treatmentName(tr)}</div>
                <div className="text-xs text-gray-500 mt-1">{treatmentDuration(tr)}</div>
                {description(tr) && (
                  <p className="mt-2 max-w-sm text-xs text-gray-500">{description(tr)}</p>
                )}
              </div>
              <Link to="/contact#booking" className="mt-4 inline-block text-xs text-gold-600 hover:text-gold-700 underline">
                {t('spa.bookTreatment')}
              </Link>
            </div>
          )) : (
            <p className="text-center text-gray-600 col-span-2">Spa treatments not available at the moment.</p>
          )}
        </div>
      </AnimatedSection>

      {/* Gallery */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('spa.heroTitle')} />
          <div className="mt-14 max-w-4xl mx-auto">
            <ImageGallery images={poolImages} columns={4} centerLastRow />
          </div>
        </div>
      </section>
    </>
  )
}
