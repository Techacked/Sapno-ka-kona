# Sapnon Ka Kona – Full-Stack Interior Design Platform

A complete full-stack web application for **Sapnon Ka Kona**, combining the existing React + TypeScript + Tailwind + shadcn/ui frontend with a production-ready **Node.js + Express + MongoDB (Mongoose)** backend API.

---

## Tech Stack

### Frontend (`./`)
- **React 18 + TypeScript + Vite 5**
- **Tailwind CSS + shadcn/ui (Radix UI)**
- **React Router DOM v6**
- **TanStack React Query v5**
- **Framer Motion**, **Lucide React**, **Recharts**, **Sonner**

### Backend (`./backend`)
- **Node.js (ES Modules) + Express.js**
- **MongoDB + Mongoose** (local or MongoDB Atlas)
- **JWT Authentication + bcryptjs** (Role-Based Access Control: `customer` & `admin`)
- **Cloudinary + Multer** (auto-falls back to validated local disk storage at `/uploads` when Cloudinary keys are unset)
- **Nodemailer** (SMTP email notifications; safely logs when SMTP is unconfigured)
- **Zod** request validation, **Helmet**, **CORS**, **express-rate-limit**, **express-mongo-sanitize**

---

## Features Implemented

1. **Authentication & Security**
   - Register, Login, Forgot Password, Reset Password, Change Password, Profile Update
   - Protected Customer & Admin routes on both frontend and backend
2. **Interior Design Portfolio**
   - Database-backed projects with categories, search, filters, highlights, and multi-image galleries
   - Admin CRUD with multi-image upload and individual image removal
3. **Interior Design Services**
   - Dynamic service cards and detail pages (`/services/:slug`) with related portfolio projects
   - Admin service management (add, edit, hide, delete)
4. **Consultation Booking**
   - Full booking form (property type, size, location, design style, budget range, preferred date/time, notes)
   - Customer tracking & Admin status updates (`pending`, `confirmed`, `in_progress`, `completed`, `cancelled`)
5. **Contact, Footer Queries & Custom Design Submissions**
   - Footer quick query form persisted to MongoDB
   - Custom Design Submission form (`/portfolio/custom-decor-project`) with real multi-file uploads (images, videos, PDF, DOC/DOCX, PPT/PPTX)
6. **Testimonials & Reviews**
   - Public approved testimonials on home page
   - Customer review submission modal with admin approval workflow before publishing
7. **Live Price Calculator & Design Assistant Chatbot**
   - Server-side estimate endpoint (`POST /api/calculator/estimate`)
   - Database-aware chatbot assistant (`POST /api/chat`) with quick navigation actions
8. **Customer Dashboard (`/dashboard`)**
   - View consultation bookings, enquiries/custom design submissions, submitted reviews, and manage profile/password
9. **Admin Dashboard (`/admin`)**
   - Live statistics & Recharts booking status chart
   - Full management tabs for Projects, Services, Bookings, Enquiries, Reviews, and Customers

---

## Project Structure

```text
sapnon-ka-dazzle/
├── public/images/                 # Static studio images
├── src/
│   ├── components/                # UI components connected to live APIs
│   ├── contexts/AuthContext.tsx   # JWT auth state management
│   ├── lib/api.ts                 # Centralized fetch client + types
│   ├── lib/icons.ts               # Lucide icon resolver for DB services
│   └── pages/
│       ├── Index.tsx              # Main landing page
│       ├── CustomerDashboard.tsx  # Protected customer portal (/dashboard)
│       ├── AdminDashboard.tsx     # Protected admin portal (/admin)
│       ├── ResetPassword.tsx      # Password reset page
│       ├── portfolio/             # Dynamic ProjectDetail + CustomDecorProject
│       └── services/              # Dynamic ServiceDetail
├── backend/
│   ├── config/                    # db.js, cloudinary.js, mailer.js
│   ├── controllers/               # Route business logic
│   ├── middleware/                # auth.js, upload.js, validate.js, errorHandler.js
│   ├── models/                    # User, Project, Service, Consultation, Enquiry, Review
│   ├── routes/                    # Express routers
│   ├── seeds/seed.js              # Idempotent database seeder
│   ├── utils/                     # AppError, asyncHandler, emailTemplates, validators
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .env.example
└── vite.config.ts                 # Proxies /api and /uploads to localhost:5000
```

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ (tested on Node v22)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 1. Setup & Run Backend
```bash
cd backend
npm install
cp .env.example .env    # Update JWT_SECRET, MONGODB_URI, optional Cloudinary/SMTP
npm run seed            # Seeds admin user, 6 services, 8 projects, 4 reviews
npm run dev             # Starts API on http://localhost:5000
```

