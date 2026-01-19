# Predusk Backend (Me-API Server)

A RESTful API server for the Predusk personal portfolio, providing endpoints for profile, skills, projects, and work experience data.

## 🚀 Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: [Express.js 5](https://expressjs.com/)
- **Database**: PostgreSQL (via [NeonDB](https://neon.tech/))
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Validation**: Zod
- **Security**: Helmet, CORS

## 📁 Project Structure

```
src/
├── index.js             # Entry point & Express app setup
├── db/
│   ├── index.js         # Database connection
│   ├── schema.js        # Drizzle schema definitions
│   └── seed.js          # Database seeding script
└── routes/
    ├── health.routes.js  # Health check endpoint
    ├── profile.routes.js # Profile data endpoint
    ├── skills.routes.js  # Skills endpoint
    ├── projects.routes.js# Projects endpoint
    ├── work.routes.js    # Work experience endpoint
    └── search.routes.js  # Search functionality
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)
- PostgreSQL database (NeonDB recommended)

### Installation

```bash
# Install dependencies
pnpm install
```

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Configure the following variables:

```env
# Database (NeonDB PostgreSQL)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Server
PORT=3001
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

### Database Setup

```bash
# Push schema to database
pnpm db:push

# Seed initial data
pnpm db:seed

# Open Drizzle Studio (optional)
pnpm db:studio
```

### Development

```bash
# Start development server with hot reload
pnpm dev
```

Server runs on [http://localhost:3001](http://localhost:3001)

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API info & available endpoints |
| `GET` | `/health` | Health check |
| `GET` | `/profile` | Profile information |
| `GET` | `/skills` | Skills list |
| `GET` | `/projects` | Projects list |
| `GET` | `/work` | Work experience |
| `GET` | `/search` | Search across all data |

## 🌐 Deployment

### Render (Recommended)

This project includes a `render.yaml` blueprint for easy deployment:

1. Push code to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Connect your repository
4. Set environment variables in Render dashboard:
   - `DATABASE_URL` → Your NeonDB connection string
   - `FRONTEND_URL` → Your Vercel frontend URL
   - `NODE_ENV` → `production`

### Environment Variables for Production

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (NeonDB) |
| `PORT` | Server port (default: 3001) |
| `NODE_ENV` | Environment (`development` / `production`) |
| `FRONTEND_URL` | Frontend URL for CORS |

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with hot reload |
| `pnpm start` | Start production server |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:push` | Push schema to database |
| `pnpm db:studio` | Open Drizzle Studio |
| `pnpm db:seed` | Seed database with initial data |

## 📄 License

MIT © [Shubham Bhattog](https://github.com/shubhambhattog)
