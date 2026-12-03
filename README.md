# KroRent — Everything You Need in One Place
> **Rent · Hire · Work · Earn**

KroRent is a modern, full-stack multi-service marketplace platform supporting vehicle rentals, bike rentals, home items & equipment rentals, daily-wage workers, skilled professionals, drivers, caretakers, hotels, flats, and accommodation.

---

## 🛠 Tech Stack

### Frontend
- **Framework:** React + Vite (JavaScript JSX)
- **Styling:** Tailwind CSS, Lucide React
- **Routing:** React Router DOM (centralized in `src/Routes/`)
- **State & Data Fetching:** TanStack React Query
- **Form Handling & Validation:** React Hook Form, Zod, @hookform/resolvers

### Backend
- **Runtime & Language:** Node.js, TypeScript
- **Server Framework:** Express.js
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Authentication:** JWT, bcrypt
- **Validation:** Zod schemas
- **File Uploads:** Multer

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+) running locally or remotely

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

