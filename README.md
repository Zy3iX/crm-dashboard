## Tour CRM - Internal Travel Agency CRM

## Overview

This project represents and shows my skills in Fullstack projects and my building skills CRM platforms experience. CRM dashboard is platform to handle leads from landing form and making a better experience for both managers and potential clients tour bookings, instead of just IG chat. This project is nothing else but a personal desire. Full-stack CRM project built with Next.js (App Router), TypeScript, and MongoDB, focused on production grade auth, access control, and API security.

> **Status:** In active development (MVP & deployment in progress).

## Security & Architecture Highlights

- **Custom session Auth:** `crypto.scrypt` for password hashing using recommended standards options for hashing with a random salt for scattering the password (16-byte random salt, `timingSafeEqual`) also dummy-hash mitigation against timing-based user email enumeratrion on login.
- **Server-side sessions:** 32-byte random tokens stored as SHA-256 hashes in MongoDB with TTL index and explicit `expiresAt` validaiton, `HttpOnly` and `SameSite=Lax` cookies.
- **Defense in Depth:** Route protection using `proxy.ts` + Server component Data Access Layer (DAL) + fail-closed RBAC
- **API Hardening:** Strcit Zod input validations (protection from Mass Assignment CWE-915), MongoDB `E11000` race-condition handling on registration, and Open-Redirect validation (CWE 601), and client-only DTOs;

## Progress

### Backend

- [x] Mongoose `User` & `Session` models with unique/TTL indexes
- [x] Custom password hashing (`scrypt`, `timingSafeEqual`, `DUMMY_PASSWORD_HASH`)
- [x] Auth API: `POST /api/auth/register`, `/login`, `/logout`
- [x] Server-side DAL (`verifySession`) & Next.js `proxy.ts` guard
- [x] Protected CRM API (`/api/clients`, `/api/clients/[clientId]`, `/api/dashboard/summary`) + public `POST /api/leads`
- [x] Fail-closed RBAC (`admin` / `manager`) with `401` / `403` separation
- [ ] `AuditLog` model & `PATCH /api/clients/[clientId]` with Hybrid Ownership
- [ ] Atomic lead takeover (`POST /api/clients/[clientId]/takeover`)
- [ ] Basic login rate limiting & public MVP deployment

### Frontend

- [x] Dashboard layout with Server Component session check & client DTOs
- [x] Login flow (`/login`) with React Hook Form, Zod, safe redirect & toast feedback
- [x] App header, profile dropdown & verified logout flow
- [x] Clients table & dashboard overview UI (TanStack Query/Table, shadcn/ui)
- [ ] Client editing & lead takeover UI wired to `PATCH` / `takeover`
- [ ] Public lead submission form

### Security & Testing

- [x] Unit tests for RBAC (`permissions.test.ts`), Open Redirect (`getSafeRedirect.test.ts`), and password hashing (`password.test.ts`)
- [x] Timing-enumeration verification on `/api/auth/login`
- [ ] Integration tests for ownership & atomic takeover
- [ ] Architecture diagram & live demo with synthetic data

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone [https://github.com/Zy3iX/crm-dashboard.git](https://github.com/Zy3iX/crm-dashboard.git)
   cd crm-dashboard
   npm install
   ```
2. Create .env.local in the project root:
    ``` MONGODB_URI=your_mongodb_connection_string ```

3. Run the dev server and tests:
    ``` 
    npm run dev
    npm test
    ```
