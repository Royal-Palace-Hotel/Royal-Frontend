import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { useBooking } from '@/hooks/useBooking'
import { api } from '@/utils/api'
import { formatDate, nightsBetween, toInputDate } from '@/utils/dateHelpers'
import { validateEmail, validatePhone } from '@/utils/helpers'

type Status = 'idle' | 'sending' | 'success' | 'error'
type ReservationFormData = { name: string; email: string; phone: string }
type ReservationFormErrors = Partial<Record<keyof ReservationFormData, string>>

interface BookingReservationFormProps {
  spaTreatment?: { name: string; duration: string }
}

export default function BookingReservationForm({ spaTreatment }: BookingReservationFormProps) {
  const { t, i18n } = useTranslation()
  const { state } = useBooking()
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<ReservationFormErrors>({})
  const [form, setForm] = useState<ReservationFormData>({ name: '', email: '', phone: '' })
  const [reason, setReason] = useState('')
  function update<K extends keyof ReservationFormData>(key: K, value: string) {
    setForm((previous) => ({ ...previous, [key]: value }))
  }

  function validate(): boolean {
    const next: ReservationFormErrors = {}
    if (!form.name.trim()) next.name = 'required'
    if (!validateEmail(form.email)) next.email = 'invalid'
    if (!validatePhone(form.phone)) next.phone = 'invalid'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  /**
   * Traduit le refus du serveur en une phrase utile.
   *
   * L'API répond en anglais et de façon technique (« Only 2 room(s) available
   * for the selected dates »). Afficher ce message tel quel, ou le remplacer par
   * un « une erreur est survenue » générique, laisse le visiteur sans la seule
   * information qui compte : ce qu'il peut changer pour que ça passe.
   */
  function explain(error: string): string {
    const left = error.match(/Only (\d+) room/i)
    if (left) return t('booking.onlyLeft', { count: Number(left[1]) })
    if (/No rooms available/i.test(error)) return t('booking.unavailableForDates')
    if (/accueille|accommodate/i.test(error)) return t('booking.tooManyGuests')
    return t('booking.errorMessage')
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!validate()) return

    setStatus('sending')
    setReason('')
    try {
      const result = spaTreatment
        ? await api.createSpaRequest({
            name: form.name.trim(),
            email: form.email,
            phone: form.phone || undefined,
            treatment: spaTreatment.name,
            duration: spaTreatment.duration,
          })
        : await api.createBooking({
            guestName: form.name.trim(),
            guestEmail: form.email,
            guestPhone: form.phone || undefined,
            checkIn: toInputDate(state.checkIn),
            checkOut: toInputDate(state.checkOut),
            rooms: state.rooms,
            adults: state.adults,
            children: state.children,
            roomId: searchParams.get('room') || undefined,
          })

      if (result.error) {
        setReason(explain(result.error))
        setStatus('error')
      } else {
        setStatus('success')
        setForm({ name: '', email: '', phone: '' })
      }
    } catch {
      setReason(t('booking.errorMessage'))
      setStatus('error')
    }
  }

  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'
  const nights = nightsBetween(state.checkIn, state.checkOut)
  const roomLabel = t(state.rooms > 1 ? 'common.rooms' : 'common.room')
  const adultLabel = t(state.adults > 1 ? 'common.adults' : 'common.adult')
  const childLabel = t(state.children > 1 ? 'common.children' : 'common.child')
  const guestSummary = `${state.adults} ${adultLabel}${state.children ? `, ${state.children} ${childLabel}` : ''}`
  const summary = `${nights} ${t(nights > 1 ? 'booking.nights' : 'booking.night')} · ${state.rooms} ${roomLabel} · ${guestSummary}, ${t(
    'booking.stayDates',
    { checkIn: formatDate(state.checkIn, language), checkOut: formatDate(state.checkOut, language) }
  )}`

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-gray-400 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/10'

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6 border-t border-gray-100 pt-7">
      <div>
        <h3 className="mb-1 font-serif text-xl text-charcoal">{t('booking.guestDetails')}</h3>
        {spaTreatment ? (
          <div className="mt-4 rounded-xl border border-gold-500/20 bg-cream/70 px-5 py-4">
            <div className="text-xs font-semibold uppercase tracking-widest2 text-gold-700">
              {t('booking.selectedTreatment')}
            </div>
            <div className="mt-1 font-medium text-charcoal">{spaTreatment.name}</div>
            <div className="mt-1 text-sm text-gray-600">
              {t('booking.treatmentDuration')}: {spaTreatment.duration}
            </div>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-gray-500">{summary}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="mb-2 block text-xs font-medium uppercase tracking-widest2 text-gray-600">
            {t('contact.nameLabel')} *
          </label>
          <input
            id="booking-name"
            type="text"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={t('contact.namePlaceholder')}
            className={inputClass}
            autoComplete="name"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">Ce champ est requis</p>}
        </div>
        <div>
          <label htmlFor="booking-email" className="mb-2 block text-xs font-medium uppercase tracking-widest2 text-gray-600">
            {t('contact.emailLabel')} *
          </label>
          <input
            id="booking-email"
            type="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder={t('contact.emailPlaceholder')}
            className={inputClass}
            autoComplete="email"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">Adresse e-mail invalide</p>}
        </div>
      </div>

      <div>
        <label htmlFor="booking-phone" className="mb-2 block text-xs font-medium uppercase tracking-widest2 text-gray-600">
          {t('contact.phoneLabel')}
        </label>
        <input
          id="booking-phone"
          type="tel"
          value={form.phone}
          onChange={(event) => update('phone', event.target.value)}
          placeholder={t('contact.phonePlaceholder')}
          className={inputClass}
          autoComplete="tel"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">Numéro invalide</p>}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full rounded-lg sm:w-auto disabled:opacity-60">
        {status === 'sending'
          ? t('common.sending')
          : t(spaTreatment ? 'booking.requestTreatmentButton' : 'booking.confirmButton')}
      </button>
      {!spaTreatment && (
        <p className="text-sm text-gray-500">{t('booking.confirmationNotice')}</p>
      )}

      {status === 'success' && (
        <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 px-4 py-3 rounded text-sm">
          <CheckCircle size={18} /> {
            spaTreatment
              ? t('booking.spaSuccessMessage', { treatment: spaTreatment.name })
              : t('booking.successMessage')
          }
        </div>
      )}
      {status === 'error' && (
        <div role="alert"
          className="flex items-start gap-2 text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{reason || t('booking.errorMessage')}</span>
        </div>
      )}
    </form>
  )
}