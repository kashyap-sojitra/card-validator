 <div align="center">

# card validator

**Real-time credit card validation platform**

Built with **Next.js 16** · **Express** · **TypeScript** · **Tailwind CSS** · **Framer Motion**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## About

card validator is a full-stack card validation platform that detects card networks instantly via **BIN prefix matching**, validates card numbers using the **Luhn algorithm**, checks expiry dates and CVVs, and logs masked results — all in real time with a beautiful animated UI.

> **Note:** This is a validation/educational tool. No actual payments are processed and no real card data is stored.

---

## Features

| Feature | Description |
| --- | --- |
| **Luhn Algorithm Validation** | Industry-standard checksum verification for card numbers |
| **Network Detection** | Auto-detects Visa, Mastercard, Amex, Discover, RuPay, JCB, UnionPay, and Maestro |
| **Live Card Preview** | Interactive 3D card that updates as you type, with flip animation for CVV |
| **Expiry & CVV Checks** | Validates expiry dates and CVV length (3 digits, or 4 for Amex) |
| **Validation History** | Logs recent validations with masked card numbers — view, delete, or clear all |
| **Animated Landing Page** | Sections for Hero, Stats, Features, How It Works, Live Demo, Security, API Showcase, Testimonials, FAQ, and more |
| **Custom Cursor** | Unique cursor effect on the landing page |
| **Fully Responsive** | Works seamlessly on desktop, tablet, and mobile |

---

## Tech Stack

### Frontend
- **Next.js 16** — React framework with App Router
- **React 19** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide React** — Icon library

### Backend
- **Express 5** — REST API server
- **CORS** — Cross-origin support
- **In-memory store** — Lightweight validation log storage (no database required)

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check — returns uptime, status, and total validations |
| `POST` | `/api/validate` | Validate a card number — returns network, Luhn result, expiry & CVV status |
| `GET` | `/api/logs` | Fetch recent validation logs (default: 20, max: 100) |
| `DELETE` | `/api/logs` | Delete a single log by `id` or clear all with `{ "all": true }` |

---

## Scripts

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start Express with `--watch` (auto-restart) |
| `npm start` | Start Express server |

---

## License

This project is open source and available under the [ISC License](LICENSE).

---

<div align="center">

**Built with using Next.js & Express**

</div>
