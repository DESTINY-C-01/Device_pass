# DevicePass frontend

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · Lucide. Talks to `../backend` over HTTP.

    npm install && npm run dev      # http://localhost:3000
    npm run typecheck

Set `NEXT_PUBLIC_API_URL` in `.env.local` to the backend URL.

## Structure
    app/            routes: /, /login, /dashboard/*, /technician/*, /admin/*
    components/     ui primitives, landing, dashboard, device
    lib/api.ts      fetch wrapper + token handling
    lib/auth.tsx    session (login/signup/logout) + role Guard
    lib/store.tsx   data cache + actions that call the API
