import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  BedDouble, UtensilsCrossed, Waves, PartyPopper, Sparkles, Leaf, HeartHandshake, Heart, CalendarDays,
} from 'lucide-react'
import Hero from '@/components/Hero'
import OptimizedImage from '@/components/OptimizedImage'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { homeServiceImages } from '@/data/homeServiceImages'
import { homeGalleryImages } from '@/data/homeGalleryImages'

const services = [
  { key: 'service1', icon: BedDouble, image: homeServiceImages.rooms, link: '/chambres-suites' },
  { key: 'service2', icon: UtensilsCrossed, image: homeServiceImages.restaurant, link: '/restaurant' },
  { key: 'service3', icon: Waves, image: homeServiceImages.spa, link: '/piscine-bien-etre' },
  { key: 'service4', icon: PartyPopper, image: homeServiceImages.events, link: '/reunions-evenements' },
]

const highlights = [
  { key: 'highlight1', icon: Sparkles },
  { key: 'highlight2', icon: Leaf },
  { key: 'highlight3', icon: HeartHandshake },
]

const offerIcons = [Heart, Sparkles, CalendarDays]

const sisterHotels = [
  { key: 'sister1', image: '/images/homefond.png', url: 'https://www.hotel-la-colongette.com' },
  { key: 'sister2', image: '/images/marina.png', url: 'https://www.hotelmarinabeach.com' },
  { key: 'sister3', image: '/images/images.jpg', url: 'https://www.hotel-vezobeach.com' },
]

export default function Home() {
  const { t } = useTranslation()

  return (
    <>
      <Hero />

      {/* Spacer for floating booking bar overlap */}
      <div className="h-0 md:h-14" />

      {/* Introduction */}
      <AnimatedSection className="container-luxe pb-12 pt-14 md:pb-16 md:pt-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gold-500/15 bg-cream/40 px-6 py-8 sm:px-10 md:py-10">
          <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <SectionHeading
            eyebrow={t('home.introEyebrow')}
            title={t('home.introTitle')}
            text={t('home.introText')}
          />
        </div>
      </AnimatedSection>

      {/* Services showcase */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.servicesEyebrow')} title={t('home.servicesTitle')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {services.map((s, idx) => (
              <AnimatedSection key={s.key} delay={idx * 0.1}>
                <Link to={s.link} className="group block bg-white rounded-md overflow-hidden shadow-card h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <OptimizedImage
                      src={s.image}
                      alt={t(`home.${s.key}Title`)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <s.icon className="text-gold-500 mb-3" size={24} />
                    <h3 className="font-serif text-lg text-charcoal mb-2">{t(`home.${s.key}Title`)}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{t(`home.${s.key}Text`)}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights
      <AnimatedSection className="container-luxe py-20 md:py-28">
        <SectionHeading eyebrow={t('home.highlightsEyebrow')} title={t('home.highlightsTitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-14">
          {highlights.map((h) => (
            <div key={h.key} className="text-center">
              <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-5">
                <h.icon className="text-gold-500" size={26} />
              </div>
              <h3 className="font-serif text-lg mb-2">{t(`home.${h.key}`)}</h3>
              <p className="text-sm text-gray-600">{t(`home.${h.key}Text`)}</p>
            </div>
          ))}
        </div>
      </AnimatedSection> */}

      {/* Special offers */}
      <section className="relative overflow-hidden bg-charcoal py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-luxe relative">
          <SectionHeading eyebrow={t('home.offersEyebrow')} title={t('home.offersTitle')} light />
          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
            {['offer1', 'offer2', 'offer3'].map((key, idx) => {
              const OfferIcon = offerIcons[idx]
              return (
                <AnimatedSection
                  key={key}
                  delay={idx * 0.1}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-2xl sm:p-8"
                >
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-serif text-4xl text-gold-400/90">0{idx + 1}</span>
                    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/25 bg-gold-400/10 text-gold-400 transition-transform duration-300 group-hover:scale-110">
                      <OfferIcon size={18} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3 className="mb-3 font-serif text-xl text-white sm:text-2xl">{t(`home.${key}Title`)}</h3>
                  <p className="mb-8 flex-1 text-sm leading-relaxed text-white/70">{t(`home.${key}Text`)}</p>
                  <Link
                    to="/contact#booking"
                    className="inline-flex w-fit items-center gap-2 border-b border-gold-400/50 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-gold-400 transition-colors hover:border-gold-300 hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
                  >
                    {t('common.discoverMore')}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <AnimatedSection className="container-luxe py-20 md:py-28">
        <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('home.galleryTitle')} />
        <div className="mt-14">
          <ImageGallery images={homeGalleryImages} columns={4} />
        </div>
      </AnimatedSection>

      {/* Sister hotels */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.sisterEyebrow')} title={t('home.sisterTitle')} text={t('home.sisterText')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {sisterHotels.map((h) => (
              <a
                key={h.key}
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-md overflow-hidden shadow-card"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <OptimizedImage src={h.image} alt={t(`home.${h.key}Name`)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg mb-1">{t(`home.${h.key}Name`)}</h3>
                  <div className="text-gold-600 text-xs uppercase tracking-widest2 mb-3">{t(`home.${h.key}Location`)}</div>
                  <p className="text-sm text-gray-600">{t(`home.${h.key}Text`)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 overflow-hidden">
        <OptimizedImage src="/images/Photo-Gallerie-2-1200.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container-luxe text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('home.ctaTitle')}</h2>
          <p className="text-white/80 mb-8">{t('home.ctaText')}</p>
          <Link to="/contact#booking" className="btn-gold">
            {t('common.bookNow')}
          </Link>
        </div>
      </section>
    </>
  )
}
