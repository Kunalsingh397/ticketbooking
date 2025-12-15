# Ticket Booking System (MERN)

This workspace contains a MERN (MongoDB Atlas, Express, React, Node) ticket booking system starter.

Folders:
- `backend/` — Express API, Mongoose models, auth, shows, bookings.
- `frontend/` — React app using Material-UI, pages and components.

Quick start:

1. Create a MongoDB Atlas cluster and get the connection string.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and `JWT_SECRET`.

Backend:
```bash
cd backend
npm install
npm run dev   # requires nodemon
```

Frontend:
```bash
cd frontend
npm install
npm start
```

Notes:
- API routes: `/api/auth`, `/api/shows`, `/api/bookings`.
- Frontend expects the backend at `http://localhost:5000` (see `frontend/package.json` proxy).
- Seed shows: `POST /api/shows/seed` (dev only).
