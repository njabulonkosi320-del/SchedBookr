import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  addBlockedDate,
  createAppointmentForOwner,
  createPublicBooking,
  deleteOwnerAccount,
  getOrCreateOwnerWorkspace,
  getPublicBookingBundle,
  getWorkspaceData,
  removeBlockedDate,
  saveAvailabilityForBusiness,
  toggleServiceStatus,
  updateAppointmentStatus,
  updateBookingPageConfig,
  updateOwnerAndSettings,
  upsertServiceForBusiness,
} from './src/db/schedbookr.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { supabaseAdmin } from './src/lib/supabase-server.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Public Booking Endpoints (no customer login required)
app.get('/api/public/:slug', async (req, res) => {
  try {
    const slug = String(req.params.slug || 'kloofstreet').trim().toLowerCase();
    const bundle = await getPublicBookingBundle(slug);
    if (!bundle) {
      res.status(404).json({ error: 'Booking page not found.' });
      return;
    }
    res.json(bundle);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to load booking page';
    res.status(500).json({ error: message });
  }
});

app.post('/api/public/:slug/bookings', async (req, res) => {
  try {
    const slug = String(req.params.slug || 'kloofstreet').trim().toLowerCase();
    const { serviceId, date, startTime, customerName, customerPhone, notes } = req.body ?? {};
    if (!serviceId || !date || !startTime || !customerName || !customerPhone) {
      res.status(400).json({ error: 'Please complete all required booking details.' });
      return;
    }

    const result = await createPublicBooking(slug, {
      serviceId: Number(serviceId),
      date: String(date),
      startTime: String(startTime),
      customerName: String(customerName),
      customerPhone: String(customerPhone),
      notes: notes ? String(notes) : '',
    });

    if ('error' in result) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.status(201).json({ appointment: result.appointment });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to confirm booking';
    res.status(500).json({ error: message });
  }
});

// Authenticated Business Owner Workspace Endpoints
app.post('/api/dashboard/bootstrap', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const displayName = (req.user!.name as string | undefined) ?? null;
    const businessName = req.body?.businessName ? String(req.body.businessName) : undefined;
    await getOrCreateOwnerWorkspace(uid, email, displayName, businessName);
    const workspace = await getWorkspaceData(uid, email, displayName);
    res.json(workspace);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to initialize workspace';
    res.status(500).json({ error: message });
  }
});

app.get('/api/dashboard/workspace', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const displayName = (req.user!.name as string | undefined) ?? null;
    const workspace = await getWorkspaceData(uid, email, displayName);
    res.json(workspace);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to load workspace';
    res.status(500).json({ error: message });
  }
});

app.post('/api/dashboard/appointments', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
      (req.user!.name as string | undefined) ?? null,
    );
    const { customerName, customerPhone, serviceId, serviceName, durationMin, priceZar, date, startTime, notes } =
      req.body ?? {};
    if (!customerName || !customerPhone || !serviceName || !date || !startTime) {
      res.status(400).json({ error: 'Customer name, phone, service, date, and time are required.' });
      return;
    }
    const created = await createAppointmentForOwner(business.id, {
      customerName: String(customerName),
      customerPhone: String(customerPhone),
      serviceId: serviceId ? Number(serviceId) : null,
      serviceName: String(serviceName),
      durationMin: Number(durationMin) || 45,
      priceZar: Number(priceZar) || 350,
      date: String(date),
      startTime: String(startTime),
      notes: notes ? String(notes) : '',
      status: 'confirmed',
    });
    res.status(201).json({ appointment: created });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to create appointment';
    res.status(500).json({ error: message });
  }
});

app.patch('/api/dashboard/appointments/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const id = Number(req.params.id);
    const status = String(req.body?.status || '');
    if (!['confirmed', 'upcoming', 'completed', 'cancelled'].includes(status)) {
      res.status(400).json({ error: 'Invalid appointment status.' });
      return;
    }
    const updated = await updateAppointmentStatus(
      business.id,
      id,
      status as 'confirmed' | 'upcoming' | 'completed' | 'cancelled',
    );
    if (!updated) {
      res.status(404).json({ error: 'Appointment not found.' });
      return;
    }
    res.json({ appointment: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to update appointment';
    res.status(500).json({ error: message });
  }
});

