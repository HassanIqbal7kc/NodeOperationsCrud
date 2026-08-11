# Node.js Login & CRUD API

This project is a user authentication and CRUD API built with Node.js, Express, MySQL, Joi, and bcrypt.

## Quick Start

1. Copy the example environment file:
   - Copy `src/.env.example` to `src/.env`
2. Update the database credentials and JWT secret in `src/.env`
3. Open a terminal in the `src` folder:
   - `cd src`
4. Install dependencies:
   - `npm install`
5. Start the server:
   - `npm start`

> If you want live reload during development, use:
> `npm run dev`

## Environment Variables

The app uses the following environment variables in `src/.env`:

- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_DEV_NAME`
- `DB_QA_NAME`
- `DEFAULT_ENV`
- `PORT`
- `JWT_SECRET`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

## API Overview

### Auth routes
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/verify-otp`
- `POST /api/auth/reset-password`

### Protected user routes
- `GET /api/users/`
- `GET /api/users/profile`
- `PUT /api/users/profile-update`
- `PUT /api/users/update-password`
- `DELETE /api/users/delete`

> Protected routes require an `Authorization` header:
> `Authorization: Bearer <token>`

## Notes

- The app expects a MySQL database to be available.
- The server loads `src/.env` and starts on port `3000` by default.
- Passwords are hashed with bcrypt.
- Logout invalidates the current JWT token.


