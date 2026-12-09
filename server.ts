import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Sliding-window rate limiter per client IP (5 inquiries per 15 minutes)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ipKey) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ipKey, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(ipKey, recent);

  // Prevent unbounded map growth
  if (rateBuckets.size > 2000) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (active.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, active);
    }
  }
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_LANGUAGES = new Set(['English', 'Spanish']);
const ALLOWED_METHODS = new Set(['Phone', 'Email', 'Either']);

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isSafeHttpsWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  const DEFAULT_RECIPIENT_EMAIL = 'angelicapalmsalf@gmail.com';

  app.get('/api/health', (_req: Request, res: Response) => {
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
    const emailConfigured = Boolean(
      (recipientEmail &&
        process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS) ||
        (process.env.CONTACT_WEBHOOK_URL && isSafeHttpsWebhook(process.env.CONTACT_WEBHOOK_URL))
    );
    res.json({ ok: true, emailDeliveryConfigured: emailConfigured });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please call (813) 495-0645.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check: silently reject automated bots without leaking internals
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Submission could not be processed.' });
      return;
    }

    // Minimum human interaction timing check (1.5s)
    const formLoadedAt = typeof body.formLoadedAt === 'number' ? body.formLoadedAt : 0;
    const elapsedMs = Date.now() - formLoadedAt;
    if (formLoadedAt > 0 && elapsedMs < 1500) {
      res.status(400).json({
        ok: false,
        error: 'Please review your inquiry before submitting.',
      });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? stripHeaderBreaks(body.fullName) : '';
    const phone = typeof body.phone === 'string' ? stripHeaderBreaks(body.phone) : '';
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
    const preferredLanguage =
      typeof body.preferredLanguage === 'string' && ALLOWED_LANGUAGES.has(body.preferredLanguage)
        ? body.preferredLanguage
        : 'English';
    const preferredContactMethod =
      typeof body.preferredContactMethod === 'string' &&
      ALLOWED_METHODS.has(body.preferredContactMethod)
        ? body.preferredContactMethod
        : 'Phone';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const consent = body.consent === true;

    const phoneDigits = phone.replace(/\D/g, '');
    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15 || phone.length > 25) {
      res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 10 || message.length > 2000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a general message between 10 and 2000 characters.',
      });
      return;
    }
    if (!consent) {
      res.status(400).json({
        ok: false,
        error: 'Consent is required so management may contact you regarding your inquiry.',
      });
      return;
    }

    const referenceId = `AP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser || 'no-reply@angelicapalmsalf.local';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    try {
      if (recipientEmail && smtpHost && smtpUser && smtpPass) {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const plainTextBody = [
          'New General Website Inquiry — Angelica Palms ALF',
          `Reference ID: ${referenceId}`,
          `Submitted At (UTC): ${new Date().toISOString()}`,
          '',
          `Full Name: ${fullName}`,
          `Phone Number: ${phone}`,
          `Email Address: ${email}`,
          `Preferred Language: ${preferredLanguage}`,
          `Preferred Contact Method: ${preferredContactMethod}`,
          'Consent to Contact: Confirmed',
          '',
          'General Message:',
          message,
        ].join('\n');

        await transporter.sendMail({
          from: stripHeaderBreaks(smtpFrom),
          to: stripHeaderBreaks(recipientEmail),
          replyTo: email,
          subject: stripHeaderBreaks(
            `[Angelica Palms ALF Inquiry ${referenceId}] ${preferredLanguage} — ${fullName}`
          ),
          text: plainTextBody,
        });

        res.status(200).json({
          ok: true,
          status: 'delivered',
          referenceId,
        });
        return;
      }

      if (webhookUrl && isSafeHttpsWebhook(webhookUrl)) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);
        try {
          const webhookRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              referenceId,
              facility: 'Angelica Palms ALF',
              submittedAt: new Date().toISOString(),
              fullName,
              phone,
              email,
              preferredLanguage,
              preferredContactMethod,
              consent: true,
              message,
            }),
            signal: controller.signal,
          });
          if (!webhookRes.ok) {
            throw new Error(`Webhook responded with ${webhookRes.status}`);
          }
        } finally {
          clearTimeout(timeout);
        }

        res.status(200).json({
          ok: true,
          status: 'delivered',
          referenceId,
        });
        return;
      }

      // Transparent honest response when no management email destination is connected yet
      res.status(200).json({
        ok: true,
        status: 'pending_email_config',
        referenceId,
      });
    } catch {
      res.status(502).json({
        ok: false,
        error:
          'We encountered an issue forwarding your inquiry. Please email angelicapalmsalf@gmail.com or call Angelica Palms ALF directly at (813) 495-0645.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Angelica Palms ALF server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
