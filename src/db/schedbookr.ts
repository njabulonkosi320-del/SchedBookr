import { and, asc, desc, eq, ne } from 'drizzle-orm';
import { db } from './index.ts';
import {
  appointments,
  blockedDates,
  businesses,
  services,
  users,
  weeklyHours,
} from './schema.ts';

export const DEFAULT_SERVICES = [
  {
    name: 'Signature Fade & Beard',
    category: 'Grooming',
    description: 'Precision skin or taper fade with hot towel beard sculpt and razor line-up.',
    durationMin: 45,
    priceZar: 350,
    status: 'active',
  },
  {
    name: 'Cut & Styling',
    category: 'Hair',
    description: 'Tailored scissor and clipper cut, invigorating wash, and blow-dry finish.',
    durationMin: 60,
    priceZar: 450,
    status: 'active',
  },
  {
    name: 'Gel Manicure',
    category: 'Nails',
    description: 'Cuticle care, nail shaping, and long-wear soak-off gel polish finish.',
    durationMin: 45,
    priceZar: 320,
    status: 'active',
  },
  {
    name: 'Beard Trim & Hot Towel',
    category: 'Grooming',
    description: 'Clean beard shaping, essential-oil steam towel, and conditioning balm.',
    durationMin: 30,
    priceZar: 220,
    status: 'active',
  },
  {
    name: 'Deep Tissue Massage',
    category: 'Wellness',
    description: 'Targeted upper-back, neck, and shoulder tension release treatment.',
    durationMin: 60,
    priceZar: 550,
    status: 'active',
  },
  {
    name: 'Express Kids Cut',
    category: 'Hair',
    description: 'Gentle clipper or scissor trim for ages 12 and under. Hidden from booking page while paused.',
    durationMin: 25,
    priceZar: 180,
    status: 'paused',
  },
];

// dayOfWeek: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
export const DEFAULT_WEEKLY_HOURS = [
  { dayOfWeek: 1, isOpen: true, openTime: '08:30', closeTime: '17:30', breakStart: '13:00', breakEnd: '13:30' },
  { dayOfWeek: 2, isOpen: true, openTime: '08:30', closeTime: '17:30', breakStart: '13:00', breakEnd: '13:30' },
  { dayOfWeek: 3, isOpen: true, openTime: '08:30', closeTime: '17:30', breakStart: '13:00', breakEnd: '13:30' },
  { dayOfWeek: 4, isOpen: true, openTime: '08:30', closeTime: '18:00', breakStart: '13:00', breakEnd: '13:30' },
  { dayOfWeek: 5, isOpen: true, openTime: '08:30', closeTime: '18:00', breakStart: '13:00', breakEnd: '13:30' },
  { dayOfWeek: 6, isOpen: true, openTime: '09:00', closeTime: '14:00', breakStart: null, breakEnd: null },
  { dayOfWeek: 0, isOpen: false, openTime: '09:00', closeTime: '13:00', breakStart: null, breakEnd: null },
];

export const DEFAULT_BLOCKED_DATES = [
  { date: '2026-12-16', reason: 'Day of Reconciliation · Closed' },
  { date: '2026-12-25', reason: 'Christmas Day · Closed' },
  { date: '2027-01-01', reason: "New Year's Day · Closed" },
];

