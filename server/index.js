/* eslint-disable no-console */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 4000;
const allowedOrigins =
  process.env.CORS_ORIGIN?.split(',').map((o) => o.trim()) || [
    'http://localhost:3000',
  ];
const notifyEmail = process.env.NOTIFY_EMAIL || 'help@pookiestudios.in';

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

// ----- Database -----
async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

const contactSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    reason: String,
    message: String,
  },
  { timestamps: true }
);

const applicationSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    role: String,
    portfolioUrl: String,
    resumeUrlOrKey: String,
    message: String,
  },
  { timestamps: true }
);

const Contact = mongoose.model('Contact', contactSchema);
const Application = mongoose.model('Application', applicationSchema);

// ----- Email -----
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendEmail({ subject, text, html }) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.SMTP_HOST) {
    throw new Error('SMTP credentials are not configured');
  }

  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;

  await transporter.sendMail({
    from: `Pookie Studios <${fromEmail}>`,
    to: notifyEmail,
    subject,
    text,
    html,
  });
}

// ----- Validation helpers -----
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Invalid input', errors: errors.array() });
  }
  return next();
};

const sanitizeString = (value) =>
  typeof value === 'string' ? value.trim() : '';

// ----- Routes -----
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'pookie-studios-api' });
});

app.post(
  '/api/contact',
  [
    body('name').isLength({ min: 2 }).trim(),
    body('email').isEmail().normalizeEmail(),
    body('reason').isIn(['Publisher', 'Press', 'Career', 'General']),
    body('message').isLength({ min: 10 }).trim(),
  ],
  handleValidationErrors,
  async (req, res) => {
    const { name, email, reason, message } = req.body;

    try {
      const entry = await Contact.create({
        name: sanitizeString(name),
        email: sanitizeString(email),
        reason: sanitizeString(reason),
        message: sanitizeString(message),
      });

      await sendEmail({
        subject: `New contact: ${reason} — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nReason: ${reason}\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Reason:</strong> ${reason}</p>
               <p><strong>Message:</strong><br/>${message}</p>`,
      });

      res.json({ success: true, id: entry._id });
    } catch (error) {
      console.error('Contact submission failed', error);
      res
        .status(500)
        .json({ message: 'Unable to process contact right now. Try again soon.' });
    }
  }
);

app.post(
  '/api/applications',
  [
    body('name').isLength({ min: 2 }).trim(),
    body('email').isEmail().normalizeEmail(),
    body('role').isLength({ min: 2 }).trim(),
    body('message').isLength({ min: 20 }).trim(),
    body('portfolioUrl').optional().isString(),
    body('resumeUrlOrKey').optional().isString(),
  ],
  handleValidationErrors,
  async (req, res) => {
    const { name, email, role, portfolioUrl, resumeUrlOrKey, message } = req.body;

    try {
      const entry = await Application.create({
        name: sanitizeString(name),
        email: sanitizeString(email),
        role: sanitizeString(role),
        portfolioUrl: sanitizeString(portfolioUrl),
        resumeUrlOrKey: sanitizeString(resumeUrlOrKey),
        message: sanitizeString(message),
      });

      await sendEmail({
        subject: `New application: ${role} — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nRole: ${role}\nPortfolio: ${portfolioUrl || 'N/A'}\nResume: ${resumeUrlOrKey || 'N/A'}\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Role:</strong> ${role}</p>
               <p><strong>Portfolio:</strong> ${portfolioUrl || 'N/A'}</p>
               <p><strong>Resume:</strong> ${resumeUrlOrKey || 'N/A'}</p>
               <p><strong>Message:</strong><br/>${message}</p>`,
      });

      res.json({ success: true, id: entry._id });
    } catch (error) {
      console.error('Application submission failed', error);
      res
        .status(500)
        .json({ message: 'Unable to submit application right now. Try again soon.' });
    }
  }
);

// ----- Start server -----
connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });

