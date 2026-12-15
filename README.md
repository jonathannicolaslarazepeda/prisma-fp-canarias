# Prisma FP Canarias

Prisma FP Canarias is a collaborative project for managing vocational education information and related processes in the Canary Islands. The repository includes a React frontend and a REST API for academic administration, students, professional training, organizations, internships, employment records, surveys, and access-related data.

The application is developed by the project team and is **a work in progress**. The presence of a module or route does not imply that every workflow has been fully tested or completed.

## Getting Started

These instructions explain how to run the **backend and frontend** in a local development environment.

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) and npm (compatible with the dependencies in `package.json`)
- [PostgreSQL](https://www.postgresql.org/)

### Installing

**1. Clone the repository and open the backend directory.**

```bash
git clone https://github.com/jonathannicolaslarazepeda/prisma-fp-canarias.git
cd prisma-fp-canarias/backend
```

**2. Install dependencies.**

```bash
npm install
```

**3. Configure the environment.**

Create or edit `backend/.env.development` for your local environment. For example:

```dotenv
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1h
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=db_prisma_fp_canarias_dev
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
```

Create the corresponding PostgreSQL database and use your own credentials. **Do not commit passwords or other secrets.** The root `.env.example` targets Docker Compose (including `DB_HOST=db`); use `localhost` for a local PostgreSQL instance.

**4. Apply database migrations and, optionally, seed data.**

```bash
npm run db:migrate
npm run db:seed
```

Migrations define database tables; seeders insert initial/sample data. Review seeders before running them against a database containing existing records.

**5. Start the development server.**

```bash
npm run dev
```

The default development port is `3000`. The server checks its database connection before listening for requests.

**6. Start the frontend in a second terminal.**

From the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```dotenv
VITE_API_URL=http://localhost:3000/api
```

```bash
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). Sign in using a valid development account. Do not publish credentials or JWTs.

## Frontend Overview

The frontend uses React, TypeScript, Vite and Tailwind CSS. The current academic administration implementation includes a login page, authenticated layout, main navigation and secondary navigation for the six academic entities. Other main sections are placeholders in this feature branch, not completed workflows.

| Feature | Implemented interface |
| --- | --- |
| Educational centers | List, search, create, edit and delete |
| Academic years | CRUD, date fields and date-range validation |
| Professional families | CRUD, code, name and optional description |
| Training programs | CRUD, center and family selectors |
| Tutor assignments | CRUD, tutor, program and academic year selectors |
| Student enrollments | CRUD, student, program and academic year selectors, enrollment and graduation dates |

These interfaces have been implemented; complete end-to-end testing remains pending. Forms use reusable CRUD components, confirmation dialogs, loading/error states and related-entity selectors. The frontend stores the JWT session in sessionStorage, attaches Bearer tokens to API requests and clears the session on logout or authenticated 401 responses.

### Frontend structure

```text
frontend/src/
├── components/                   # Shared UI and layout
├── features/
│   ├── auth/
│   ├── educational-administration/ # Shared CRUD components, hooks and types
│   ├── educational-centers/
│   ├── academic-years/
│   ├── professional-families/
│   ├── training-programs/
│   ├── tutor-assignments/
│   └── students-enrollments/
├── services/                     # API and session helpers
└── App.tsx
```

## Backend Overview

The API is built with **Node.js**, **Express**, and **TypeScript**. **Sequelize** provides database models, associations, migrations, and seeders, with **PostgreSQL** used by the application configuration. The project also includes **CORS** and environment-variable configuration through **dotenv**.

### Modules

The backend codebase defines and registers routes for these areas:

| Area | Modules |
| --- | --- |
| Academic administration | Educational centers, academic years, professional families, training programs, tutor assignments, student enrollments |
| Students and profiles | Students, skills, student skills, student interests |
| Consent management | Consents, consent requests |
| Access and administration | Users, roles, permissions, role users, role permissions, authentication tokens |
| Organizations and career outcomes | Companies, internships, employment records |
| Surveys | Surveys, survey questions, survey invitations, survey answers |

The database also contains migrations for supporting data such as audit logs. Some areas may still be evolving.

### Project Structure

```text
backend/
├── database/
│   ├── migrations/       # Database schema changes
│   ├── seeders/          # Initial and sample data
│   └── config.js         # Sequelize CLI configuration
├── docs/                 # Additional project resources
├── src/
│   ├── config/           # Application and database configuration
│   ├── middlewares/      # Express middleware
│   ├── models/           # Shared model associations
│   ├── modules/          # Feature-specific models, routes and logic
│   ├── routes/           # Central API route registration
│   ├── app.ts            # Express application setup
│   └── server.ts         # Server startup and database connection
├── package.json
└── tsconfig.json
```

## API Routes

The application registers its feature routes under the `/api` prefix. Examples include:

```http
GET http://localhost:3000/api/educational-centers
GET http://localhost:3000/api/academic-years
GET http://localhost:3000/api/professional-families
GET http://localhost:3000/api/training-programs
GET http://localhost:3000/api/students
GET http://localhost:3000/api/companies
GET http://localhost:3000/api/internships
GET http://localhost:3000/api/surveys
GET http://localhost:3000/api/consents
```

Other registered route prefixes include `/api/tutor-assignments`, `/api/student-enrollments`, `/api/skills`, `/api/student-skills`, `/api/student-interests`, `/api/consent-requests`, `/api/employment-records`, `/api/survey-questions`, `/api/survey-invitations`, `/api/survey-answers`, `/api/users`, `/api/roles`, `/api/permissions`, `/api/role-users`, `/api/role-permissions`, and `/api/auth-tokens`.

These are registered route prefixes, not a guarantee that every endpoint or HTTP method is implemented or functioning. Consult each module's route definitions for supported operations and request formats.

### Academic administration endpoints

| Resource | Base path |
| --- | --- |
| Educational centers | `/api/educational-centers` |
| Academic years | `/api/academic-years` |
| Professional families | `/api/professional-families` |
| Training programs | `/api/training-programs` |
| Tutor assignments | `/api/tutor-assignments` |
| Student enrollments | `/api/student-enrollments` |

Each resource supports `GET /`, `GET /:id`, `POST /`, `PUT /:id` and `DELETE /:id` relative to its base path. The tutor lookup uses `GET /api/tutor-assignments/tutors` and returns active users assigned the Tutor role. Student selection uses `/api/students` and requires `student:read`.

### Academic associations

| Parent | Child | Foreign key |
| --- | --- | --- |
| Educational center | Training program | `centerId` |
| Professional family | Training program | `familyId` |
| Training program | Tutor assignment | `programId` |
| Academic year | Tutor assignment | `academicYearId` |
| User | Tutor assignment | `tutorId` |
| Training program | Student enrollment | `programId` |
| Academic year | Student enrollment | `academicYearId` |
| Student | Student enrollment | `studentId` |

Each relationship is defined with `hasMany` and its inverse `belongsTo` in Sequelize. Runtime association queries still require verification.

### Authentication and API testing

`POST /api/auth/login` uses HTTP Basic authentication with email and password and returns a JWT, token type and expiration in seconds. `POST /api/auth/register` uses Basic authentication plus `firstName` and `lastName` in the JSON body. Use `Authorization: Bearer <token>` for protected routes. Missing or invalid authentication returns 401; insufficient permissions return 403. Use HTTPS outside local development.

The Bruno collection is located at `backend/docs/bruno/prisma-fp-canarias/`. Open it in Bruno, configure the local API URL and use a valid token without committing it. Verify the CRUD requests and negative authentication/authorization cases. The collection is not evidence that every request has passed.

## RBAC (Role-Based Access Control)

Role-Based Access Control (RBAC) manages access to application resources according to the permissions assigned to each user role.

Users can have multiple roles, and each role can have multiple permissions. Permissions define the operations that users are authorized to perform on application resources.

### Roles

| Role | Description |
| --- | --- |
| Administrator IT | Responsible for system administration and resource management. |
| User | Has limited access to general application resources. |
| Tutor | Has access to academic information and assigned resources. |
| Administrator College | Responsible for managing resources associated with their educational center. |

### Permission Matrix

The following tables describe the proposed access control policy for each application module.

Permissions follow the `resource:action` naming convention.

The supported CRUD actions are:

- `create`: Create new records.
- `read`: Retrieve existing records.
- `update`: Modify existing records.
- `delete`: Delete existing records.

**Legend:**

- ✅ Permission granted.
- ❌ Permission denied.
- \* Access restricted to the corresponding educational center or assigned resources.

Restricted permissions require additional authorization checks because RBAC alone does not enforce resource ownership or assignment restrictions.

The existing `bearerAuth` middleware validates JWTs, and `authorize` retrieves current permissions through `RbacService.getUserPermissions`. The academic matrix below matches the reviewed seed assignments at the permission-code level; starred resource restrictions remain pending. Other matrices describe the team's proposed policy and may differ from the actual seed data. In particular, permissions 45–73 are defined but not granted in the reviewed role-permission seeder.

Frontend write controls are currently provisional; dynamic permission-based visibility and a proposed `/api/auth/me` endpoint are not implemented. The backend remains responsible for authorization.


#### Access and Administration  - Jonathan Lara

The access and administration module manages users, roles, permissions, and the relationships between users and roles, and between roles and permissions.

| Permission | Administrator IT | User | Tutor | Administrator College |
| --- | :---: | :---: | :---: | :---: |
| `user:read` | ✅ | ✅ | ✅ | ✅ |
| `user:create` | ✅ | ❌ | ✅ | ❌ |
| `user:update` | ✅ | ✅ | ✅ | ❌ |
| `user:delete` | ✅ | ❌ | ✅ | ❌ |
| `role:read` | ✅ | ✅ | ✅ | ✅ |
| `role:create` | ✅ | ❌ | ❌ | ❌ |
| `role:update` | ✅ | ❌ | ❌ | ❌ |
| `role:delete` | ✅ | ❌ | ❌ | ❌ |
| `permission:read` | ✅ | ✅ | ✅ | ✅ |
| `permission:create` | ✅ | ❌ | ❌ | ❌ |
| `permission:update` | ✅ | ❌ | ❌ | ❌ |
| `permission:delete` | ✅ | ❌ | ❌ | ❌ |
| `role-permission:read` | ✅ | ✅ | ✅ | ✅ |
| `role-permission:create` | ✅ | ❌ | ❌ | ❌ |
| `role-permission:update` | ✅ | ❌ | ❌ | ❌ |
| `role-permission:delete` | ✅ | ❌ | ❌ | ❌ |
| `role-user:read` | ✅ | ✅ | ✅ | ✅ |
| `role-user:create` | ✅ | ❌ | ❌ | ❌ |
| `role-user:update` | ✅ | ❌ | ❌ | ❌ |
| `role-user:delete` | ✅ | ❌ | ❌ | ❌ |

#### Academic Administration - Victor Manuel García

The academic administration module includes educational centers, academic years, professional families, training programs, tutor assignments, and student enrollments.

| Permission | Administrator IT | User | Tutor | Administrator College |
| --- | :---: | :---: | :---: | :---: |
| `educational-center:read` | ✅ | ✅ | ✅ | ✅ |
| `educational-center:create` | ✅ | ❌ | ❌ | ❌ |
| `educational-center:update` | ✅ | ❌ | ❌ | ✅* |
| `educational-center:delete` | ✅ | ❌ | ❌ | ❌ |
| `academic-year:read` | ✅ | ✅ | ✅ | ✅ |
| `academic-year:create` | ✅ | ❌ | ❌ | ❌ |
| `academic-year:update` | ✅ | ❌ | ❌ | ❌ |
| `academic-year:delete` | ✅ | ❌ | ❌ | ❌ |
| `professional-family:read` | ✅ | ✅ | ✅ | ✅ |
| `professional-family:create` | ✅ | ❌ | ❌ | ❌ |
| `professional-family:update` | ✅ | ❌ | ❌ | ❌ |
| `professional-family:delete` | ✅ | ❌ | ❌ | ❌ |
| `training-program:read` | ✅ | ✅ | ✅ | ✅ |
| `training-program:create` | ✅ | ❌ | ❌ | ❌ |
| `training-program:update` | ✅ | ❌ | ❌ | ❌ |
| `training-program:delete` | ✅ | ❌ | ❌ | ❌ |
| `tutor-assignment:read` | ✅ | ❌ | ✅* | ✅* |
| `tutor-assignment:create` | ✅ | ❌ | ❌ | ✅* |
| `tutor-assignment:update` | ✅ | ❌ | ❌ | ✅* |
| `tutor-assignment:delete` | ✅ | ❌ | ❌ | ✅* |
| `student-enrollment:read` | ✅ | ❌ | ✅* | ✅* |
| `student-enrollment:create` | ✅ | ❌ | ❌ | ✅* |
| `student-enrollment:update` | ✅ | ❌ | ❌ | ✅* |
| `student-enrollment:delete` | ✅ | ❌ | ❌ | ❌ |

### Student, Skills and Consent Management - Jaime Leonardo Pegarido Lommen

Manages student information, skills, interests, consents, and consent requests, defining access permissions for each user role.

| Permission | Administrator IT | User | Tutor | Administrator College |
|---|:---:|:---:|:---:|:---:|
| `student:read` | ✅ | ✅ | ✅* | ✅* |
| `student:create` | ✅ | ❌ | ❌ | ✅* |
| `student:update` | ✅ | ❌ | ✅* | ✅* |
| `student:delete` | ✅ | ❌ | ❌ | ❌ |
| `skill:read` | ✅ | ✅ | ✅ | ✅ |
| `skill:create` | ✅ | ❌ | ❌ | ❌ |
| `skill:update` | ✅ | ❌ | ❌ | ❌ |
| `skill:delete` | ✅ | ❌ | ❌ | ❌ |
| `student-skill:read` | ✅ | ✅ | ✅* | ✅* |
| `student-skill:create` | ✅ | ❌ | ✅* | ✅* |
| `student-skill:update` | ✅ | ❌ | ✅* | ✅* |
| `student-skill:delete` | ✅ | ❌ | ❌ | ❌ |
| `student-interest:read` | ✅ | ✅ | ✅* | ✅* |
| `student-interest:create` | ✅ | ❌ | ✅* | ✅* |
| `student-interest:update` | ✅ | ❌ | ✅* | ✅* |
| `student-interest:delete` | ✅ | ❌ | ❌ | ❌ |
| `consent:read` | ✅ | ❌ | ✅* | ✅* |
| `consent:create` | ✅ | ❌ | ❌ | ❌ |
| `consent:update` | ✅ | ❌ | ❌ | ❌ |
| `consent:delete` | ✅ | ❌ | ❌ | ❌ |
| `consent-request:read` | ✅ | ❌ | ✅* | ✅* |
| `consent-request:create` | ✅ | ❌ | ❌ | ✅* |
| `consent-request:update` | ✅ | ❌ | ❌ | ✅* |
| `consent-request:delete` | ✅ | ❌ | ❌ | ❌ |

### Companies, Internships, Employment Records and Surveys - Daniel Rodríguez Yim

Manages internship companies, student internships (including whether the student was later hired by that company), employment records and graduate surveys (questions, invitations and answers), defining access permissions for each user role.

| Permission | Administrator IT | User | Tutor | Administrator College |
|---|:---:|:---:|:---:|:---:|
| `company:read` | ✅ | ❌ | ✅ | ❌ |
| `company:create` | ✅ | ❌ | ✅ | ❌ |
| `company:update` | ✅ | ❌ | ✅ | ❌ |
| `company:delete` | ✅ | ❌ | ❌ | ❌ |
| `internship:read` | ✅ | ❌ | ✅* | ❌ |
| `internship:create` | ✅ | ❌ | ✅* | ❌ |
| `internship:update` | ✅ | ❌ | ✅* | ❌ |
| `internship:delete` | ✅ | ❌ | ❌ | ❌ |
| `internship:stats` | ✅ | ❌ | ❌ | ✅ |
| `employment-record:read` | ✅ | ❌ | ✅* | ❌ |
| `employment-record:create` | ✅ | ❌ | ✅* | ❌ |
| `employment-record:update` | ✅ | ❌ | ✅* | ❌ |
| `employment-record:delete` | ✅ | ❌ | ❌ | ❌ |
| `survey:read` | ✅ | ❌ | ❌ | ✅ |
| `survey:create` | ✅ | ❌ | ❌ | ❌ |
| `survey:update` | ✅ | ❌ | ❌ | ❌ |
| `survey:delete` | ✅ | ❌ | ❌ | ❌ |
| `survey-question:read` | ✅ | ❌ | ❌ | ✅ |
| `survey-question:create` | ✅ | ❌ | ❌ | ❌ |
| `survey-question:update` | ✅ | ❌ | ❌ | ❌ |
| `survey-question:delete` | ✅ | ❌ | ❌ | ❌ |
| `survey-invitation:read` | ✅ | ❌ | ❌ | ✅ |
| `survey-invitation:create` | ✅ | ❌ | ❌ | ✅ |
| `survey-invitation:update` | ✅ | ❌ | ❌ | ❌ |
| `survey-invitation:delete` | ✅ | ❌ | ❌ | ❌ |
| `survey-answer:read` | ✅ | ❌ | ❌ | ✅ |
| `survey-answer:create` | ✅ | ❌ | ❌ | ❌ |
| `survey-answer:update` | ✅ | ❌ | ❌ | ❌ |
| `survey-answer:delete` | ✅ | ❌ | ❌ | ❌ |

\* Only for students in the tutor's assigned cycles (HU-04). This is enforced in code through TutorAssignment, not by the permission itself.

`internship:stats` protects `GET /internships/hiring-rate` (HU-10 indicator). `survey:read` also covers `GET /surveys/active` and `GET /surveys/:id/summary`, and `survey-invitation:create` covers `POST /survey-invitations/batch` (sending survey links).

Graduates answer surveys through two public routes that need no permission or login: `GET /survey-invitations/token/:token` and `POST /survey-answers/token/:token`. The token in the link is their only credential.


## Running the Tests

The current backend `package.json` **does not provide an automated `test` script**. Available commands include:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the development server with file watching |
| `npm run dev:test` | Start the server using the test environment; **not** an automated test suite |
| `npm run build` | Compile the TypeScript project |
| `npm start` | Run the compiled server |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:migrate:status` | Show migration status |
| `npm run db:migrate:undo` | Revert all migrations (destructive; development only) |
| `npm run db:seed` | Run all seeders |
| `npm run db:seed:undo` | Undo seeders |

To build and run the compiled application:

```bash
npm run build
npm start
```

### Frontend checks

```bash
cd frontend
npm run lint
npm run build
```

### Verification status

- Backend `npm run build`: passed in the current feature branch.
- Frontend `npm run build`: passed in the current feature branch.
- Educational center interface: initial runtime check reported successful.
- Full CRUD verification for all six entities, lint, Bruno 401/403 checks and resource-level restrictions: pending verification.
- Tutor seed data: the reviewed assignment references user 1, whose seeded role is User, not Tutor. A valid tutor test account is needed; do not change shared user roles without coordination.
- Seeder rollback: the reviewed permission and role-permission seeders have incomplete `down` operations. Review before running undo commands.

## Deployment

The repository includes `compose.yaml`, backend and frontend Dockerfiles, a root `.env.example` and a Caddyfile. Docker Compose defines a PostgreSQL 17 database, an Express backend and a Caddy frontend serving the compiled React application. Caddy proxies `/api` and `/images` to the backend.

From the repository root, copy `.env.example` to `.env` and configure a strong database password and JWT secret. Use `DB_HOST=db`, `VITE_API_URL=/api`, and set `SITE_ADDRESS` to the deployment hostname for HTTPS (the example `:80` is HTTP only). Configure DNS, certificate trust and reachable ports as appropriate for IsardVDI.

```bash
cp .env.example .env
# Edit .env before starting the services.
docker compose up -d --build
docker compose exec backend npm run db:migrate
docker compose ps
```

For a new demonstration database only, run `docker compose exec backend npm run db:seed` after reviewing the seed data. Do not reseed an existing database blindly. Verify HTTPS, login and academic data retrieval in the deployed environment. Deployment commands are based on the repository configuration; the current branch has not yet been verified on IsardVDI.

## Built With

- [React](https://react.dev/) — frontend UI
- [Vite](https://vite.dev/) — frontend tooling
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Docker Compose](https://docs.docker.com/compose/) and [Caddy](https://caddyserver.com/) — deployment infrastructure
- [Bruno](https://www.usebruno.com/) — API request collection

- [Node.js](https://nodejs.org/) — JavaScript runtime
- [Express](https://expressjs.com/) — HTTP API framework
- [TypeScript](https://www.typescriptlang.org/) — Typed application code
- [Sequelize](https://sequelize.org/) and Sequelize CLI — ORM and database migrations
- [PostgreSQL](https://www.postgresql.org/) — Relational database
- [dotenv](https://github.com/motdotla/dotenv) — Environment configuration

## Contributing

Development is collaborative. Work on a dedicated feature or documentation branch and open a Pull Request targeting `develop` for review. Keep changes scoped to the relevant task and avoid committing credentials or local environment files.

## Versioning

The backend's `package.json` currently specifies version `1.0.0`. A separate release-tagging policy has not been established in the reviewed files.

## Authors

- Jonathan Nicolas Lara Zepeda
- Victor Manuel Garcia Batista
- Daniel Rodriguez Yim
- Jaime Leonardo Pegarido Lommen

## Collaborator and Professor

- **Tiburcio Cruz Ravelo** — Project collaborator and professor

## License

The backend `package.json` declares the **ISC** license. Refer to the repository for any additional licensing information.

## Acknowledgments

Thanks to the entire Prisma FP Canarias team and to Tiburcio Cruz Ravelo for his collaboration and guidance.



## User Administration

The **Administrator** menu is displayed to accounts with the `Administrator IT` role.

From this section, administrators can invite users by providing only their email address, edit user profiles and roles, and deactivate or reactivate accounts. Invited users receive a single-use activation link, valid for 24 hours, to complete their first name, last name, and password.

Account changes, invitations, activations, role changes, and status changes are recorded in `audit_logs`. Deactivation also invalidates access for existing JWT tokens on the next protected request.

### Email Configuration

Emails are sent through the Resend API. Configure the following environment variables in `backend/.env` (or in the deployment environment):


```dotenv
RESEND_API_KEY=re_xxxxxxxxx
MAIL_FROM=PRISMA FP Canarias <no-reply@tu-dominio-verificado.es>
FRONTEND_URL=https://tu-frontend.example
```

In development, if RESEND_API_KEY and MAIL_FROM are not configured, the activation link is displayed in the backend console.

In production, email delivery is mandatory, and the invitation creation process is rolled back if the email cannot be sent.

### Applying the Migration

After updating the code, run:

```bash
cd backend
npm run db:migrate
```

The migration allows accounts pending activation to exist without a first name, last name, or password. Existing users retain their current data.