export const DEFAULT_APPOINTMENTS = [
  {
    serviceName: 'Signature Fade & Beard',
    durationMin: 45,
    priceZar: 350,
    customerName: 'Lindiwe Mokoena',
    customerPhone: '+27 82 419 3042',
    notes: '',
    date: '2026-12-15',
    startTime: '09:30',
    status: 'confirmed',
  },
  {
    serviceName: 'Cut & Styling',
    durationMin: 60,
    priceZar: 450,
    customerName: 'Pieter van der Merwe',
    customerPhone: '+27 83 712 8891',
    notes: '',
    date: '2026-12-15',
    startTime: '11:00',
    status: 'confirmed',
  },
  {
    serviceName: 'Gel Manicure',
    durationMin: 45,
    priceZar: 320,
    customerName: 'Zanele Khumalo',
    customerPhone: '+27 72 540 1198',
    notes: '',
    date: '2026-12-15',
    startTime: '13:30',
    status: 'confirmed',
  },
  {
    serviceName: 'Beard Trim & Hot Towel',
    durationMin: 30,
    priceZar: 220,
    customerName: 'Sipho Ndlovu',
    customerPhone: '+27 79 301 6645',
    notes: '',
    date: '2026-12-15',
    startTime: '15:00',
    status: 'upcoming',
  },
  {
    serviceName: 'Deep Tissue Massage',
    durationMin: 60,
    priceZar: 550,
    customerName: 'Nomsa Dlamini',
    customerPhone: '+27 84 920 4412',
    notes: '',
    date: '2026-12-16',
    startTime: '10:00',
    status: 'upcoming',
  },
  {
    serviceName: 'Signature Fade & Beard',
    durationMin: 45,
    priceZar: 350,
    customerName: 'Kagiso Molefe',
    customerPhone: '+27 76 118 9034',
    notes: '',
    date: '2026-12-17',
    startTime: '14:30',
    status: 'upcoming',
  },
  {
    serviceName: 'Cut & Styling',
    durationMin: 60,
    priceZar: 450,
    customerName: 'Annelize Botha',
    customerPhone: '+27 82 655 7720',
    notes: '',
    date: '2026-12-18',
    startTime: '09:00',
    status: 'upcoming',
  },
  {
    serviceName: 'Beard Trim & Hot Towel',
    durationMin: 30,
    priceZar: 220,
    customerName: 'Thabiso Nkosi',
    customerPhone: '+27 71 843 2219',
    notes: '',
    date: '2026-12-14',
    startTime: '16:00',
    status: 'completed',
  },
  {
    serviceName: 'Gel Manicure',
    durationMin: 45,
    priceZar: 320,
    customerName: 'Chloé Hendricks',
    customerPhone: '+27 83 409 5510',
    notes: '',
    date: '2026-12-14',
    startTime: '12:30',
    status: 'completed',
  },
  {
    serviceName: 'Signature Fade & Beard',
    durationMin: 45,
    priceZar: 350,
    customerName: 'Bongani Zulu',
    customerPhone: '+27 78 214 9980',
    notes: '',
    date: '2026-12-14',
    startTime: '10:00',
    status: 'cancelled',
  },
];

function wrapDbError(label: string, error: unknown): never {
  console.error(`${label}:`, error);
  throw new Error('Database operation failed. Please try again.', { cause: error });
}

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 28);
  return base || `studio${Math.floor(1000 + Math.random() * 9000)}`;
}

async function seedBusinessChildren(businessId: number) {
  const insertedServices = await db
    .insert(services)
    .values(DEFAULT_SERVICES.map((s) => ({ ...s, businessId })))
    .returning();

  const serviceByName = new Map(insertedServices.map((s) => [s.name, s.id]));

  await db.insert(weeklyHours).values(
    DEFAULT_WEEKLY_HOURS.map((wh) => ({ ...wh, businessId })),
  );

  await db.insert(blockedDates).values(
    DEFAULT_BLOCKED_DATES.map((bd) => ({ ...bd, businessId })),
  );

  await db.insert(appointments).values(
    DEFAULT_APPOINTMENTS.map((a) => ({
      ...a,
      businessId,
      serviceId: serviceByName.get(a.serviceName) ?? null,
    })),
  );
}

export async function ensureShowcaseBusiness(): Promise<typeof businesses.$inferSelect> {
  try {
    const existing = await db
      .select()
      .from(businesses)
      .where(eq(businesses.slug, 'kloofstreet'))
      .limit(1);

    if (existing[0]) {
      return existing[0];
    }

    const showcaseUid = 'showcase-kloofstreet';
    const userRows = await db
      .insert(users)
      .values({
        uid: showcaseUid,
        email: 'thabo@kloofstreetgrooming.co.za',
        ownerName: 'Thabo Mokoena',
        phone: '+27 82 419 0011',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email: 'thabo@kloofstreetgrooming.co.za' },
      })
      .returning();

    const owner = userRows[0];
    const [biz] = await db
      .insert(businesses)
      .values({
        userId: owner.id,
        slug: 'kloofstreet',
        name: 'Kloof Street Grooming',
        location: '88 Kloof St, Gardens · Cape Town',
        bio: 'Precision fades, beard grooming, and wellness in the heart of Cape Town.',
        instructions: 'Please arrive 5 minutes before your appointment.',
        isLive: true,
      })
      .onConflictDoNothing()
      .returning();

    if (biz) {
      await seedBusinessChildren(biz.id);
      return biz;
    }

    const retry = await db
      .select()
      .from(businesses)
      .where(eq(businesses.slug, 'kloofstreet'))
      .limit(1);
    return retry[0];
  } catch (error) {
    wrapDbError('ensureShowcaseBusiness failed', error);
  }
}

