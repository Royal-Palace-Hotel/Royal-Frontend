import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import OptimizedImage from '@/components/OptimizedImage'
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

const treatmentBackgrounds: Record<string, string> = {
  t1: '/images/spa/aromatherapy.jpg',
  t2: '/images/spa/hot-stones.jpg',
  t3: '/images/spa/facial-cream.jpg',
  t4: '/images/spa/body-scrub.jpg',
  t5: '/images/spa/duo-ritual.jpg',
}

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
      <PageHero
        image="/images/Galerie/pb8.jpeg"
        title={t('spa.heroTitle')}
        subtitle={t('spa.heroSubtitle')}
        expanded
      />

      {/* Pool section */}
      <AnimatedSection className="container-luxe grid grid-cols-1 items-center gap-10 py-14 md:gap-14 md:py-16 lg:grid-cols-2">
        <div>
          <div aria-hidden="true" className="mb-4 h-1 w-14 rounded-full bg-gold-500" />
          <div className="section-eyebrow">{t('spa.poolEyebrow')}</div>
          <h2 className="section-title mb-5 lg:text-4xl">{t('spa.poolTitle')}</h2>
          <p className="text-gray-600 leading-relaxed">{t('spa.poolText')}</p>
          <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-gold-500/20 bg-cream px-4 py-2.5 text-sm text-charcoal">
            <Clock size={16} className="text-gold-500" /> {t('spa.poolHours')}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl pb-12 pl-8">
          <OptimizedImage
            src="/images/Galerie/pb1.jpeg"
            alt="Piscine et jardin"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
            loading="lazy"
          />
          <OptimizedImage
            src="/images/Galerie/pb8.webp"
            alt="Piscine du Royal Palace"
            className="absolute bottom-0 left-0 z-10 aspect-square w-[52%] rounded-2xl border-[6px] border-white object-cover shadow-xl"
            loading="lazy"
          />
        </div>
      </AnimatedSection>

      {/* Spa section */}
      <section className="bg-cream py-14 md:py-16">
        <div className="container-luxe grid grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-2">
          <div className="order-2 relative mx-auto w-full max-w-xl pb-12 pr-8 lg:order-1">
            <OptimizedImage
              src="/images/Galerie/pb7.jpeg"
              alt="Spa"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
              loading="lazy"
            />
            <OptimizedImage
              src="/images/Galerie/pb4.jpeg"
              alt="Ambiance spa"
              className="absolute bottom-0 right-0 z-10 aspect-square w-[52%] rounded-2xl border-[6px] border-white object-cover shadow-xl"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div aria-hidden="true" className="mb-4 h-1 w-14 rounded-full bg-gold-500" />
            <div className="section-eyebrow">{t('spa.spaEyebrow')}</div>
            <h2 className="section-title mb-5 lg:text-4xl">{t('spa.spaTitle')}</h2>
            <p className="text-gray-600 leading-relaxed">{t('spa.spaText')}</p>
            <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-gold-500/20 bg-white px-4 py-2.5 text-sm text-charcoal">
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
            <article
              key={tr.id}
              className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-md border border-black/10 p-6 text-white shadow-card ${
                spaTreatments.length % 2 === 1 && index === spaTreatments.length - 1
                  ? 'sm:col-span-2 sm:w-1/2 sm:justify-self-center'
                  : ''
              }`}
            >
              <OptimizedImage
                src={treatmentBackgrounds[tr.id] ?? '/images/spa/spa-1.jpg'}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20"
              />
              <div className="relative z-10 rounded-md bg-black/35 p-4 shadow-lg backdrop-blur-[2px]">
                <h3 className="font-semibold leading-tight text-white text-xl md:text-2xl drop-shadow-sm">
                  {treatmentName(tr)}
                </h3>
                <div className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide text-charcoal shadow">
                  {treatmentDuration(tr)}
                </div>
                {description(tr) && (
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white drop-shadow-sm">
                    {description(tr)}
                  </p>
                )}
              </div>
              <Link
                to={`/contact?spaTreatment=${encodeURIComponent(tr.id)}#booking`}
                className="relative z-10 mt-4 inline-flex min-h-11 w-fit items-center justify-center rounded-sm bg-gold-500 px-5 py-2.5 text-sm font-semibold text-charcoal shadow transition-colors hover:bg-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t('spa.bookTreatment')}
              </Link>
            </article>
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
