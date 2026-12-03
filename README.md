# BrightSmile Dental — Angular Frontend

**Dental appointment management | Angular · TypeScript · REST APIs · JWT**

BrightSmile Dental is a full-stack dental management portfolio project with separate Angular and ASP.NET Core repositories. The frontend provides role-oriented interfaces for **patients, dentists and administrators**.

[Live frontend](https://brightsmiledentalfrontend.netlify.app/) · [Backend API repository](https://github.com/AriesMaster/BrightSmileDentalBackEnd) · [Portfolio case study](https://thabo.netlify.app/brightsmile.html)

> **Project status:** Live in production. The Angular frontend is hosted on Netlify and connected to the ASP.NET Core API hosted on Render. BrightSmile Dental is a full-stack portfolio project that continues to receive feature updates and improvements.

## What the application covers

| Area | Workflow |
| --- | --- |
| Public site | Home, dental services catalogue and practice information |
| Authentication | Patient registration, login and role-protected routes |
| Patients | Patient dashboard, availability-based appointment booking and profile management |
| Dentists | Dentist dashboard and assigned-appointment workflows |
| Administration | Admin dashboard, patient and dentist management, service management, and date-filtered analytics with CSV export |
| Shared UI | Navigation, forms, responsive layouts and API communication |

The backend enforces authorization and booking rules. Frontend route guards improve navigation but **do not replace server-side authorization**.

## Technology

- Angular 21.2, Angular Material, TypeScript and RxJS
- HTML, CSS/SCSS, Angular routing and forms
- HTTP integration with an ASP.NET Core 10 REST API
- JWT bearer authentication and role-aware navigation
- Netlify frontend hosting
- PostgreSQL (Supabase) accessed **through the backend**, not directly from the browser

## System overview

```text
Browser
  |
  v
Angular SPA (Netlify / local development)
  | HTTPS + JSON + Authorization: Bearer <token>
  v
ASP.NET Core 10 Web API (Render)
  | Entity Framework Core / Npgsql
  v
Supabase PostgreSQL
```

See the [backend README](https://github.com/AriesMaster/BrightSmileDentalBackEnd#readme) for the data model, endpoints, role permissions, scheduling rules and manual API verification.

## Run locally

Install a Node.js version supported by Angular 21.2 and npm. The repository root is documentation only; install dependencies in the nested application workspace, not at the root. Run the frontend commands from the nested workspace that contains `angular.json` and `package-lock.json`.

```bash
git clone https://github.com/AriesMaster/BrightSmileDentalFrontEnd.git
cd BrightSmileDentalFrontEnd/BrightSmileDentalFrontEnd
npm ci
```

Start the backend using the [backend setup instructions](https://github.com/AriesMaster/BrightSmileDentalBackEnd#local-development). Set `apiUrl` in `src/assets/environments/environment.ts` to your local backend URL, including the `/api` suffix.

```bash
npm start
```

Open http://localhost:4200. Use `npm run build` for a production build and `npm test` to invoke the configured test runner. The production build uses `src/assets/environments/environment.prod.ts`, which points to the Render API.

## Security and engineering notes

- The API, not the Angular client, is responsible for enforcing role and resource authorization.
- Never embed database credentials or JWT signing keys in frontend code.
- Avoid logging access tokens or sensitive patient information.
- Verify the frontend's environment-specific API URL and CORS settings when deploying.

## Roadmap

- [x] Deploy the frontend and backend and connect them in production.
- [ ] Add project screenshots and an accurate feature walkthrough.
- [ ] Expand automated component/service coverage and browser end-to-end tests.
- [x] Add GitHub Actions build/test checks.
- [ ] Verify deployment gates and browser smoke tests.

## Related repositories

- [BrightSmile Dental Backend](https://github.com/AriesMaster/BrightSmileDentalBackEnd)
- [Developer GitHub profile](https://github.com/AriesMaster)

## Developer

**Thabo Tankiso Mavundza** — Junior Full-Stack Software Developer  
Angular · TypeScript · C# · ASP.NET Core · EF Core · PostgreSQL

## Production engineering release — 3 December 2026

Both reviewed applications are deployed. Backend and frontend post-merge CI passed; the backend pre-merge suite reported 37 passing tests (zero failures/skips). Public homepage, mobile login/registration, direct route navigation and services API checks passed. Actual browser smoke tests successfully signed in, loaded role-specific dashboard data and signed out for Admin, Dentist and Patient using public demo accounts.

- [Backend PR #15](https://github.com/AriesMaster/BrightSmileDentalBackEnd/pull/15) · [CI](https://github.com/AriesMaster/BrightSmileDentalBackEnd/actions/runs/47130837935).
- [Frontend PR #13](https://github.com/AriesMaster/BrightSmileDentalFrontEnd/pull/13) · [CI](https://github.com/AriesMaster/BrightSmileDentalFrontEnd/actions/runs/47132260192).
- Extracted appointment policy and service; centralized ProblemDetails errors; atomic password reset consumption and reserved demo identity protection.
- Added PostgreSQL-backed integration tests and appointment date index. Production index and matching EF migration history verified; no fresh backup was taken for this additive migration.
- Render deploys after CI passes, with /health/ready configured. Liveness and readiness returned HTTP 200; readiness initially returned 503 then recovered.
- Frontend: removed redundant tracked root dependencies (7,644 files), consolidated authentication SCSS and fixed Netlify SPA fallback.

Remaining: production mutation and cross-role negative testing, trusted-proxy/account-level throttling (current limits are intentionally shared), JWT storage/revocation, preview CORS, SMTP verification and intermittent readiness/Kerberos library investigation. Public demo business records were not deliberately changed during smoke testing.

[Live application](https://brightsmiledentalfrontend.netlify.app/) · [Case study](https://thabo.netlify.app/brightsmile.html) · [Release verification](https://github.com/AriesMaster/BrightSmileDentalBackEnd/blob/master/docs/RELEASE-VERIFICATION.md) · [Technical debt](https://github.com/AriesMaster/BrightSmileDentalBackEnd/blob/master/docs/technical-debt-review-2026-12-03.md)
