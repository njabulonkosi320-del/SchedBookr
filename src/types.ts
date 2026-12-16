export interface OwnerUser {
  id: number;
  uid: string;
  email: string;
  ownerName: string;
  phone: string;
}

export interface Business {
  id: number;
  userId?: number;
  slug: string;
  name: string;
  location: string;
  bio: string;
  instructions: string;
  isLive: boolean;
  country?: string;
  currency: string;
  timezone: string;
  slotIntervalMin: number;
  bufferMin: number;
  minNoticeHours?: number;
  notifySmsConfirm?: boolean;
  notifyReminder24h?: boolean;
  notifyEmailAlert?: boolean;
  planTier?: string;
}

export interface ServiceItem {
  id: number;
  businessId: number;
  name: string;
  category: string;
  description: string;
  durationMin: number;
  priceZar: number;
  status: 'active' | 'paused';
}

export interface WeeklyHour {
  id?: number;
  businessId?: number;
  dayOfWeek: number; // 0 = Sun .. 6 = Sat
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  breakStart: string | null;
  breakEnd: string | null;
}

export interface BlockedDateItem {
  id: number;
  businessId: number;
  date: string; // YYYY-MM-DD
  reason: string;
}

export type AppointmentStatus = 'confirmed' | 'upcoming' | 'completed' | 'cancelled';

export interface AppointmentItem {
  id: number;
  businessId: number;
  serviceId: number | null;
  serviceName: string;
  durationMin: number;
  priceZar: number;
  customerName: string;
  customerPhone: string;
  notes: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  status: AppointmentStatus;
}

export interface WorkspaceData {
  user: OwnerUser;
  business: Business;
  services: ServiceItem[];
  weeklyHours: WeeklyHour[];
  blockedDates: BlockedDateItem[];
  appointments: AppointmentItem[];
}

export interface PublicBookingBundle {
  business: Business;
  services: ServiceItem[];
  weeklyHours: WeeklyHour[];
  blockedDates: BlockedDateItem[];
  bookedWindows: Array<{
    date: string;
    startTime: string;
    durationMin: number;
    status: string;
  }>;
}

export type CurrencyCode = 'ZAR' | 'USD' | 'GBP' | 'NAD' | 'BWP';

export function formatPrice(priceZar: number, currency: string = 'ZAR'): string {
  switch (currency) {
    case 'USD':
    case '$':
      return `$${Math.round(priceZar * 0.055)}`;
    case 'GBP':
    case '£':
      return `£${Math.round(priceZar * 0.043)}`;
    case 'NAD':
    case 'N$':
      return `N$${priceZar}`;
    case 'BWP':
    case 'P':
      return `P${Math.round(priceZar * 0.74)}`;
    case 'ZAR':
    case 'R':
    default:
      return `R${priceZar}`;
  }
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatDateShort(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${weekdays[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2, '0')} ${months[d.getUTCMonth()]}`;
}

export function formatDateWithYear(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return `${formatDateShort(isoDate)} ${d.getUTCFullYear()}`;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function toHHMM(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function computeOpenSlotsForDay(params: {
  date: string;
  durationMin: number;
  slotIntervalMin: number;
  bufferMin: number;
  hours: WeeklyHour[];
  blockedDates: BlockedDateItem[];
  bookedWindows: Array<{ date: string; startTime: string; durationMin: number; status: string }>;
}): { isBlocked: boolean; reason: string | null; slots: string[] } {
  const blocked = params.blockedDates.find((b) => b.date === params.date);
  if (blocked) {
    return { isBlocked: true, reason: blocked.reason, slots: [] };
  }

  const parsedDate = new Date(`${params.date}T12:00:00Z`);
  const dayOfWeek = parsedDate.getUTCDay();
  const dayRule = params.hours.find((h) => h.dayOfWeek === dayOfWeek);

  if (!dayRule || !dayRule.isOpen) {
    return { isBlocked: true, reason: 'Closed on this day', slots: [] };
  }

  const openMin = toMinutes(dayRule.openTime);
  const closeMin = toMinutes(dayRule.closeTime);
  const breakStartMin = dayRule.breakStart ? toMinutes(dayRule.breakStart) : null;
  const breakEndMin = dayRule.breakEnd ? toMinutes(dayRule.breakEnd) : null;
  const step = Math.max(15, params.slotIntervalMin || 30);

  const activeAppts = params.bookedWindows
    .filter((a) => a.date === params.date && a.status !== 'cancelled')
    .map((a) => {
      const start = toMinutes(a.startTime);
      return {
        start,
        end: start + a.durationMin + (params.bufferMin || 0),
      };
    });

  const slots: string[] = [];
  for (let t = openMin; t + params.durationMin <= closeMin; t += step) {
    const slotEnd = t + params.durationMin;
    if (breakStartMin !== null && breakEndMin !== null) {
      if (t < breakEndMin && slotEnd > breakStartMin) continue;
    }
    const overlaps = activeAppts.some((a) => t < a.end && slotEnd + (params.bufferMin || 0) > a.start);
    if (overlaps) continue;
    slots.push(toHHMM(t));
  }

  return { isBlocked: false, reason: null, slots };
}
