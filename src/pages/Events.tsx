import { useTranslation } from 'react-i18next'
import {
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Presentation,
  Snowflake,
  UtensilsCrossed,
  Volume2,
  Wifi,
} from 'lucide-react'
import { useState } from 'react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import type { EventFormData } from '@/types'
import { validateEmail } from '@/utils/helpers'
import { api } from '@/utils/api'

const equipmentCards = [
  { key: 'equipment1', 
    image: '/images/events/projector-room.jpg', 
    Icon: Presentation, 
    iconImage: '/images/events/icon/presentation.png' },
  {
    key: 'equipment2',
    image: '/images/events/audio-system-mixer.jpg',
    Icon: Volume2,
    iconImage: '/images/events/icon/faible-volume.png',
  },
  { key: 'equipment3', image: '/images/events/wifi-router.jpg', Icon: Wifi, iconImage: '/images/events/icon/wifi.png' },
  {
    key: 'equipment4',
    image: '/images/events/climatisation.png',
    Icon: Snowflake,
    iconImage: '/images/events/icon/temps.png',
  },
  {
    key: 'equipment5',
    image: '/images/events/catering-buffet.jpg',
    Icon: UtensilsCrossed,
    iconImage: '/images/events/icon/food-restaurant.png',
  },
  {
    key: 'equipment6',
    image: '/images/Photo-Evenements-1200.jpg',
    Icon: Lightbulb,
    iconImage: '/images/events/icon/leger.png',
  },
] as const

export default function Events() {
  const { t, i18n } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [form, setForm] = useState<EventFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    eventDate: '',
    guestCount: '',
  })
  const english = i18n.resolvedLanguage?.startsWith('en')

  function update<K extends keyof EventFormData>(key: K, value: string) {
    setForm((p) => ({ ...p, [key]: value }))
    if (submitError) setSubmitError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitError(null)

    // Validation côté client
    if (!form.name.trim()) {
      setSubmitError('Veuillez saisir votre nom.')
      return
    }
    if (!validateEmail(form.email)) {
      setSubmitError('Veuillez saisir une adresse email valide.')
      return
    }
    if (!form.eventDate) {
      setSubmitError("Veuillez choisir la date de l'événement.")
      return
    }
    if (!form.guestCount || Number(form.guestCount) < 1) {
      setSubmitError("Veuillez indiquer le nombre de personnes.")
      return
    }
    if (!form.message.trim()) {
      setSubmitError('Veuillez décrire votre projet.')
      return
    }

    setStatus('sending')
    try {
      const result = await api.sendEventInquiry(form)
      if (result.error) {
        console.error('[Royal Palace] Event inquiry failed:', result.error)
        setSubmitError(
          typeof result.error === 'string' && result.error !== 'Network error'
            ? `L'envoi a échoué : ${result.error}`
            : "L'envoi a échoué. Vérifiez votre connexion et réessayez."
        )
        setStatus('idle')
      } else {
        setStatus('success')
      }
    } catch (err) {
      console.error('[Royal Palace] Event inquiry exception:', err)
      setSubmitError('Impossible de contacter le serveur. Veuillez réessayer plus tard.')
      setStatus('idle')
    }
  }

  const inputClass =
    'w-full border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 px-4 py-3 text-sm outline-none transition-colors bg-white'

  return (
    <>
      <PageHero image="/images/Photo-Evenements-1200.jpg" title={t('events.heroTitle')} subtitle={t('events.heroSubtitle')} />

      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('events.introTitle')} text={t('events.introText')} />
      </AnimatedSection>

      {/*
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('events.roomsTitle')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {eventRooms.length > 0 ? eventRooms.map((room, idx) => (
              <AnimatedSection key={room.id} delay={idx * 0.1} className="bg-white rounded-md overflow-hidden shadow-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={resolveImageUrl(room.image)} alt={(english ? room.nameEn : room.name) || t(`events.${room.key}Name`)} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg mb-2">{(english ? room.nameEn : room.name) || t(`events.${room.key}Name`)}</h3>
                  <div className="flex items-center gap-2 text-sm text-gold-600 mb-2">
                    <Users size={16} /> {room.capacity ?? t(`events.${room.key}Capacity`)}
                  </div>
                  <p className="text-sm text-gray-600">
                    {(english ? room.descriptionEn : room.description) || t(`events.${room.key}Style`)}
                  </p>
                </div>
              </AnimatedSection>
            )) : (
              <p className="text-center text-gray-600 col-span-3">Event rooms not available at the moment.</p>
            )}
          </div>
        </div>
      </section>
      */}

      {/* Equipment */}
      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('events.equipmentTitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14 max-w-5xl mx-auto">
          {equipmentCards.map(({ key, image, Icon, iconImage }) => (
            <article
              key={key}
              className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-md border border-black/10 p-6 text-white shadow-card transition-shadow duration-300 hover:shadow-soft-lg sm:min-h-[240px]"
            >
              <img
                src={image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10 transition-colors duration-300 group-hover:from-black/90 group-hover:via-black/55"
              />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-black/35 text-gold-300 shadow-sm backdrop-blur-sm">
                  {iconImage ? (
                    <img
                      src={iconImage}
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-9 object-contain"
                    />
                  ) : (
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3 className="mt-8 font-serif text-xl font-semibold leading-snug text-white drop-shadow-md">
                    {t(`events.${key}`)}
                  </h3>
                  {key === 'equipment2' && (
                    <p className="mt-2 text-xs leading-relaxed text-white/90">
                      
                      <a
                        href="https://commons.wikimedia.org/wiki/File:Mackie_ONYX-2480,_VTC_conference_room_control_booth.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2"
                      >
                       
                      </a>
                      <a
                        href="https://creativecommons.org/licenses/by-sa/2.0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2"
                      >
                      
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      {/* Quote request form */}
      <section className="bg-charcoal py-20 md:py-24">
        <div className="container-luxe max-w-3xl">
          <SectionHeading title={t('events.formTitle')} text={t('events.formText')} light />
          {status === 'success' ? (
            <div className="mt-10 text-center text-gold-400 bg-white/5 border border-gold-500/30 rounded-md p-8">
              <CheckCircle2 size={32} className="mx-auto mb-3" />
              {t('contact.successMessage')}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  required
                  placeholder={t('contact.namePlaceholder')}
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={inputClass}
                />
                <input
                  required
                  type="email"
                  placeholder={t('contact.emailPlaceholder')}
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="tel"
                  placeholder="Téléphone"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                />
                <input
                  required
                  type="number"
                  min={1}
                  placeholder="Nombre de personnes"
                  value={form.guestCount}
                  onChange={(e) => update('guestCount', e.target.value)}
                  className={inputClass}
                />
              </div>

              <input
                required
                type="date"
                value={form.eventDate}
                onChange={(e) => update('eventDate', e.target.value)}
                className={inputClass}
              />

              <textarea
                required
                rows={4}
                placeholder={t('contact.messagePlaceholder')}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                className={inputClass}
              />

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-md px-4 py-3"
                >
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn-gold disabled:opacity-60">
                {status === 'sending' ? t('common.sending') : t('common.send')}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}