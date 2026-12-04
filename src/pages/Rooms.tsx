import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import RoomCard from '@/components/RoomCard'
import ImageGallery from '@/components/ImageGallery'
import { roomsGalleryImages } from '../data/roomsGallery'
import { rooms as localRooms } from '../data/rooms'
import { api } from '@/utils/api'
import type { Room } from '@/types'

export default function Rooms() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const [availability, setAvailability] = useState<Record<string, { availableRooms: number; available: boolean }>>({})
  const rooms = localRooms
  const checkIn = searchParams.get('checkIn')
  const checkOut = searchParams.get('checkOut')
  const requestedRooms = searchParams.get('rooms')
  const english = i18n.resolvedLanguage?.startsWith('en')
  const localRoomImages = new Map(localRooms.map((room) => [room.translationKey, room.images[0]]))

  /** Vue et literie proviennent des traductions locales du frontend. */
  const detail = (room: Room, field: 'view' | 'bedType') => {
    const saved = english ? room[`${field}En` as const] : room[field]
    if (saved) return saved
    return t(`roomsData.${room.translationKey}.${field}`, { defaultValue: '' }) || '—'
  }

  /**
   * Un seul appel pour toutes les chambres : le calendrier renvoie les unités
   * libres par nuit, et la disponibilité d'un séjour est celle de sa pire nuit.
   * On interrogeait auparavant l'API une fois par chambre.
   */
  useEffect(() => {
    if (!checkIn || !checkOut) {
      setAvailability({})
      return
    }

    const startDate = checkIn
    const endDate = checkOut
    let active = true
    const requestedCount = Number(requestedRooms)
    const roomCount = Number.isFinite(requestedCount) && requestedCount > 0 ? requestedCount : 1

    async function fetchAvailability() {
      const response = await api.getAvailabilityCalendar(startDate, endDate)
      if (!active || response.error || !response.data) return

      const next: Record<string, { availableRooms: number; available: boolean }> = {}
      for (const room of response.data) {
        const free = room.days.length === 0 ? 0 : Math.min(...room.days.map((day) => day.free))
        // Les cartes sont identifiées par le slug : c'est ce que l'API publique
        // expose comme `id` d'une chambre.
        next[room.slug] = { availableRooms: free, available: free >= roomCount }
      }
      setAvailability(next)
    }

    fetchAvailability()
    return () => {
      active = false
    }
  }, [checkIn, checkOut, requestedRooms])

  return (
    <>
      <PageHero
        image="/images/6.jpg"
        title={t('rooms.heroTitle')}
        subtitle={t('rooms.heroSubtitle')}
        expanded
      />

      {/* Intro */}
      <AnimatedSection className="container-luxe pb-8 pt-14 md:pb-10 md:pt-20">
        <div className="mx-auto max-w-5xl rounded-2xl border border-gold-500/15 bg-cream/40 px-6 py-8 sm:px-10 md:py-10">
          <div aria-hidden="true" className="mx-auto mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <SectionHeading eyebrow={t('common.ourStory')} title={t('rooms.introTitle')} text={t('rooms.introText')} />
        </div>
      </AnimatedSection>

      {/* Amenities */}
      <section className="bg-cream py-12 md:py-14">
        <div className="container-luxe">
          <div aria-hidden="true" className="mx-auto mb-4 h-1 w-12 rounded-full bg-gold-500" />
          <h3 className="mb-8 text-center font-serif text-2xl text-charcoal">{t('rooms.amenitiesTitle')}</h3>
          <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(t('rooms.amenities', { returnObjects: true }) as string[]).map((item) => (
              <li key={item} className="flex min-h-16 items-center gap-3 rounded-xl border border-gold-500/10 bg-white px-4 py-3 text-sm text-charcoal shadow-sm transition-colors hover:border-gold-500/30">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-gold-600">
                  <Check size={16} aria-hidden="true" />
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Room cards grid */}
      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('rooms.compareTitle')} text={t('rooms.compareText')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {rooms.map((room, idx) => (
            <AnimatedSection key={room.id} delay={idx * 0.08}>
              <RoomCard
                room={room}
                imageOverride={localRoomImages.get(room.translationKey)}
                featured={room.id === 'suite'}
                availability={availability[room.slug]}
              />
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* Comparison table (desktop) */}
      <section className="container-luxe pb-20 hidden lg:block">
        <div className="overflow-x-auto border border-gray-200 rounded-md">
          <table className="w-full text-sm">
            <thead className="bg-charcoal text-white">
              <tr>
                <th className="text-left px-6 py-4 font-serif text-base">&nbsp;</th>
                {rooms.map((r) => (
                  <th key={r.id} className="text-left px-6 py-4 font-serif text-base">
                    {(english ? r.nameEn : r.name) || t(`roomsData.${r.translationKey}.name`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-6 py-4 font-medium text-gray-500">{t('rooms.size')}</td>
                {rooms.map((r) => (
                  <td key={r.id} className="px-6 py-4">{r.size} m²</td>
                ))}
              </tr>
              <tr className="bg-cream/50">
                <td className="px-6 py-4 font-medium text-gray-500">{t('rooms.guests')}</td>
                {rooms.map((r) => (
                  <td key={r.id} className="px-6 py-4">{r.maxGuests}</td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-gray-500">{t('rooms.view')}</td>
                {rooms.map((r) => (
                  <td key={r.id} className="px-6 py-4">{detail(r, 'view')}</td>
                ))}
              </tr>
              <tr className="bg-cream/50">
                <td className="px-6 py-4 font-medium text-gray-500">{t('rooms.bedType')}</td>
                {rooms.map((r) => (
                  <td key={r.id} className="px-6 py-4">{detail(r, 'bedType')}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('rooms.heroTitle')} />
          <div className="mt-14">
            <ImageGallery images={roomsGalleryImages} columns={4} />
          </div>
        </div>
      </section>
    </>
  )
}