export async function getOrCreateOwnerWorkspace(
  uid: string,
  email: string,
  displayName?: string | null,
  requestedBusinessName?: string,
) {
  try {
    const ownerName = displayName?.trim() || 'Thabo Mokoena';
    const [user] = await db
      .insert(users)
      .values({
        uid,
        email,
        ownerName,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email },
      })
      .returning();

    const existingBiz = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, user.id))
      .limit(1);

    if (existingBiz[0]) {
      return { user, business: existingBiz[0] };
    }

    // If showcase business exists and is unclaimed by a real Supabase user, transfer it to the first owner
    const showcaseUsers = await db
      .select()
      .from(users)
      .where(eq(users.uid, 'showcase-kloofstreet'))
      .limit(1);

    if (showcaseUsers[0] && !requestedBusinessName) {
      const showcaseBiz = await db
        .select()
        .from(businesses)
        .where(eq(businesses.userId, showcaseUsers[0].id))
        .limit(1);

      if (showcaseBiz[0]) {
        const [claimed] = await db
          .update(businesses)
          .set({ userId: user.id })
          .where(eq(businesses.id, showcaseBiz[0].id))
          .returning();
        return { user, business: claimed };
      }
    }

    const bizName = requestedBusinessName?.trim() || 'Kloof Street Grooming';
    let candidateSlug = requestedBusinessName ? slugify(bizName) : 'kloofstreet';
    const slugConflict = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.slug, candidateSlug))
      .limit(1);

    if (slugConflict[0]) {
      candidateSlug = `${candidateSlug}-${user.id}`;
    }

    const [createdBiz] = await db
      .insert(businesses)
      .values({
        userId: user.id,
        slug: candidateSlug,
        name: bizName,
      })
      .returning();

    await seedBusinessChildren(createdBiz.id);
    return { user, business: createdBiz };
  } catch (error) {
    wrapDbError('getOrCreateOwnerWorkspace failed', error);
  }
}

export async function getWorkspaceData(uid: string, email: string, displayName?: string | null) {
  try {
    const { user, business } = await getOrCreateOwnerWorkspace(uid, email, displayName);
    const [svcList, hoursList, blockedList, apptList] = await Promise.all([
      db.select().from(services).where(eq(services.businessId, business.id)).orderBy(asc(services.id)),
      db.select().from(weeklyHours).where(eq(weeklyHours.businessId, business.id)).orderBy(asc(weeklyHours.id)),
      db.select().from(blockedDates).where(eq(blockedDates.businessId, business.id)).orderBy(asc(blockedDates.date)),
      db
        .select()
        .from(appointments)
        .where(eq(appointments.businessId, business.id))
        .orderBy(desc(appointments.date), asc(appointments.startTime)),
    ]);

    return {
      user,
      business,
      services: svcList,
      weeklyHours: hoursList,
      blockedDates: blockedList,
      appointments: apptList,
    };
  } catch (error) {
    wrapDbError('getWorkspaceData failed', error);
  }
}

export async function createAppointmentForOwner(
  businessId: number,
  input: {
    customerName: string;
    customerPhone: string;
    serviceId?: number | null;
    serviceName: string;
    durationMin: number;
    priceZar: number;
    date: string;
    startTime: string;
    notes?: string;
    status?: string;
  },
) {
  try {
    const [created] = await db
      .insert(appointments)
      .values({
        businessId,
        serviceId: input.serviceId ?? null,
        serviceName: input.serviceName,
        durationMin: input.durationMin,
        priceZar: input.priceZar,
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        notes: input.notes ?? '',
        date: input.date,
        startTime: input.startTime,
        status: input.status ?? 'confirmed',
      })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('createAppointmentForOwner failed', error);
  }
}

export async function updateAppointmentStatus(
  businessId: number,
  appointmentId: number,
  status: 'confirmed' | 'upcoming' | 'completed' | 'cancelled',
) {
  try {
    const [updated] = await db
      .update(appointments)
      .set({ status })
      .where(and(eq(appointments.id, appointmentId), eq(appointments.businessId, businessId)))
      .returning();
    return updated ?? null;
  } catch (error) {
    wrapDbError('updateAppointmentStatus failed', error);
  }
}

export async function upsertServiceForBusiness(
  businessId: number,
  input: {
    id?: number;
    name: string;
    category: string;
    description: string;
    durationMin: number;
    priceZar: number;
    status?: string;
  },
) {
  try {
    if (input.id) {
      const [updated] = await db
        .update(services)
        .set({
          name: input.name,
          category: input.category,
          description: input.description,
          durationMin: input.durationMin,
          priceZar: input.priceZar,
          ...(input.status ? { status: input.status } : {}),
        })
        .where(and(eq(services.id, input.id), eq(services.businessId, businessId)))
        .returning();
      return updated ?? null;
    }

    const [created] = await db
      .insert(services)
      .values({
        businessId,
        name: input.name,
        category: input.category,
        description: input.description,
        durationMin: input.durationMin,
        priceZar: input.priceZar,
        status: input.status ?? 'active',
      })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('upsertServiceForBusiness failed', error);
  }
}

