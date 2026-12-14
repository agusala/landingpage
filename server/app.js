import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

export const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (req.method === 'POST') {
    const origin = req.get('origin');
    const allowed = process.env.FRONTEND_URL?.split(',').map(url => url.trim()) || [];
    const sameOrigin = (process.env.VERCEL ? 'https://' : req.protocol + '://') + req.get('host');
    if (origin && origin !== sameOrigin && !allowed.includes(origin)) {
      return res.status(403).json({ ok: false });
    }
    if (!req.is('application/json')) return res.status(415).json({ ok: false });
  }
  next();
});

// ==== Middlewares ====
app.use(
  cors({
    origin: process.env.FRONTEND_URL?.split(',').map(url => url.trim()) || false,
  })
);
app.use(express.json({ limit: '32kb' }));

// ==== Transporter SMTP ====
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true',
  requireTLS: true,
  dnsTimeout: 5000,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 20000,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_HOST === 'smtp.gmail.com'
      ? process.env.SMTP_PASS?.replace(/\s/g, '')
      : process.env.SMTP_PASS,
  },
});

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// ==== Rate limit simple (anti-spam básico, en memoria) ====
const hits = new Map();
function rateLimit(req, res, next) {
  const ip = (process.env.VERCEL && req.get('x-real-ip')) || req.ip;
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.until <= now) hits.delete(key);
  }
  const entry = hits.get(ip) || { until: now + 60_000, count: 0 };
  if (entry.count >= 5 || (!hits.has(ip) && hits.size >= 5000)) {
    res.set('Retry-After', '60');
    return res.status(429).json({ ok: false });
  }
  entry.count++;
  hits.set(ip, entry);
  next();
}

// ==== Endpoint ====
app.post('/api/contact', rateLimit, async (req, res) => {
  const fields = req.body || {};
  if (fields.website) return res.status(400).json({ ok: false });
  const limits = { nombre: 100, apellido: 100, email: 254, telefono: 40, consulta: 5000 };
  for (const [key, max] of Object.entries(limits)) {
    const value = fields[key] ?? '';
    if (typeof value !== 'string' || value.length > max ||
        (key !== 'consulta' && /[\r\n]/.test(value))) {
      return res.status(400).json({ ok: false, error: 'Revisá los campos del formulario.' });
    }
  }
  const [nombre, apellido, email, telefono, consulta] =
    Object.keys(limits).map(key => (fields[key] ?? '').trim());

  // Validación
  if (!nombre || !apellido || !email || !consulta) {
    return res
      .status(400)
      .json({ ok: false, error: 'Faltan campos obligatorios.' });
  }
  const emailOk = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email);
  if (!emailOk) {
    return res.status(400).json({ ok: false, error: 'Email inválido.' });
  }

  if (!['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'].every(key => process.env[key])) {
    return res.status(503).json({ ok: false });
  }
  try {
    const result = await transporter.sendMail({
      from: `"Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `📬 Nueva consulta de ${nombre} ${apellido}`,
      text: `
Nombre: ${nombre} ${apellido}
Email: ${email}
Teléfono: ${telefono || '(no indicado)'}

Consulta:
${consulta}
      `.trim(),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;
                    background:#100b08; color:#f6ead9; padding:24px;
                    border:1px solid #3a2a1c;">
          <h2 style="color:#f59e0b; margin:0 0 16px; font-family: Oswald, sans-serif;
                     text-transform:uppercase; letter-spacing:1px;">
            📬 Nueva consulta desde el portfolio
          </h2>

          <p style="margin:6px 0;"><b>Nombre:</b> ${escapeHtml(nombre)} ${escapeHtml(apellido)}</p>
          <p style="margin:6px 0;"><b>Email:</b>
            <a href="mailto:${escapeHtml(email)}" style="color:#f59e0b;">${escapeHtml(email)}</a>
          </p>
          <p style="margin:6px 0;"><b>Teléfono:</b> ${escapeHtml(telefono) || "(no indicado)"}</p>

          <hr style="border:none; border-top:1px dashed #3a2a1c; margin:18px 0;" />

          <p style="margin:6px 0;"><b>Consulta:</b></p>
          <p style="white-space:pre-wrap; line-height:1.6; color:#d9c9b6;">
            ${escapeHtml(consulta)}
          </p>

          <hr style="border:none; border-top:1px dashed #3a2a1c; margin:18px 0;" />
          <p style="font-size:12px; color:#8a7a68;">
            Podés responder este mail directamente para contactar a ${escapeHtml(nombre)}.
          </p>
        </div>
      `,
    });

    if (!result.accepted.length) throw new Error('SMTP rejected');
    return res.json({ ok: true, message: 'Mensaje enviado.' });
  } catch (err) {
    console.error('Error SMTP:', err.code, err.responseCode);
    return res
      .status(500)
      .json({ ok: false, error: 'No se pudo enviar el mensaje.' });
  }
});

// Healthcheck
app.get('/api/health', (_, res) => res.json({ ok: true }));


app.use((err, _req, res, _next) => {
  res.status(err.status === 413 ? 413 : err.status === 400 ? 400 : 500).json({ ok: false });
});
