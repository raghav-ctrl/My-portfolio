# My Portfolio Website

## About

This is the personal portfolio of **T. Raghavendra Rahul**. It is built with Next.js, Tailwind CSS, GSAP, and a small Next.js API backend for contact form submissions.

## Installation

Run the project locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Contact Backend

The contact form posts to `POST /api/contact`.

By default, the route validates submissions, applies a lightweight rate limit, and sends mail through SMTP when your environment variables are configured. Copy `.env.example` to `.env.local` and fill in your real values:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-password
CONTACT_TO_EMAIL=your-email@example.com
CONTACT_FROM_EMAIL=your-email@example.com
CONTACT_SUBJECT_PREFIX=[Portfolio]
```

For Gmail, use an app password rather than your normal account password.

## License

This project is open source and available under the MIT License.