app.post('/api/dashboard/services', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const { id, name, category, description, durationMin, priceZar, status } = req.body ?? {};
    if (!name) {
      res.status(400).json({ error: 'Service name is required.' });
      return;
    }
    const saved = await upsertServiceForBusiness(business.id, {
      id: id ? Number(id) : undefined,
      name: String(name),
      category: String(category || 'Grooming'),
      description: String(description || ''),
      durationMin: Number(durationMin) || 45,
      priceZar: Number(priceZar) || 0,
      status: status ? String(status) : undefined,
    });
    res.json({ service: saved });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to save service';
    res.status(500).json({ error: message });
  }
});

app.patch('/api/dashboard/services/:id/status', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const id = Number(req.params.id);
    const status = String(req.body?.status || '');
    if (!['active', 'paused'].includes(status)) {
      res.status(400).json({ error: 'Invalid service status.' });
      return;
    }
    const updated = await toggleServiceStatus(business.id, id, status as 'active' | 'paused');
    if (!updated) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    res.json({ service: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to update service status';
    res.status(500).json({ error: message });
  }
});

app.put('/api/dashboard/availability', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const { slotIntervalMin, bufferMin, minNoticeHours, hours } = req.body ?? {};
    const savedHours = await saveAvailabilityForBusiness(business.id, {
      slotIntervalMin: Number(slotIntervalMin) || 30,
      bufferMin: Number(bufferMin) ?? 10,
      minNoticeHours: Number(minNoticeHours) ?? 2,
      hours: Array.isArray(hours) ? hours : [],
    });
    res.json({ weeklyHours: savedHours });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to save availability';
    res.status(500).json({ error: message });
  }
});

app.post('/api/dashboard/blocked-dates', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const { date, reason } = req.body ?? {};
    if (!date) {
      res.status(400).json({ error: 'Date is required.' });
      return;
    }
    const created = await addBlockedDate(business.id, String(date), String(reason || 'Closed'));
    res.status(201).json({ blockedDate: created });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to add blocked date';
    res.status(500).json({ error: message });
  }
});

app.delete('/api/dashboard/blocked-dates/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    await removeBlockedDate(business.id, Number(req.params.id));
    res.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to remove blocked date';
    res.status(500).json({ error: message });
  }
});

app.put('/api/dashboard/booking-page', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const { slug, name, location, bio, instructions, isLive } = req.body ?? {};
    const result = await updateBookingPageConfig(business.id, {
      slug: String(slug || business.slug),
      name: String(name || business.name),
      location: String(location || ''),
      bio: String(bio || ''),
      instructions: String(instructions || ''),
      isLive: Boolean(isLive),
    });
    if ('error' in result) {
      res.status(409).json({ error: result.error });
      return;
    }
    res.json({ business: result.business });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to save booking page';
    res.status(500).json({ error: message });
  }
});

app.put('/api/dashboard/settings', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { user, business } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    const {
      ownerName,
      phone,
      country,
      currency,
      timezone,
      notifySmsConfirm,
      notifyReminder24h,
      notifyEmailAlert,
    } = req.body ?? {};

    const updated = await updateOwnerAndSettings(user.id, business.id, {
      ownerName: String(ownerName || user.ownerName),
      phone: String(phone || user.phone),
      country: String(country || business.country),
      currency: String(currency || business.currency),
      timezone: String(timezone || business.timezone),
      notifySmsConfirm: Boolean(notifySmsConfirm),
      notifyReminder24h: Boolean(notifyReminder24h),
      notifyEmailAlert: Boolean(notifyEmailAlert),
    });
    res.json(updated);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to save settings';
    res.status(500).json({ error: message });
  }
});

app.delete('/api/dashboard/account', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { user } = await getOrCreateOwnerWorkspace(
      req.user!.uid,
      req.user!.email ?? '',
    );
    await deleteOwnerAccount(user.id);
    const { error } = await supabaseAdmin.auth.admin.deleteUser(req.user!.uid);
    if (error) throw error;
    res.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to delete account';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SchedBookr server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
