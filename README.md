# CinePulse

A full-stack cinema ticket booking platform with an admin dashboard, built with React and NestJS.

## Tech Stack

### Frontend

| Category | Library |
|----------|---------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| State Management | Zustand |
| Server State | TanStack React Query |
| Routing | React Router 7 |
| Forms | React Hook Form |
| HTTP Client | Axios |
| Icons | Lucide React |
| Payments | Stripe (React Stripe.js) |

### Backend

| Category | Library |
|----------|---------|
| Framework | NestJS 11 |
| ORM | Prisma 5 |
| Database | PostgreSQL |
| Authentication | Passport JWT |
| Password Hashing | bcrypt |
| Validation | class-validator + class-transformer |
| Payments | Stripe SDK |

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL
- npm or yarn

### 1. Clone the repository

```bash
git clone <repository-url>
cd CinePulse
```

### 2. Backend Setup

```bash
cd cinepulse-backend
npm install
```

Create a `.env` file in the `cinepulse-backend` directory:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cinepulse"
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

Run database migrations and seed:

```bash
npx prisma migrate dev
npx prisma db seed
```

Start the development server:

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`.

### 3. Frontend Setup

```bash
cd front
npm install
```

Create a `.env` file in the `front` directory:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
CinePulse/
├── cinepulse-backend/          # NestJS API server
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── migrations/         # Database migrations
│   └── src/
│       ├── auth/               # JWT authentication, login, register
│       ├── movies/             # Movie CRUD operations
│       ├── cinemas/            # Cinema management
│       ├── genre/              # Genre management
│       ├── screening/          # Screening schedule management
│       ├── tickets/            # Ticket booking
│       ├── payments/           # Stripe payment processing
│       ├── favorites/          # User favorites
│       ├── watchlist/          # User watchlist
│       ├── users/              # User management
│       ├── dto/                # Data transfer objects
│       ├── types/              # TypeScript type definitions
│       └── prisma/             # Prisma service & module
│
└── front/                      # React SPA
    └── src/
        ├── pages/
        │   ├── home/           # Landing page with hero carousel
        │   ├── movies/         # Movie catalog with search & filters
        │   ├── cinemas/        # Cinema listings
        │   ├── tickets/        # Seat selection & booking
        │   ├── checkout/       # Payment checkout
        │   ├── my-tickets/     # User's purchased tickets
        │   ├── favorites/      # User's favorite movies
        │   ├── auth/           # Login & Register pages
        │   ├── admin/          # Admin dashboard
        │   │   ├── components/
        │   │   │   ├── addMovie/
        │   │   │   ├── addCinema/
        │   │   │   ├── movies/
        │   │   │   ├── cinemas/
        │   │   │   ├── users/
        │   │   │   └── screenings/
        │   │   └── components/
        │   └── not-found/      # 404 page
        ├── components/         # Shared components
        ├── router/             # Route definitions & auth guards
        ├── store/              # Zustand state stores
        └── lib/                # API utility
```

## Features

### User

- Browse movie catalog with search, genre filters, and sort options
- View movie details (rating, duration, trailer)
- Browse cinemas and available screenings
- Interactive seat selection with real-time seat map
- Secure payment checkout via Stripe
- View purchased tickets
- Save favorite movies
- 404 page with animated marquee design

### Admin

- Dashboard with KPI stats, quick actions, and popular movies table
- CRUD operations for movies, cinemas, and screenings
- Manage screenings with per-seat pricing (Standard / VIP)
- Hall seat map preview with interactive layout
- User management

## Database Schema

The application uses PostgreSQL with the following models:

| Model | Description |
|-------|-------------|
| `User` | User accounts with role-based access (USER, ADMIN) |
| `Movie` | Movie catalog with metadata and ratings |
| `Cinema` | Cinema locations with contact info |
| `Hall` | Screening halls within cinemas |
| `Seat` | Individual seats within halls (standard/VIP) |
| `Screening` | Scheduled movie showings in halls |
| `ScreeningSeat` | Per-seat pricing for each screening |
| `Ticket` | Booked tickets linking users to screenings/seats |
| `Payment` | Payment records for tickets |
| `Genre` | Movie genres |
| `Review` | User reviews and ratings |
| `Watchlist` | User movie watchlists |
| `Favorite` | User favorite movies |

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new account |
| POST | `/auth/login` | Login and receive JWT |
| GET | `/auth/profile` | Get current user profile |

### Movies

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/movies` | List all movies |
| GET | `/movies?country=USA` | Filter by country |
| GET | `/movies/coming-soon` | Upcoming movies |
| GET | `/movies/:id` | Get movie by ID |
| POST | `/movies` | Create movie (admin) |
| PUT | `/movies/:id` | Update movie (admin) |
| DELETE | `/movies/:id` | Delete movie (admin) |

### Screenings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/screenings` | List all screenings |
| POST | `/screenings` | Create screening (admin) |
| DELETE | `/screenings/:id` | Delete screening (admin) |
| GET | `/screenings/:id/seats` | Get seat map for screening |

### Payments

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payments/direct` | Process direct payment |
| POST | `/payments/intent` | Create Stripe payment intent |
| POST | `/payments/confirm` | Confirm a payment |
| POST | `/payments/webhook` | Stripe webhook handler |

### Other

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST/DELETE | `/favorites/*` | Manage user favorites |
| GET/POST/DELETE | `/watchlist/*` | Manage user watchlist |
| GET/POST | `/tickets/*` | Manage user tickets |
| GET/POST/DELETE | `/cinemas/*` | Cinema management |
| GET/POST/DELETE | `/genre/*` | Genre management |

## Available Scripts

### Backend

```bash
npm run start:dev       # Start development server with hot-reload
npm run build           # Build for production
npm run start:prod      # Start production server
npm run test            # Run unit tests
npm run test:e2e        # Run end-to-end tests
npm run format          # Format code with Prettier
npm run lint            # Lint and auto-fix
```

### Frontend

```bash
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Lint with ESLint
```

## Environment Variables

### Backend (`cinepulse-backend/.env`)

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `STRIPE_SECRET_KEY` | Stripe secret API key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |

### Frontend (`front/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable API key |
