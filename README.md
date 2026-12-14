# DevicePass

Digital device repair & maintenance history. Two separate projects:

    devicepass/
      backend/    Express + TypeScript + MongoDB API  (http://localhost:4000)
      frontend/   Next.js 14 + Tailwind + Framer Motion app  (http://localhost:3000)

## Run (two terminals)

    # 1. Backend
    cd backend
    npm install
    npm run dev            # needs MongoDB running; settings in backend/.env

    # 2. Frontend
    cd frontend
    npm install
    npm run dev            # settings in frontend/.env.local

Open http://localhost:3000. On first start the backend seeds demo data into an empty
database. Demo logins (password `demo1234`): `ada@example.com` (customer),
`chidi@example.com` (technician) at /login, and `admin@devicepass.app` (admin) at /admin/login.

## Environment files
- `backend/.env`: PORT, MONGODB_URI, MONGODB_DB, JWT_SECRET, CLIENT_ORIGIN, SEED_DEMO
- `frontend/.env.local`: NEXT_PUBLIC_API_URL (backend URL), NEXT_PUBLIC_DEMO
Both folders include a `.env.example` to copy from.

## Deploying
Deploy each folder separately. Set `CLIENT_ORIGIN` on the backend to the frontend's URL
and `NEXT_PUBLIC_API_URL` on the frontend to the backend's URL (rebuild after changing it).
Set `SEED_DEMO=false` and `NEXT_PUBLIC_DEMO=false`, and use a new JWT_SECRET.
