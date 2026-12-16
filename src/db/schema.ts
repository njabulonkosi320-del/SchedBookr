import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  ownerName: text('owner_name').notNull().default('Thabo Mokoena'),
  phone: text('phone').notNull().default('+27 82 419 0011'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const businesses = pgTable('businesses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull().default('Kloof Street Grooming'),
  location: text('location').notNull().default('88 Kloof St, Gardens · Cape Town'),
  bio: text('bio')
    .notNull()
    .default('Precision fades, beard grooming, and wellness in the heart of Cape Town.'),
  instructions: text('instructions')
    .notNull()
    .default('Please arrive 5 minutes before your appointment.'),
  isLive: boolean('is_live').notNull().default(true),
  country: text('country').notNull().default('ZA'),
  currency: text('currency').notNull().default('ZAR'),
  timezone: text('timezone').notNull().default('Africa/Johannesburg (SAST)'),
  slotIntervalMin: integer('slot_interval_min').notNull().default(30),
  bufferMin: integer('buffer_min').notNull().default(10),
  minNoticeHours: integer('min_notice_hours').notNull().default(2),
  notifySmsConfirm: boolean('notify_sms_confirm').notNull().default(true),
  notifyReminder24h: boolean('notify_reminder_24h').notNull().default(true),
  notifyEmailAlert: boolean('notify_email_alert').notNull().default(true),
  planTier: text('plan_tier').notNull().default('Pro'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  businessId: integer('business_id')
    .references(() => businesses.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  category: text('category').notNull().default('Grooming'),
  description: text('description').notNull().default(''),
  durationMin: integer('duration_min').notNull().default(45),
  priceZar: integer('price_zar').notNull().default(350),
  status: text('status').notNull().default('active'), // 'active' | 'paused'
  createdAt: timestamp('created_at').defaultNow(),
});

export const weeklyHours = pgTable('weekly_hours', {
  id: serial('id').primaryKey(),
  businessId: integer('business_id')
    .references(() => businesses.id, { onDelete: 'cascade' })
    .notNull(),
  dayOfWeek: integer('day_of_week').notNull(), // 0 = Sunday .. 6 = Saturday
  isOpen: boolean('is_open').notNull().default(true),
  openTime: text('open_time').notNull().default('08:30'),
  closeTime: text('close_time').notNull().default('17:30'),
  breakStart: text('break_start'),
  breakEnd: text('break_end'),
});

export const blockedDates = pgTable('blocked_dates', {
  id: serial('id').primaryKey(),
  businessId: integer('business_id')
    .references(() => businesses.id, { onDelete: 'cascade' })
    .notNull(),
  date: text('date').notNull(), // YYYY-MM-DD
  reason: text('reason').notNull().default('Closed'),
});

export const appointments = pgTable('appointments', {
  id: serial('id').primaryKey(),
  businessId: integer('business_id')
    .references(() => businesses.id, { onDelete: 'cascade' })
    .notNull(),
  serviceId: integer('service_id').references(() => services.id, { onDelete: 'set null' }),
  serviceName: text('service_name').notNull(),
  durationMin: integer('duration_min').notNull(),
  priceZar: integer('price_zar').notNull(),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  notes: text('notes').notNull().default(''),
  date: text('date').notNull(), // YYYY-MM-DD
  startTime: text('start_time').notNull(), // HH:MM
  status: text('status').notNull().default('confirmed'), // 'confirmed' | 'upcoming' | 'completed' | 'cancelled'
  createdAt: timestamp('created_at').defaultNow(),
});

export const usersRelations = relations(users, ({ one }) => ({
  business: one(businesses, {
    fields: [users.id],
    references: [businesses.userId],
  }),
}));

export const businessesRelations = relations(businesses, ({ one, many }) => ({
  owner: one(users, {
    fields: [businesses.userId],
    references: [users.id],
  }),
  services: many(services),
  weeklyHours: many(weeklyHours),
  blockedDates: many(blockedDates),
  appointments: many(appointments),
}));

export const servicesRelations = relations(services, ({ one }) => ({
  business: one(businesses, {
    fields: [services.businessId],
    references: [businesses.id],
  }),
}));

export const weeklyHoursRelations = relations(weeklyHours, ({ one }) => ({
  business: one(businesses, {
    fields: [weeklyHours.businessId],
    references: [businesses.id],
  }),
}));

export const blockedDatesRelations = relations(blockedDates, ({ one }) => ({
  business: one(businesses, {
    fields: [blockedDates.businessId],
    references: [businesses.id],
  }),
}));

export const appointmentsRelations = relations(appointments, ({ one }) => ({
  business: one(businesses, {
    fields: [appointments.businessId],
    references: [businesses.id],
  }),
  service: one(services, {
    fields: [appointments.serviceId],
    references: [services.id],
  }),
}));
