# Pookie Studios Website

Production-ready marketing site for Pookie Studios and its flagship game **Virelia: Echoes of the Hollow Bloom**. Built with Next.js, Tailwind CSS, and a Node.js + Express + MongoDB backend that handles real contact and career application flows with Nodemailer notifications.

## Stack
- Frontend: Next.js 13 (App Router), React 18, Tailwind CSS, shadcn/ui components.
- Backend: Node.js, Express, MongoDB (Mongoose), Nodemailer over SMTP.
- Styling: Dark, cinematic theme with shared header/footer across all pages.

## Features
- Multi-page structure: `/`, `/virelia`, `/studio`, `/careers`, `/contact`.
- Shared sticky header and footer with navigation and social links.
- Contact form (`/contact`) posts to Express API, validates input, persists to MongoDB, and emails `help@pookiestudios.in`.
- Career application form (`/careers`) with pre-filled role selection, saves to MongoDB, and emails `help@pookiestudios.in`.
- Press CTA routes to `/contact?reason=press` with preset reason.

## Environment Variables
Copy `env.example` to `.env` and fill values:

```
NEXT_PUBLIC_API_URL=http://localhost:4000

MONGODB_URI=mongodb://localhost:27017/pookie-studios

SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=help@pookiestudios.in
SMTP_PASS=your-password
SMTP_FROM=help@pookiestudios.in
NOTIFY_EMAIL=help@pookiestudios.in

PORT=4000
CORS_ORIGIN=http://localhost:3000
```

- `NEXT_PUBLIC_API_URL` is consumed by the frontend forms.
- `CORS_ORIGIN` can be a comma-separated list for allowed frontends.

## Running Locally (Dev)
Install dependencies:
```
npm install
```

Start both frontend and backend:
```
npm run dev:all
```
- Frontend: http://localhost:3000
- API server: http://localhost:4000

You can also run them separately:
```
npm run server   # Express + MongoDB API
npm run dev      # Next.js frontend
```

## Production Build
1) Build the frontend:
```
npm run build
```
2) Start the API server (ensure `.env` is set):
```
npm run server
```
3) Serve the Next.js build:
```
npm run start
```
Ensure `NEXT_PUBLIC_API_URL` points to the deployed API host.

## API Endpoints
- `POST /api/contact` — `{ name, email, reason, message }`
- `POST /api/applications` — `{ name, email, role, portfolioUrl?, resumeUrlOrKey?, message }`

Both validate input, save to MongoDB, and send an email to `help@pookiestudios.in`.

## Notes
- Forms are client-side validated with zod + react-hook-form and show success/error states.
- If you need to adjust CORS for deployments, update `CORS_ORIGIN` in `.env`.