**Default Seeded Admin Account** *(change immediately in production via `.env`)*:
- **Email:** `admin@sapnonkakona.com`
- **Password:** `Admin@123456`

### 2. Setup & Run Frontend
In a separate terminal from the project root (`sapnon-ka-dazzle/`):
```bash
npm install
npm run dev             # Starts Vite on http://localhost:8080 (proxies /api -> :5000)
```

---

## API Reference

| Area | Method & Endpoint | Access | Description |
|------|-------------------|--------|-------------|
| Health | `GET /api/health` | Public | Server & storage mode status |
| Auth | `POST /api/auth/register` | Public | Register customer account |
| Auth | `POST /api/auth/login` | Public | Login & receive JWT |
| Auth | `POST /api/auth/forgot-password` | Public | Request password reset link |
| Auth | `POST /api/auth/reset-password/:token` | Public | Set new password using token |
| Auth | `GET / PATCH /api/auth/me` | Auth | View/update current user profile |
| Auth | `PATCH /api/auth/change-password` | Auth | Change password |
| Projects | `GET /api/projects` | Public | List/filter/search projects |
| Projects | `GET /api/projects/:slug` | Public | Get single project details |
| Projects | `POST / PUT / DELETE /api/projects` | Admin | Manage projects & image uploads |
| Projects | `DELETE /api/projects/:id/images/:imageId` | Admin | Delete single image |
| Services | `GET /api/services` | Public | List active services |
| Services | `GET /api/services/:slug` | Public | Get service details |
| Services | `POST / PUT / DELETE /api/services` | Admin | Manage services |
| Bookings | `POST /api/consultations` | Public/Auth | Create consultation booking |
| Bookings | `GET /api/consultations/my` | Auth | Customer's bookings |
| Bookings | `GET / PATCH /:id/status / DELETE /api/consultations` | Admin | Manage all bookings |
| Enquiries | `POST /api/enquiries` | Public/Auth | Contact / newsletter enquiry |
| Enquiries | `POST /api/enquiries/custom-design` | Public/Auth | Upload custom design + files |
| Enquiries | `GET /api/enquiries/my` | Auth | Customer's enquiries |
| Enquiries | `GET / PATCH /:id / DELETE /api/enquiries` | Admin | Manage enquiries |
| Reviews | `GET /api/reviews` | Public | List approved reviews |
| Reviews | `POST /api/reviews` | Public/Auth | Submit review (pending approval) |
| Reviews | `GET /api/reviews/my` | Auth | Customer's submitted reviews |
| Reviews | `GET /admin/all, PATCH /:id, DELETE /:id` | Admin | Moderate testimonials |
| Admin | `GET /api/admin/stats` | Admin | Dashboard stats & chart data |
| Admin | `GET /api/admin/users`, `PATCH /api/admin/users/:id` | Admin | View & toggle users |
| Utility | `POST /api/calculator/estimate` | Public | Calculate price estimate |
| Utility | `POST /api/chat` | Public | Virtual design assistant |

---

## Deployment Guide

### Backend (Render / Railway / VPS)
1. Deploy the `backend/` directory with start command `npm start`.
2. Set environment variables from `backend/.env.example`:
   - `NODE_ENV=production`
   - `MONGODB_URI=<MongoDB Atlas SRV connection string>`
   - `JWT_SECRET=<strong random 32+ char secret>`
   - `CLIENT_URL=<your deployed frontend URL, e.g. https://sapnonkakona.vercel.app>`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` *(strongly recommended in production so uploads persist across restarts)*
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL`
3. Run `npm run seed` once against the production database.

### Frontend (Vercel / Netlify / Cloudflare Pages)
1. Build command: `npm run build`, output directory: `dist`.
2. Set environment variable: `VITE_API_URL=https://<your-backend-domain>/api`.
3. Configure SPA fallback rewrite (`/* -> /index.html`).

---

## License
Private and proprietary to **Sapnon Ka Kona**.