export async function toggleServiceStatus(
  businessId: number,
  serviceId: number,
  status: 'active' | 'paused',
) {
  try {
    const [updated] = await db
      .update(services)
      .set({ status })
      .where(and(eq(services.id, serviceId), eq(services.businessId, businessId)))
      .returning();
    return updated ?? null;
  } catch (error) {
    wrapDbError('toggleServiceStatus failed', error);
  }
}

export async function saveAvailabilityForBusiness(
  businessId: number,
  input: {
    slotIntervalMin: number;
    bufferMin: number;
    minNoticeHours: number;
    hours: Array<{
      dayOfWeek: number;
      isOpen: boolean;
      openTime: string;
      closeTime: string;
      breakStart?: string | null;
      breakEnd?: string | null;
    }>;
  },
) {
  try {
    await db
      .update(businesses)
      .set({
        slotIntervalMin: input.slotIntervalMin,
        bufferMin: input.bufferMin,
        minNoticeHours: input.minNoticeHours,
      })
      .where(eq(businesses.id, businessId));

    await db.delete(weeklyHours).where(eq(weeklyHours.businessId, businessId));
    if (input.hours.length > 0) {
      await db.insert(weeklyHours).values(
        input.hours.map((h) => ({
          businessId,
          dayOfWeek: h.dayOfWeek,
          isOpen: h.isOpen,
          openTime: h.openTime,
          closeTime: h.closeTime,
          breakStart: h.breakStart ?? null,
          breakEnd: h.breakEnd ?? null,
        })),
      );
    }

    return await db
      .select()
      .from(weeklyHours)
      .where(eq(weeklyHours.businessId, businessId))
      .orderBy(asc(weeklyHours.id));
  } catch (error) {
    wrapDbError('saveAvailabilityForBusiness failed', error);
  }
}

export async function addBlockedDate(businessId: number, date: string, reason: string) {
  try {
    const [created] = await db
      .insert(blockedDates)
      .values({ businessId, date, reason: reason || 'Closed' })
      .returning();
    return created;
  } catch (error) {
    wrapDbError('addBlockedDate failed', error);
  }
}

export async function removeBlockedDate(businessId: number, blockedDateId: number) {
  try {
    await db
      .delete(blockedDates)
      .where(and(eq(blockedDates.id, blockedDateId), eq(blockedDates.businessId, businessId)));
  } catch (error) {
    wrapDbError('removeBlockedDate failed', error);
  }
}

export async function updateBookingPageConfig(
  businessId: number,
  input: {
    slug: string;
    name: string;
    location: string;
    bio: string;
    instructions: string;
    isLive: boolean;
  },
) {
  try {
    const cleanSlug = slugify(input.slug);
    const conflict = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(and(eq(businesses.slug, cleanSlug), ne(businesses.id, businessId)))
      .limit(1);

    if (conflict[0]) {
      return { error: 'That booking link is already taken.' as const };
    }

    const [updated] = await db
      .update(businesses)
      .set({
        slug: cleanSlug,
        name: input.name,
        location: input.location,
        bio: input.bio,
        instructions: input.instructions,
        isLive: input.isLive,
      })
      .where(eq(businesses.id, businessId))
      .returning();

    return { business: updated };
  } catch (error) {
    wrapDbError('updateBookingPageConfig failed', error);
  }
}

export async function updateOwnerAndSettings(
  userId: number,
  businessId: number,
  input: {
    ownerName: string;
    phone: string;
    country: string;
    currency: string;
    timezone: string;
    notifySmsConfirm: boolean;
    notifyReminder24h: boolean;
    notifyEmailAlert: boolean;
  },
) {
  try {
    const [updatedUser] = await db
      .update(users)
      .set({ ownerName: input.ownerName, phone: input.phone })
      .where(eq(users.id, userId))
      .returning();

    const [updatedBusiness] = await db
      .update(businesses)
      .set({
        country: input.country,
        currency: input.currency,
        timezone: input.timezone,
        notifySmsConfirm: input.notifySmsConfirm,
        notifyReminder24h: input.notifyReminder24h,
        notifyEmailAlert: input.notifyEmailAlert,
      })
      .where(eq(businesses.id, businessId))
      .returning();

    return { user: updatedUser, business: updatedBusiness };
  } catch (error) {
    wrapDbError('updateOwnerAndSettings failed', error);
  }
}

