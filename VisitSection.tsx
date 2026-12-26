import { useMemo, useState } from 'react';
import { MapPin, Phone, Clock, Calendar, ExternalLink, Info } from 'lucide-react';
import {
  BREAKFAST_HOURS,
  CAFE_INFO,
  GOOGLE_MAPS_HOURS,
  PRINTED_MENU_HOURS,
} from '../data/cafeData';
import { getCafeLiveStatus } from '../utils/hours';
import { useReveal } from '../hooks/useReveal';

type ScheduleTab = 'google' | 'breakfast' | 'printed';

const SCHEDULE_TABS: Array<{ id: ScheduleTab; label: string }> = [
  { id: 'google', label: 'Google Maps' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'printed', label: 'Printed Menu' },
];

export function VisitSection() {
  const [activeTab, setActiveTab] = useState<ScheduleTab>('google');
  const { ref, isVisible } = useReveal();

  const liveStatus = useMemo(
    () => getCafeLiveStatus(GOOGLE_MAPS_HOURS, CAFE_INFO.timeZone),
    []
  );

  const scheduleRows =
    activeTab === 'google'
      ? GOOGLE_MAPS_HOURS
      : activeTab === 'breakfast'
        ? BREAKFAST_HOURS
        : PRINTED_MENU_HOURS;

  const scheduleFootnote =
    activeTab === 'google'
      ? 'Primary hours currently listed on Google Maps. Tuesday is marked closed.'
      : activeTab === 'breakfast'
        ? 'Breakfast service hours listed separately on Google Maps.'
        : 'Split-service hours from Bel-ami’s Jan 2025 printed menu card (Wednesday off).';

  return (
    <section id="visit" className="py-20 sm:py-28 bg-[#FAF6EE]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A8543F] font-medium mb-3">
            Opening Hours &amp; Location
          </span>
          <h2 className="text-[2.3rem] sm:text-[3rem] leading-[1.08] text-[#2B211A]">
            Visit Us in <em className="italic text-[#465B3A]">White Town</em>
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.68] text-[#5C4E42]">
            Find us on the first floor above the red doorway on La Bourdonnais Street, in the heart
            of Puducherry’s historic French Quarter.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Address + Opening Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address & Quick Actions Card */}
            <div className="bg-[#F2ECE0] border border-[#DDD3C2] rounded-[10px] p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#465B3A] text-[#FAF6EE] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-[1.4rem] text-[#2B211A] leading-tight">
                    {CAFE_INFO.brandName}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#3F342C]">
                    {CAFE_INFO.address.street}
                    <br />
                    {CAFE_INFO.address.neighborhood}, {CAFE_INFO.address.city},{' '}
                    {CAFE_INFO.address.postalCode}
                  </p>
                  <p className="mt-2 text-[12px] text-[#5C4E42]">
                    {CAFE_INFO.address.floorNote} · Plus Code:{' '}
                    <span className="font-medium text-[#3F342C]">{CAFE_INFO.address.plusCode}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#DDD3C2] flex items-center gap-3 text-[14px]">
                <Phone className="w-4 h-4 text-[#465B3A] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                  className="font-medium text-[#2B211A] hover:text-[#465B3A] transition-colors"
                >
                  {CAFE_INFO.contact.phoneDisplay}
                </a>
                <span className="text-[12px] text-[#7A6A5D]">({CAFE_INFO.contact.phoneLocal})</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#465B3A] text-[#FAF6EE] text-[13px] font-medium hover:bg-[#34462A] transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={CAFE_INFO.links.reserveTable}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#2B211A]/25 bg-[#FAF6EE] text-[#2B211A] text-[13px] font-medium hover:border-[#465B3A] transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Reserve a Table
                </a>
              </div>
              <p className="mt-3 text-[11.5px] text-[#5C4E42] text-center">
                Reservations available via {CAFE_INFO.reservationPartners.join(' · ')}
              </p>
            </div>

            {/* Opening Hours Card */}
            <div
              id="hours"
              className="bg-[#FAF6EE] border border-[#DDD3C2] rounded-[10px] p-6 sm:p-7 shadow-[0_12px_30px_rgba(43,33,26,0.04)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4.5 h-4.5 text-[#465B3A]" aria-hidden="true" />
                  <h3 className="font-serif text-[1.45rem] text-[#2B211A]">Opening Hours</h3>
                </div>

                {/* Live IST status badge */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium ${
                    liveStatus.isOpen
                      ? 'bg-[#E6ECE1] text-[#34462A]'
                      : 'bg-[#F3E4DE] text-[#8C4130]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      liveStatus.isOpen ? 'bg-[#465B3A] animate-pulse' : 'bg-[#A8543F]'
                    }`}
                    aria-hidden="true"
                  />
                  {liveStatus.label}
                </span>
              </div>

              <p className="text-[12.5px] text-[#5C4E42] mb-4">
                {liveStatus.detail} · Local Pondicherry time: {liveStatus.currentTimeFormatted} IST
              </p>

              {/* Schedule switcher */}
              <div
                role="tablist"
                aria-label="Schedule source"
                className="flex items-center gap-1.5 p-1 rounded-full bg-[#F2ECE0] border border-[#DDD3C2]/80 mb-5"
              >
                {SCHEDULE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-2.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#FAF6EE] text-[#2B211A] shadow-xs'
                        : 'text-[#5C4E42] hover:text-[#2B211A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Weekly rows */}
              <dl className="divide-y divide-[#EAE1D2] text-[13.5px]">
                {scheduleRows.map((row) => {
                  const isToday = row.dayIndex === liveStatus.todayIndex;
                  const isClosed = row.ranges.length === 0;
                  return (
                    <div
                      key={row.day}
                      className={`py-2.5 flex items-baseline justify-between gap-4 ${
                        isToday ? 'font-semibold text-[#2B211A]' : 'text-[#4C3F35]'
                      }`}
                    >
                      <dt className="flex items-center gap-2 shrink-0">
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="text-[10px] uppercase tracking-[0.1em] px-1.5 py-0.5 rounded bg-[#E6ECE1] text-[#34462A] font-medium">
                            Today
                          </span>
                        )}
                      </dt>
                      <dd className="text-right">
                        <span className={isClosed ? 'text-[#A8543F]' : ''}>{row.label}</span>
                        {row.note && (
                          <span className="block text-[11px] font-normal text-[#7A6A5D]">
                            {row.note}
                          </span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-4 text-[12px] text-[#5C4E42]">{scheduleFootnote}</p>

              <div className="mt-4 p-3 rounded-[6px] bg-[#F2ECE0]/85 border border-[#DDD3C2]/80 flex items-start gap-2.5 text-[11.5px] leading-[1.55] text-[#5C4E42]">
                <Info className="w-4 h-4 text-[#A8543F] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Hours differ slightly between Google Maps and the Jan 2025 printed menu, and
                  holiday hours may vary. Please call{' '}
                  <a
                    href={`tel:${CAFE_INFO.contact.phoneRaw}`}
                    className="underline text-[#2B211A]"
                  >
                    {CAFE_INFO.contact.phoneDisplay}
                  </a>{' '}
                  to confirm before visiting.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Responsive Google Map */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-[10px] border border-[#DDD3C2] bg-[#E8DFCE] shadow-[0_16px_42px_rgba(43,33,26,0.08)] h-[320px] sm:h-[420px] lg:h-[640px]">
              <iframe
                title="Bel-ami Franco-Pondicherrian Café location on Google Maps"
                src={CAFE_INFO.links.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-[12.5px] text-[#5C4E42]">
              <span>
                Coordinates: {CAFE_INFO.coordinates.lat}, {CAFE_INFO.coordinates.lng} ·{' '}
                {CAFE_INFO.priceRangeNote}
              </span>
              <a
                href={CAFE_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#465B3A] hover:text-[#2B211A] underline underline-offset-4"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
