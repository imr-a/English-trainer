# English Master AI

An AI-powered English learning platform with interactive trainers for grammar, vocabulary, speaking, writing, and interview preparation. Track progress, earn achievements, and practice with a conversational AI tutor.

## Features

- **AI Tutor** — Chat with an OpenAI-powered assistant for personalized English help
- **Grammar Trainer** — Topic-based lessons, exercises, and AI grammar checking
- **Vocabulary Builder** — Learn and review words with spaced practice
- **Speaking & Pronunciation** — Audio-based speaking practice with feedback
- **Reading & Writing** — Comprehension and writing submissions with AI analysis
- **Interview Trainer** — Mock interview questions and practice sessions
- **Group Discussion & Public Speaking** — Scenario-based communication practice
- **Progress Dashboard** — XP, levels, charts, daily goals, and achievements
- **Certificates** — Earn certificates as you complete milestones
- **Admin Panel** — Manage users, grammar topics, vocabulary, and interview content
- **Auth & Profiles** — JWT authentication with protected routes and role-based admin access
- **Dark Mode** — Theme toggle across the app

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 18, Vite, React Router, Tailwind CSS, Zustand, Axios, Framer Motion, Recharts |
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, OpenAI API |
| Services | Cloudinary (media), Nodemailer (email), Winston (logging) |

## Project Structure

```
english-master-ai/
├── Backend/
│   ├── server.js              # Entry point
│   └── src/
│       ├── config/            # Database, OpenAI, Cloudinary
│       ├── controllers/       # Route handlers
│       ├── middleware/        # Auth, validation, rate limiting
│       ├── models/            # Mongoose schemas
│       ├── routes/            # API routes
│       ├── services/          # OpenAI, email, gamification
│       └── utils/             # Logger, validators, seed script
├── Frontend/
│   ├── src/
│   │   ├── api/               # Axios API clients
│   │   ├── components/        # UI components
│   │   ├── contexts/          # Auth, theme, progress
│   │   ├── pages/             # Route pages
│   │   └── styles/            # Tailwind CSS entry
│   └── vite.config.js
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [OpenAI API key](https://platform.openai.com/)

Optional: Cloudinary account (media uploads), SMTP credentials (email), Google OAuth credentials.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd english-master-ai
```

### 2. Backend setup

```bash
cd Backend
npm install
cp .env.example .env   # or copy and edit .env manually
```

Edit `Backend/.env`:

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://localhost:27017/english-master-ai

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

OPENAI_API_KEY=your_openai_api_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FRONTEND_URL=http://localhost:5173

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

Seed sample data (optional):

```bash
node src/utils/seed.js
```

Sample accounts after seeding:

| Role  | Email                      | Password    |
|-------|----------------------------|-------------|
| Admin | admin@englishmasterai.com  | admin123    |
| User  | john@example.com           | password123 |

Start the API server:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`. Health check: `GET /health`.

### 3. Frontend setup

```bash
cd ../Frontend
npm install
```

Create or edit `Frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=English Master AI
VITE_APP_VERSION=1.0.0
```

Start the dev server:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`. Vite proxies `/api` requests to the backend during development.

## Scripts

### Backend (`Backend/`)

| Command | Description |
|---------|-------------|
| `npm start` | Run production server |
| `npm run dev` | Run with nodemon (hot reload) |
| `npm test` | Run Jest tests |

### Frontend (`Frontend/`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## API Overview

All API routes are prefixed with `/api`.

| Route | Description |
|-------|-------------|
| `/api/auth` | Register, login, logout, profile |
| `/api/users` | User management |
| `/api/chat` | AI tutor conversations |
| `/api/grammar` | Topics, exercises, grammar checking |
| `/api/vocabulary` | Word lists and practice |
| `/api/speaking` | Speaking practice sessions |
| `/api/interview` | Interview questions and sessions |
| `/api/writing` | Writing submissions and stats |
| `/api/progress` | XP, levels, achievements |
| `/api/admin` | Admin-only content management |

Protected routes require a `Bearer` token in the `Authorization` header.

## Environment Notes

- Set `FRONTEND_URL` on the backend to match your frontend origin for CORS.
- Set `VITE_API_URL` on the frontend to point at your deployed API in production.
- Never commit real secrets. Keep `.env` files out of version control.

## License

MIT
