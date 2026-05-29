# CareMate Frontend

Home Nurse Booking & Healthcare Management System — React.js + Tailwind CSS

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS 3** with custom design system
- **React Router v6** — role-based routing
- **Axios** — API layer with JWT interceptor
- **React Hook Form + Yup** — form validation
- **Recharts** — earnings and analytics charts
- **React Hot Toast** — notifications

## Project Structure

```
src/
├── api/           # All API functions (nurse, patient, admin, auth)
├── components/
│   ├── layout/    # NurseLayout, PatientLayout, AdminLayout, PublicLayout
│   └── shared/    # Reusable UI components
├── config/        # env.js — environment variables
├── constants/     # Enums: bookingStatus, nurseStatus, serviceCategories, etc.
├── context/       # AuthContext, NotificationContext
├── hooks/         # Custom hooks per domain
├── pages/
│   ├── auth/      # Login & register pages
│   ├── public/    # Landing, nurse search (no auth required)
│   ├── nurse/     # Nurse portal pages
│   ├── patient/   # Patient portal pages
│   └── admin/     # Admin panel pages
├── router/        # AppRouter, ProtectedRoute, RoleRedirect
└── utils/         # formatDate, formatCurrency, imageHelpers, etc.
```

## Getting Started

### Prerequisites
- Node.js 18+
- CareMate Spring Boot backend running at `http://localhost:8080`

### Setup

```bash
# 1. Clone and install
cd Caremate-Frontend
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — defaults work for local development

# 3. Start development server
npm run dev
# Opens at http://localhost:5173
```

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | Spring Boot backend base URL |
| `VITE_UPLOADS_BASE_URL` | `http://localhost:8080/uploads` | File uploads base URL |
| `VITE_NOTIFICATION_POLL_INTERVAL` | `30000` | Notification polling interval (ms) |

## Portals

| Role | Login URL | Dashboard |
|---|---|---|
| Patient | `/patient/login` | `/patient/dashboard` |
| Nurse | `/nurse/login` | `/nurse/dashboard` |
| Admin | `/admin/login` | `/admin/dashboard` |

## Docker

```bash
# Build image
docker build -t caremate-frontend .

# Run container (backend must be accessible)
docker run -p 80:80 caremate-frontend
```

## API Base Path

All API calls go to `http://localhost:8080/api/*` (proxied via Vite in development).

```
/api/nurse/*    — Nurse portal APIs
/api/patient/*  — Patient portal APIs
/api/admin/*    — Admin panel APIs
```

## Notes

- JWT is stored in `localStorage` under key `cm_token`
- Role (`NURSE`, `PATIENT`, `ADMIN`) is stored in `cm_role` — comes from login response body, not JWT payload
- Notifications are polled every 30 seconds (configurable via env)
- File uploads served from `http://localhost:8080/uploads/`
