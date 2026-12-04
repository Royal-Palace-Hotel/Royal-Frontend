import { useTranslation } from 'react-i18next'
import {
  Bus, CarTaxiFront, Droplets, Hammer, Landmark, MapPin, Mountain, Sparkles, TreePine, Waves,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import OptimizedImage from '@/components/OptimizedImage'
import SectionHeading from '@/components/SectionHeading'
import { activities as localActivities, attractionKeys } from '@/data/discover'

/** Icônes associées aux activités définies dans src/data/discover.ts. */
const icons: Record<string, typeof CarTaxiFront> = {
  CarTaxiFront, Waves, Hammer, Droplets, MapPin, Landmark, Mountain, TreePine, Sparkles, Bus,
}

export default function Discover() {
  const { t } = useTranslation()

  return (
    <>
      <PageHero
        image="/images/WhatsApp%20Image%202026-11-02%20at%2008.53.36.jpeg"
        title={t('discover.heroTitle')}
        subtitle={t('discover.heroSubtitle')}
        expanded
      />

      <AnimatedSection className="container-luxe pb-8 pt-14 md:pb-10 md:pt-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gold-500/15 bg-cream/40 px-6 py-8 sm:px-10 md:py-10">
          <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <SectionHeading title={t('discover.introTitle')} text={t('discover.introText')} />
        </div>
      </AnimatedSection>

      {/* Activities */}
      {localActivities.length > 0 && (
        <section className="bg-cream py-16 md:py-20">
          <div className="container-luxe">
            <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
            <SectionHeading title={t('discover.activitiesTitle')} />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-12">
              {localActivities.map((activity, idx) => {
                const Icon = icons[activity.icon] ?? Sparkles
                const title = t(`discover.${activity.titleKey}`)
                return (
                  <AnimatedSection key={activity.id} delay={idx * 0.1}
                    className="group flex flex-col overflow-hidden rounded-xl border border-gold-500/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[220px] sm:flex-row">
                    {activity.image && (
                      <div className="aspect-[4/3] overflow-hidden sm:aspect-auto sm:w-2/5">
                        <OptimizedImage
                          src={activity.image}
                          alt={title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="flex-1 p-6 sm:p-7">
                      <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-gold-600">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mb-2 font-serif text-xl text-charcoal">{title}</h3>
                      <p className="text-sm leading-relaxed text-gray-600">{t(`discover.${activity.textKey}`)}</p>
                    </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Nearby attractions + Transport */}
      <AnimatedSection className="container-luxe grid grid-cols-1 gap-6 py-14 md:py-16 lg:grid-cols-2">
        <div className="rounded-2xl border border-gold-500/15 bg-cream/40 p-6 sm:p-8">
          <h3 className="mb-6 flex items-center gap-3 font-serif text-xl sm:text-2xl">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">
              <MapPin size={22} aria-hidden="true" />
            </span>
            {t('discover.attractionsTitle')}
          </h3>
          <ul className="space-y-4">
            {attractionKeys.map((key) => (
              <li key={key} className="flex items-start gap-3 leading-relaxed text-gray-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                {t(`discover.${key}`)}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-gold-500/15 bg-cream/40 p-6 sm:p-8">
          <h3 className="mb-6 flex items-center gap-3 font-serif text-xl sm:text-2xl">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">
              <Bus size={22} aria-hidden="true" />
            </span>
            {t('discover.transportTitle')}
          </h3>
          <p className="text-gray-600 leading-relaxed">{t('discover.transportText')}</p>
        </div>
      </AnimatedSection>
    </>
  )
}
