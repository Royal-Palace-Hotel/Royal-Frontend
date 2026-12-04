import { useTranslation } from 'react-i18next'
import { Clock, ChefHat } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import OptimizedImage from '@/components/OptimizedImage'
import SectionHeading from '@/components/SectionHeading'
import { creationGalleryImages } from '../data/creationGallery'
import { menuSections as localMenuSections } from '../data/menu'
import { useLanguage } from '@/hooks/useLanguage'

export default function Restaurant() {
  const { t } = useTranslation()
  const { lang } = useLanguage()
  const menuSections = localMenuSections

  const specialties = ['specialty1', 'specialty2', 'specialty3', 'specialty4']

  return (
    <>
      <PageHero
        image="/images/Photo-Bar-et-Restaurants-1200.jpg"
        title={t('restaurant.heroTitle')}
        subtitle={t('restaurant.heroSubtitle')}
        expanded
      />

      {/* Section intro */}
      <AnimatedSection className="container-luxe pb-8 pt-14 md:pb-10 md:pt-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gold-500/15 bg-cream/40 px-6 py-8 sm:px-10 md:py-10">
          <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <SectionHeading
            eyebrow={t('restaurant.sectionEyebrow')}
            title={t('restaurant.sectionTitle')}
            text={t('restaurant.sectionText')}
          />
        </div>
      </AnimatedSection>

      {/* Warm table + Dishes + Bar (3-column feature) */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { titleKey: 'warmTableTitle', textKey: 'warmTableText', img: '/images/restaurant/terrace-real.jpg' },
            { titleKey: 'dishesTitle', textKey: 'dishesText', img: '/images/restaurant/dish-real.jpg' },
            { titleKey: 'barTitle', textKey: 'barText', img: '/images/restaurant/Photo_boisson.jpg.jpeg' },
          ].map((item, idx) => (
            <AnimatedSection key={item.titleKey} delay={idx * 0.1} className="bg-white rounded-md overflow-hidden shadow-card">
              <div className="aspect-[4/3] overflow-hidden">
                <OptimizedImage src={item.img} alt={t(`restaurant.${item.titleKey}`)} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg mb-2">{t(`restaurant.${item.titleKey}`)}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{t(`restaurant.${item.textKey}`)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Hours + Specialties */}
      <section className="bg-cream py-14 md:py-16">
        <AnimatedSection className="container-luxe grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gold-500/10 bg-white p-6 shadow-card sm:p-8">
            <h3 className="mb-7 flex items-center gap-3 font-serif text-2xl text-charcoal">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-600">
                <Clock size={21} aria-hidden="true" />
              </span>
              {t('restaurant.hoursTitle')}
            </h3>
            <div className="space-y-0">
              {[
                ['breakfast', 'breakfastHours'],
                ['lunch', 'lunchHours'],
                ['dinner', 'dinnerHours'],
              ].map(([label, hours]) => (
                <div key={label} className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0 last:pb-0">
                  <span className="font-medium text-charcoal">{t(`restaurant.${label}`)}</span>
                  <span className="whitespace-nowrap text-sm font-medium text-gold-700">{t(`restaurant.${hours}`)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-gold-500/10 bg-white p-6 shadow-card sm:p-8">
            <h3 className="mb-7 flex items-center gap-3 font-serif text-2xl text-charcoal">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-600">
                <ChefHat size={21} aria-hidden="true" />
              </span>
              {t('restaurant.specialtiesTitle')}
            </h3>
            <ul className="space-y-4">
              {specialties.map((key) => (
                <li key={key} className="flex items-start gap-3 leading-relaxed text-gray-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  {t(`restaurant.${key}`)}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </section>

      {/* Menu */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('restaurant.menuTitle')} text={t('restaurant.menuText')} />

          <div className="mt-14 max-w-5xl mx-auto overflow-hidden rounded-md shadow-card bg-white">
            <OptimizedImage
              src="/images/restaurant/menu-snack-hd.png"
              alt={t('restaurant.menuTitle')}
              className="w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
            {menuSections.length > 0 ? menuSections.map((section) => (
              <article key={section.id} className="rounded-2xl border border-gold-500/10 bg-white p-5 shadow-card sm:p-7">
                <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-gold-500" />
                <h3 className="mb-4 font-serif text-xl text-charcoal sm:text-2xl">
                  {lang === 'en' ? section.titleEn : section.title}
                </h3>
                <div className="divide-y divide-gray-100">
                  {section.items.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="font-semibold leading-snug text-charcoal">
                        {lang === 'en' ? item.nameEn : item.name}
                      </div>
                      <div className="mt-1 text-sm leading-relaxed text-gray-600">
                        {lang === 'en' ? item.descriptionEn : item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )) : (
              <p className="col-span-full text-center text-gray-600">Menu not available at the moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* Our Creations Section */}
      <section className="bg-white border-t border-gray-100 py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading
            title={t('restaurant.ctaTitle')}
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {creationGalleryImages.map((image, index) => (
              <div
                key={image.id}
                className={`aspect-[4/3] overflow-hidden rounded-md shadow-card ${
                  creationGalleryImages.length % 4 === 2 && index === creationGalleryImages.length - 2 ? 'lg:col-start-2' : ''
                }`}
              >
                <OptimizedImage
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
