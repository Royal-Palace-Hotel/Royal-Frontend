import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ContactForm from '@/components/ContactForm'
import GoogleMap from '@/components/GoogleMap'
import BookingBar from '@/components/BookingBar'
import BookingReservationForm from '@/components/BookingReservationForm'
import { BookingProvider } from '@/hooks/useBooking'
import defaultSpaTreatments from '@/data/spa'

export default function Contact() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const english = i18n.resolvedLanguage?.startsWith('en')
  const requestedTreatment = defaultSpaTreatments.find(
    (treatment) => treatment.id === searchParams.get('spaTreatment')
  )
  const spaTreatment = requestedTreatment
    ? {
        name: (english ? requestedTreatment.nameEn || requestedTreatment.name : requestedTreatment.name)
          || t(`spa.${requestedTreatment.key}`),
        duration: (english ? requestedTreatment.durationEn || requestedTreatment.duration : requestedTreatment.duration)
          || t(`spa.${requestedTreatment.durationKey}`),
      }
    : undefined

  return (
    <>
      <PageHero image="/images/Photo-Gallerie-4-1200.jpg" title={t('contact.heroTitle')} subtitle={t('contact.heroSubtitle')} />

      {/* Booking section */}
      <section id="booking" className="container-luxe -mt-10 relative z-20">
        <AnimatedSection>
          <BookingProvider>
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-[0_24px_70px_-20px_rgba(25,25,25,0.28)] sm:p-8 md:p-10">
              <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-gold-500" />
              <h2 className="mb-1 font-serif text-2xl text-charcoal">
                {t(spaTreatment ? 'booking.spaTitle' : 'booking.title')}
              </h2>
              <p className="mb-7 text-sm leading-relaxed text-gray-500">
                {t(spaTreatment ? 'booking.spaSubtitle' : 'booking.subtitle')}
              </p>
              {!spaTreatment && <BookingBar floating={false} />}
              <BookingReservationForm spaTreatment={spaTreatment} />
            </div>
          </BookingProvider>
        </AnimatedSection>
      </section>

      {/* Contact form + info */}
      <AnimatedSection className="container-luxe grid grid-cols-1 items-start gap-8 py-14 md:py-20 lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <SectionHeading center={false} title={t('contact.formTitle')} text={t('contact.formText')} />
          <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </div>

        <aside className="rounded-2xl border border-gold-500/15 bg-cream/60 p-6 sm:p-8">
          <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-gold-500" />
          <h3 className="mb-7 font-serif text-2xl text-charcoal">{t('contact.infoTitle')}</h3>
          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gold-600 shadow-sm">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <div className="mb-1 font-semibold text-charcoal">{t('contact.addressLabel')}</div>
                <div className="leading-relaxed text-gray-600">{t('contact.address')}</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gold-600 shadow-sm">
                <Phone size={18} aria-hidden="true" />
              </span>
              <div>
                <div className="mb-1 font-semibold text-charcoal">{t('contact.phoneInfoLabel')}</div>
                <a href="tel:+261344904040" className="block text-gray-600 transition-colors hover:text-gold-600">+261 34 49 040 40</a>
                <a href="tel:+261204449040" className="block text-gray-600 transition-colors hover:text-gold-600">+261 20 44 490 40</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gold-600 shadow-sm">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <div className="mb-1 font-semibold text-charcoal">{t('contact.emailInfoLabel')}</div>
                <a href="mailto:royalpalace.resa@moov.mg" className="block break-all text-gray-600 transition-colors hover:text-gold-600">
                  royalpalace.resa@moov.mg
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gold-500/15 pt-6">
            <h3 className="mb-4 font-serif text-xl text-charcoal">{t('contact.socialTitle')}</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/hotelroyalpalaceantsirabe"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gold-600 shadow-sm transition-colors hover:bg-gold-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/hotelroyalpalace_antsirabe/"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gold-600 shadow-sm transition-colors hover:bg-gold-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </aside>
      </AnimatedSection>

      {/* Map */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('contact.mapTitle')} />
          <div className="mt-10">
            <GoogleMap />
          </div>
        </div>
      </section>
    </>
  )
}
