# DevicePass backend

Express + TypeScript + MongoDB. JWT (Bearer) auth, bcrypt passwords, zod validation, helmet, CORS, login rate limiting.

    npm install && npm run dev      # tsx watch, port 4000
    npm run build && npm start      # compiled output in dist/

## Structure
    src/index.ts        app bootstrap, middleware, route mounting
    src/config.ts       env loading + startup checks
    src/db.ts           Mongo connection, indexes, demo seed, id generators
    src/auth.ts         hashing, JWT, requireAuth / requireTech middleware
    src/http.ts         ApiError, async wrapper, error handler
    src/models.ts       document types
    src/routes/         auth, bootstrap, devices, repairs, maintenance, reminders, admin

## API (all under /api, JSON)
    POST   /auth/signup | /auth/login          -> { user, token }   (login rejects admin accounts)
    POST   /auth/admin/login                   -> { user, token }   (admin accounts only)
    GET    /auth/me
    GET    /bootstrap                          role-scoped data for the client
    POST   /devices            DELETE /devices/:id
    POST   /repairs            PATCH  /repairs/:id     {action:"advance"} | {action:"note",text}
    POST   /maintenance        (verified technician)
    PATCH  /reminders/:id      (toggle done)
    PATCH  /admin/users/:id    {active?, verified?}    (admin)
    GET    /health

## Rules enforced here
Customers only see and change their own data; technicians must be admin-verified to update
repairs; admins manage users; suspended users are rejected on their next request.
