import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import http from 'http';
import nodemailer from 'nodemailer';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(clientKey: string): {limited: boolean; retryAfterSec: number} {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recentTimestamps = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => ts > windowStart,
  );

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recentTimestamps[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
    );
    rateLimitStore.set(clientKey, recentTimestamps);
    return {limited: true, retryAfterSec};
  }

  recentTimestamps.push(now);
  rateLimitStore.set(clientKey, recentTimestamps);

  // Prevent unbounded growth in long-running instances
  if (rateLimitStore.size > 2000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  return {limited: false, retryAfterSec: 0};
}

function stripHeaderLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildContactEmailHtml(payload: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}): string {
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />');
  const safeTimestamp = escapeHtml(payload.receivedAt);

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#060913;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e2e8f0;">
    <div style="max-width:600px;margin:0 auto;background-color:#0b1120;border:1px solid #1e293b;border-radius:12px;overflow:hidden;">
      <div style="padding:20px 24px;border-bottom:1px solid #1e293b;">
        <p style="margin:0;font-size:12px;color:#22d3ee;font-weight:600;">New Portfolio Contact Alert</p>
        <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;">${safeSubject}</h1>
      </div>
      <div style="padding:24px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
          <tr>
            <td style="padding:6px 0;color:#94a3b8;width:96px;">From</td>
            <td style="padding:6px 0;color:#f8fafc;font-weight:600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#94a3b8;">Reply-To</td>
            <td style="padding:6px 0;color:#38bdf8;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#94a3b8;">Received</td>
            <td style="padding:6px 0;color:#cbd5e1;">${safeTimestamp}</td>
          </tr>
        </table>
        <div style="padding:16px;background-color:#060913;border:1px solid #1e293b;border-radius:8px;font-size:14px;line-height:1.65;color:#e2e8f0;">
          ${safeMessage}
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#64748b;">
          Hit Reply in Gmail to respond directly to ${safeName} (${safeEmail}).
        </p>
      </div>
    </div>
  </body>
</html>`;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', 1);
  app.use(express.json({limit: '16kb'}));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    const gmailUser = (process.env.GMAIL_USER || '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').trim();
    res.json({
      configured: Boolean(gmailUser && gmailAppPassword),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({
        code: 'INVALID_PAYLOAD',
        message: 'Invalid contact request payload.',
      });
      return;
    }

    // Silent honeypot check for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ok: true});
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        code: 'RATE_LIMITED',
        message: 'Too many messages sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const rawName = typeof body.fullName === 'string' ? body.fullName : '';
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';

    const fullName = stripHeaderLineBreaks(rawName);
    const email = stripHeaderLineBreaks(rawEmail);
    const subject = stripHeaderLineBreaks(rawSubject);
    const message = rawMessage.trim();

    if (fullName.length < 2 || fullName.length > 100) {
      res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Full name must be between 2 and 100 characters.',
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Please provide a valid email address.',
      });
      return;
    }

    if (subject.length < 3 || subject.length > 150) {
      res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Subject must be between 3 and 150 characters.',
      });
      return;
    }

    if (message.length < 10 || message.length > 5000) {
      res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Message must be between 10 and 5000 characters.',
      });
      return;
    }

    const gmailUser = (process.env.GMAIL_USER || '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '')
      .replace(/\s+/g, '')
      .trim();
    const recipientEmail = (
      process.env.CONTACT_RECIPIENT_EMAIL ||
      gmailUser ||
      'rahuldubey71960@gmail.com'
    ).trim();

    if (!gmailUser || !gmailAppPassword) {
      res.status(503).json({
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Gmail alert credentials (GMAIL_USER and GMAIL_APP_PASSWORD) are not yet configured on the server.',
      });
      return;
    }

    const receivedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    });

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact Alert" <${gmailUser}>`,
        to: recipientEmail,
        replyTo: `"${fullName.replace(/"/g, '')}" <${email}>`,
        subject: `[Portfolio Inquiry] ${subject}`,
        text: [
          'New Portfolio Contact Message',
          '------------------------------',
          `From: ${fullName}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          `Received: ${receivedAt} IST`,
          '',
          message,
        ].join('\n'),
        html: buildContactEmailHtml({
          fullName,
          email,
          subject,
          message,
          receivedAt: `${receivedAt} IST`,
        }),
      });

      res.status(200).json({
        ok: true,
        message: 'Your message has been delivered to Rahul via email.',
      });
    } catch (error) {
      console.error(
        '[contact] Gmail SMTP delivery failed:',
        error instanceof Error ? error.message : 'Unknown error',
      );
      res.status(502).json({
        code: 'EMAIL_DELIVERY_FAILED',
        message:
          'Unable to deliver via Gmail right now. Please verify your Gmail App Password or use the direct email option below.',
      });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {server: httpServer},
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