export async function deleteOwnerAccount(userId: number) {
  try {
    await db.delete(users).where(eq(users.id, userId));
  } catch (error) {
    wrapDbError('deleteOwnerAccount failed', error);
  }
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

export function computeAvailableSlots(params: {
  date: string;
  durationMin: number;
  slotIntervalMin: number;
  bufferMin: number;
  hours: Array<{
    dayOfWeek: number;
    isOpen: boolean;
    openTime: string;
    closeTime: string;
    breakStart: string | null;
    breakEnd: string | null;
  }>;
  blockedDates: Array<{ date: string; reason: string }>;
  existingAppointments: Array<{ date: string; startTime: string; durationMin: number; status: string }>;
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

  const activeAppts = params.existingAppointments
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
      if (t < breakEndMin && slotEnd > breakStartMin) {
        continue;
      }
    }

    const overlapsAppt = activeAppts.some((a) => t < a.end && slotEnd + (params.bufferMin || 0) > a.start);
    if (overlapsAppt) {
      continue;
    }

    slots.push(toHHMM(t));
  }

  return { isBlocked: false, reason: null, slots };
}

export async function getPublicBookingBundle(slug: string) {
  try {
    if (slug === 'kloofstreet') {
      await ensureShowcaseBusiness();
    }

    const bizRows = await db
      .select()
      .from(businesses)
      .where(eq(businesses.slug, slug))
      .limit(1);

    const biz = bizRows[0];
    if (!biz) {
      return null;
    }

    const [svcList, hoursList, blockedList, apptList] = await Promise.all([
      db
        .select()
        .from(services)
        .where(and(eq(services.businessId, biz.id), eq(services.status, 'active')))
        .orderBy(asc(services.id)),
      db.select().from(weeklyHours).where(eq(weeklyHours.businessId, biz.id)),
      db.select().from(blockedDates).where(eq(blockedDates.businessId, biz.id)),
      db
        .select({
          date: appointments.date,
          startTime: appointments.startTime,
          durationMin: appointments.durationMin,
          status: appointments.status,
        })
        .from(appointments)
        .where(eq(appointments.businessId, biz.id)),
    ]);

    return {
      business: {
        id: biz.id,
        slug: biz.slug,
        name: biz.name,
        location: biz.location,
        bio: biz.bio,
        instructions: biz.instructions,
        isLive: biz.isLive,
        currency: biz.currency,
        timezone: biz.timezone,
        slotIntervalMin: biz.slotIntervalMin,
        bufferMin: biz.bufferMin,
      },
      services: svcList,
      weeklyHours: hoursList,
      blockedDates: blockedList,
      bookedWindows: apptList.filter((a) => a.status !== 'cancelled'),
    };
  } catch (error) {
    wrapDbError('getPublicBookingBundle failed', error);
  }
}

export async function createPublicBooking(
  slug: string,
  input: {
    serviceId: number;
    date: string;
    startTime: string;
    customerName: string;
    customerPhone: string;
    notes?: string;
  },
) {
  try {
    const bundle = await getPublicBookingBundle(slug);
    if (!bundle || !bundle.business.isLive) {
      return { status: 404 as const, error: 'Booking page is not currently available.' };
    }

    const svc = bundle.services.find((s) => s.id === input.serviceId);
    if (!svc) {
      return { status: 400 as const, error: 'Selected service is unavailable.' };
    }

    const availability = computeAvailableSlots({
      date: input.date,
      durationMin: svc.durationMin,
      slotIntervalMin: bundle.business.slotIntervalMin,
      bufferMin: bundle.business.bufferMin,
      hours: bundle.weeklyHours,
      blockedDates: bundle.blockedDates,
      existingAppointments: bundle.bookedWindows,
    });

    if (availability.isBlocked || !availability.slots.includes(input.startTime)) {
      return {
        status: 409 as const,
        error: 'That time slot is no longer available. Please pick another time.',
      };
    }

    const [created] = await db
      .insert(appointments)
      .values({
        businessId: bundle.business.id,
        serviceId: svc.id,
        serviceName: svc.name,
        durationMin: svc.durationMin,
        priceZar: svc.priceZar,
        customerName: input.customerName.trim(),
        customerPhone: input.customerPhone.trim(),
        notes: (input.notes ?? '').trim(),
        date: input.date,
        startTime: input.startTime,
        status: 'confirmed',
      })
      .returning();

    return { status: 201 as const, appointment: created };
  } catch (error) {
    wrapDbError('createPublicBooking failed', error);
  }
}
