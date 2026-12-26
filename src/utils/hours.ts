import type { DaySchedule } from '../data/cafeData';

interface LiveStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  todayIndex: number;
  currentTimeFormatted: string;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function format12Hour(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}:00 ${period}` : `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Computes current live Open Now / Closed status using Asia/Kolkata (IST) local time.
 */
export function getCafeLiveStatus(schedule: DaySchedule[], timeZone = 'Asia/Kolkata'): LiveStatus {
  const now = new Date();
  const weekdayStr = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
  }).format(now);

  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(timeParts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
  const minute = Number(timeParts.find((p) => p.type === 'minute')?.value ?? 0);
  const currentMins = hour * 60 + minute;

  const currentTimeFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const dayMap: Record<string, number> = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };
  const todayIndex = dayMap[weekdayStr] ?? 0;

  const todaySchedule = schedule.find((s) => s.dayIndex === todayIndex);

  if (todaySchedule) {
    for (const range of todaySchedule.ranges) {
      const openM = toMinutes(range.open);
      const closeM = toMinutes(range.close);
      if (currentMins >= openM && currentMins < closeM) {
        return {
          isOpen: true,
          label: 'Open Now',
          detail: `Until ${format12Hour(range.close)} IST`,
          todayIndex,
          currentTimeFormatted,
        };
      }
    }

    // Check if opening later today
    const upcomingToday = todaySchedule.ranges.find((r) => toMinutes(r.open) > currentMins);
    if (upcomingToday) {
      return {
        isOpen: false,
        label: 'Closed Now',
        detail: `Opens today at ${format12Hour(upcomingToday.open)} IST`,
        todayIndex,
        currentTimeFormatted,
      };
    }
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (todayIndex + offset) % 7;
    const nextDay = schedule.find((s) => s.dayIndex === nextIdx);
    if (nextDay && nextDay.ranges.length > 0) {
      const prefix = offset === 1 ? 'Tomorrow' : nextDay.day;
      return {
        isOpen: false,
        label: 'Closed Now',
        detail: `Opens ${prefix} at ${format12Hour(nextDay.ranges[0].open)} IST`,
        todayIndex,
        currentTimeFormatted,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Hours vary',
    detail: 'Call to confirm today’s hours',
    todayIndex,
    currentTimeFormatted,
  };
}
