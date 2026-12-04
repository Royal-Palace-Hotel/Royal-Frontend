import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Loader2,
  MessageSquareText,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import OptimizedImage from '@/components/OptimizedImage'
import SectionHeading from '@/components/SectionHeading'
import type { EventFormData } from '@/types'
import { validateEmail } from '@/utils/helpers'
import { api } from '@/utils/api'

const equipmentCards = [
  { key: 'equipment1', image: '/images/events/projector-room.jpg', iconImage: '/images/events/icon/presentation.png' },
  { key: 'equipment2', image: '/images/events/audio-system-mixer.jpg', iconImage: '/images/events/icon/faible-volume.png' },
  { key: 'equipment3', image: '/images/events/wifi-router.jpg', iconImage: '/images/events/icon/wifi.png' },
  { key: 'equipment4', image: '/images/events/climatisation.png', iconImage: '/images/events/icon/temps.png' },
  { key: 'equipment5', image: '/images/events/catering-buffet.jpg', iconImage: '/images/events/icon/food-restaurant.png' },
  { key: 'equipment6', image: '/images/Photo-Evenements-1200.jpg', iconImage: '/images/events/icon/leger.png' },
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
    'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-charcoal placeholder:text-gray-400 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/10'
  const labelClass = 'mb-2 block text-sm font-medium text-charcoal'

  return (
    <>
      <PageHero
        image="/images/Photo-Evenements-1200.jpg"
        title={t('events.heroTitle')}
        subtitle={t('events.heroSubtitle')}
        expanded
      />

      <AnimatedSection className="container-luxe pb-8 pt-14 md:pb-10 md:pt-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gold-500/15 bg-cream/40 px-6 py-8 sm:px-10 md:py-10">
          <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <SectionHeading title={t('events.introTitle')} text={t('events.introText')} />
        </div>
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
      <AnimatedSection className="container-luxe pb-20 pt-6 md:pb-24 md:pt-8">
        <SectionHeading title={t('events.equipmentTitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 max-w-5xl mx-auto">
          {equipmentCards.map(({ key, image, iconImage }) => (
            <article
              key={key}
              className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-md border border-black/10 p-6 text-white shadow-card transition-shadow duration-300 hover:shadow-soft-lg sm:min-h-[240px]"
            >
              <OptimizedImage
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
                  <OptimizedImage src={iconImage} alt="" aria-hidden="true" className="h-9 w-9 object-contain" />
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
      <section className="relative isolate overflow-hidden bg-charcoal py-20 md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-400/5 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        </div>

        <AnimatedSection className="container-luxe relative max-w-6xl">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-12">
            <div>
              <SectionHeading
                eyebrow={t('events.formEyebrow')}
                title={t('events.formTitle')}
                text={t('events.formText')}
                center={false}
                light
              />
              <div className="mt-7 border-t border-white/15 pt-6">
                <p className="mb-4 text-sm leading-6 text-white/70">{t('events.formNote')}</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <CalendarDays size={18} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">{t('events.eventDateLabel')}</p>
                      <p className="mt-1 text-xs leading-5 text-white/60">{t('events.formDateHint')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <Users size={18} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">{t('events.guestCountLabel')}</p>
                      <p className="mt-1 text-xs leading-5 text-white/60">{t('events.formGuestsHint')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <MessageSquareText size={18} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">{t('contact.messageLabel')}</p>
                      <p className="mt-1 text-xs leading-5 text-white/60">{t('events.formMessageHint')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/70 bg-white shadow-2xl shadow-black/30">
              <div className="h-1.5 bg-gradient-to-r from-gold-400 via-gold-600 to-gold-400" />
              <div className="flex items-start gap-4 border-b border-gray-100 px-6 py-6 sm:px-9">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-600">
                  <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                    {t('events.formCardTitle')}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">{t('events.formCardText')}</p>
                </div>
              </div>

              <div className="px-6 py-6 sm:px-9 sm:py-8">
                {status === 'success' ? (
                  <div
                    role="status"
                    className="flex items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 sm:p-6"
                  >
                    <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <p className="text-sm font-medium leading-6">{t('contact.successMessage')}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="event-name" className={labelClass}>
                          {t('contact.nameLabel')} <span className="text-gold-600">*</span>
                        </label>
                        <input
                          id="event-name"
                          required
                          autoComplete="name"
                          placeholder={t('contact.namePlaceholder')}
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="event-email" className={labelClass}>
                          {t('contact.emailLabel')} <span className="text-gold-600">*</span>
                        </label>
                        <input
                          id="event-email"
                          required
                          type="email"
                          autoComplete="email"
                          placeholder={t('contact.emailPlaceholder')}
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="event-phone" className={labelClass}>
                          {t('contact.phoneLabel')}{' '}
                          <span className="font-normal text-gray-500">({t('events.optionalLabel')})</span>
                        </label>
                        <input
                          id="event-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder={t('contact.phonePlaceholder')}
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="event-guests" className={labelClass}>
                          {t('events.guestCountLabel')} <span className="text-gold-600">*</span>
                        </label>
                        <input
                          id="event-guests"
                          required
                          type="number"
                          min={1}
                          step={1}
                          inputMode="numeric"
                          placeholder={t('events.guestCountPlaceholder')}
                          value={form.guestCount}
                          onChange={(e) => update('guestCount', e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="event-date" className={labelClass}>
                        {t('events.eventDateLabel')} <span className="text-gold-600">*</span>
                      </label>
                      <input
                        id="event-date"
                        required
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => update('eventDate', e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="event-message" className={labelClass}>
                        {t('contact.messageLabel')} <span className="text-gold-600">*</span>
                      </label>
                      <textarea
                        id="event-message"
                        required
                        rows={5}
                        placeholder={t('contact.messagePlaceholder')}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-5 text-gray-500">
                        <span className="mr-1 font-semibold text-gold-600">*</span>
                        {t('events.requiredFieldsNote')}
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        aria-busy={status === 'sending'}
                        className="btn-gold flex w-full items-center justify-center gap-3 rounded-lg py-4 shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        <span>{status === 'sending' ? t('common.sending') : t('common.send')}</span>
                        {status === 'sending' ? (
                          <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <ArrowRight size={17} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  )
}