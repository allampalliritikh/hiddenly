# Hiddenly

Hiddenly is a full-stack MERN application for discovering, sharing, and curating hidden gems — off-the-beaten-path places that don't show up in typical travel guides. Users can add places, share experiences, save spots into collections, follow other explorers, and climb a leaderboard through a gamification system.

## Tech Stack

**Client**
- React 19 + Vite 8
- React Router v7 (with route-level code splitting via `lazy`/`Suspense`)
- Tailwind CSS v4
- Framer Motion (animations)
- TanStack React Query (data fetching/caching)
- Leaflet + React Leaflet (interactive maps, with clustering)
- Axios, React Hot Toast, React Icons

**Server**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT authentication (`jsonwebtoken`, `bcryptjs`)
- Cloudinary (image uploads) + Multer + Streamifier
- Nodemailer (email, e.g. password reset)
- Security & reliability middleware: Helmet, CORS, express-rate-limit, express-validator, input sanitization
- Morgan (logging), Nodemon (dev)

## Project Structure

```
hiddenly-main/
├── client/                      # React frontend (Vite)
│   ├── public/                  # Static assets (favicon, icons)
│   └── src/
│       ├── components/
│       │   ├── auth/            # Register form, avatar upload, password strength, interest selector
│       │   ├── cards/           # Place cards & skeleton loaders
│       │   ├── common/          # Navbar helpers, modals, search, notifications, hero, trending places
│       │   ├── layout/          # Navbar
│       │   ├── map/             # Map + location picker (Leaflet)
│       │   └── ui/              # Reusable primitives (Button, Badge, PageHeader, SectionHeader)
│       ├── constants/           # Categories, mock data
│       ├── context/             # Auth, Search, and combined app providers
│       ├── layouts/             # MainLayout wrapper
│       ├── pages/
│       │   ├── AddPlace/        # Add a new place flow
│       │   ├── Admin/           # Admin dashboard, users, places, experiences, reports
│       │   ├── Collections/     # User collections & detail view
│       │   ├── Explore/         # Explore places with filters + map view
│       │   ├── Home/            # Landing page
│       │   ├── Leaderboard/     # Gamification leaderboard
│       │   ├── Login/           # Login, forgot/reset password
│       │   ├── NotFound/        # 404 page
│       │   ├── Notifications/   # Notification center
│       │   ├── Place/           # Place detail: gallery, comments, replies, experiences, tips, ratings
│       │   ├── Profile/         # Profile view & edit, follow lists
│       │   ├── Register/        # Registration flow
│       │   └── Search/          # Global search results
│       ├── routes/              # AppRoutes (lazy-loaded), ProtectedRoute
│       ├── services/            # Axios-based API service modules (one per resource)
│       └── utils/                # Helpers (time formatting, gamification toasts)
│
├── server/                      # Express backend
│   ├── server.js                # Entry point
│   └── src/
│       ├── app.js               # Express app setup, middleware, route mounting
│       ├── config/               # DB connection, Cloudinary config
│       ├── controllers/          # Request handlers per resource
│       ├── middleware/           # Auth, admin guard, rate limiting, sanitization, error handling
│       ├── models/                # Mongoose schemas (User, Place, Experience, Comment, Reply, Collection, Report, Notification)
│       ├── routes/                # Express routers per resource
│       ├── services/              # Business logic layer
│       ├── utils/                 # ApiError/ApiResponse helpers, email, token generation, location verification, Cloudinary upload
│       └── validators/            # express-validator schemas
│
├── package.json                 # Root-level (workspace) package file
└── .gitignore
```

## Core Features

- **Authentication** — Register/login with JWT, password reset via email, avatar upload, interest selection
- **Places** — Add, browse, and explore hidden places with an interactive map (Leaflet, clustering, location picker)
- **Experiences & Comments** — Share experiences at a place, comment, reply, and rate
- **Collections** — Save places into custom collections
- **Search** — Global search across places and users
- **Social** — Follow/unfollow users, profile pages with follower/following lists
- **Notifications** — In-app notification center with a notification bell
- **Gamification** — Points/leaderboard system with toast celebrations
- **Reporting & Moderation** — Users can report content; admins review reports
- **Admin Panel** — Dashboards for managing users, places, experiences, and reports

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- MongoDB instance (local or Atlas)
- Cloudinary account (for image uploads)
- SMTP credentials (for password reset emails via Nodemailer)

### 1. Clone & Install

```bash
git clone https://github.com/<your-username>/hiddenly.git
cd hiddenly

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables

Create a `.env` file inside `server/` with values such as:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
CLIENT_URL=http://localhost:5173
```

Adjust variable names to match what's referenced in `server/src/config/` and `server/src/utils/email.util.js`.

### 3. Run the App

```bash
# From /server — starts the API with nodemon
npm run dev

# From /client — starts the Vite dev server
npm run dev
```

The client defaults to `http://localhost:5173` and the API to `http://localhost:5000` (or your configured `PORT`).

### 4. Build for Production

```bash
cd client
npm run build
```

## API Overview

All API routes are mounted under `/api` in `server/src/app.js`:

| Route | Purpose |
|---|---|
| `/api/auth` | Register, login, password reset |
| `/api/places` | CRUD for places |
| `/api/experiences` | Experiences tied to places |
| `/api/upload` | Image uploads (Cloudinary) |
| `/api/users` | User profiles, follow/unfollow |
| `/api/comments` | Comments on places/experiences |
| `/api/replies` | Replies to comments |
| `/api/notifications` | User notifications |
| `/api/reports` | Content reporting |
| `/api/search` | Global search |
| `/api/collections` | User collections |
| `/api/admin` | Admin-only management endpoints |
| `/api/gamification` | Points & leaderboard |

## License

This project is licensed under the [MIT License](./LICENSE).
