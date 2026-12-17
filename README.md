# PulsePass

**Full-Stack Event Management and Digital Ticketing Platform**

![Java](https://img.shields.io/badge/Java-21-ED8B00)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1.1-6DB33F)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED)
![Backend Tests](https://img.shields.io/badge/Backend_Tests-64%2F64-success)
![Frontend Tests](https://img.shields.io/badge/Frontend_Tests-8%2F8-success)
![Functional Tests](https://img.shields.io/badge/Functional_Checks-19%2F19-success)
![Build](https://img.shields.io/badge/Build-Passing-success)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)
PulsePass is a full-stack web application for event discovery, digital ticket acquisition, event administration, and access control. It integrates a Spring Boot REST API, a responsive React frontend, and a PostgreSQL database using a layered architecture.

Developed as an academic and professional portfolio project at Universidad del Magdalena, Colombia, PulsePass demonstrates end-to-end application development, transactional business logic, role-based security, automated testing, and reproducible local installation.

The platform provides dedicated experiences for customers, event administrators, and access control staff, covering the complete workflow from event publication to digital ticket validation.

![PulsePass homepage](screenshots/01-home.png)

## Table of Contents

- [Project Highlights](#project-highlights)
- [Key Features](#key-features)
- [User Roles](#user-roles)
- [Application Screenshots](#application-screenshots)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Business Logic](#business-logic)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Demo Account Setup](#demo-account-setup)
- [Database Migrations](#database-migrations)
- [Testing and Validation](#testing-and-validation)
- [Security](#security)
- [Technical Skills Demonstrated](#technical-skills-demonstrated)
- [Limitations and Roadmap](#limitations-and-roadmap)
- [Project Status](#project-status)
- [Author and Credits](#author-and-credits)
- [License](#license)

## Project Highlights

| Metric | Result |
| --- | --- |
| Automated backend tests | 64 passed |
| Automated frontend tests | 8 passed |
| Total automated tests | 72 passed |
| Manual functional checks | 19 passed |
| Database migrations | 6 successful |
| Authenticated user roles | 3 |
| Ticket types | 4 |
| Event categories | 6 |
| Application screenshots | 17 |
| Clean installation verification | Completed |
| Concurrent ticket validation | Verified |
| Production frontend build | Successful |

## Key Features

### Event Discovery

- Responsive event catalog.
- Search by event name and related information.
- Category-based filtering.
- Event sorting and upcoming-event filtering.
- Detailed event information.
- Artist profiles and artist-related events.
- Venue information.
- Event imagery based on event categories.
- Optional streaming links.
- Responsive navigation for desktop and mobile devices.

### Authentication and User Management

- User registration.
- Authentication using email or username.
- JWT-based authentication.
- Secure password hashing.
- Role-based access control.
- Protected frontend routes.
- Protected backend endpoints.
- Personal account information.
- Session expiration handling.
- Session cleanup during logout.
- Form validation and error feedback.

### Digital Ticketing

- Simulated ticket acquisition.
- General, VIP, Backstage, and Student ticket types.
- Server-side ticket pricing.
- Unique ticket identifiers.
- Personal ticket history.
- Ticket status filtering.
- Digital tickets with QR codes for paid entries.
- Print-friendly ticket layouts.
- PDF export through the browser print dialog.
- Ticket cancellation subject to business rules.
- Prevention of purchases for unavailable or past events.

### Event Administration

- Administrative event dashboard.
- Event statistics.
- Event category and status distributions.
- Event search and filtering.
- Event creation with start and end dates.
- Venue selection.
- Artist association.
- Event publication.
- Manual event finalization.
- Scheduled event finalization.
- Access to event attendance information.

### Staff Operations

- Dedicated staff dashboard.
- Consultation of paid and used tickets.
- Ticket search by code or customer email.
- Ticket type and status filters.
- Attendance statistics.
- Simulated revenue calculations.
- Attendance progress indicators.
- Camera-based QR code scanning.
- Manual ticket code lookup.
- Explicit confirmation before validating admission.
- Prevention of repeated ticket usage.
- Transactional ticket validation using pessimistic locking.

## User Roles

| Role | Capabilities |
| --- | --- |
| Visitor | Browse public events, artists, and venues; register and sign in. |
| USER | Acquire simulated tickets, manage personal tickets, and access account information. |
| STAFF | Consult paid and used tickets, monitor attendance, and validate admission. |
| ADMIN | Create, publish, manage, and finalize events; access staff operations. |

Newly registered accounts receive the USER role by default.

Administrative and staff permissions are provisioned separately in controlled local environments.

Authorization is enforced by the backend. Frontend route protection provides an additional user interface restriction but is not treated as the primary security boundary.

## Application Screenshots

### Event Discovery

| Event catalog | Event details |
| --- | --- |
| ![Event catalog](screenshots/02-events-catalog.png) | ![Event details](screenshots/03-event-details.png) |

<details>
<summary>Artist directory</summary>

![Artist directory](screenshots/04-artists.png)

</details>

### Authentication and Account

| Sign in | Registration |
| --- | --- |
| ![Sign in](screenshots/05-login.png) | ![Registration](screenshots/06-register.png) |

<details>
<summary>User profile</summary>

![User profile](screenshots/07-user-profile.png)

</details>

### Digital Ticketing

| Ticket acquisition | Digital ticket |
| --- | --- |
| ![Ticket acquisition](screenshots/08-ticket-purchase.png) | ![Digital ticket](screenshots/09-digital-ticket.png) |

<details>
<summary>Personal ticket history</summary>

![Personal tickets](screenshots/10-my-tickets.png)

</details>

### Administration

![Administration dashboard](screenshots/11-admin-dashboard.png)

<details>
<summary>Event creation and management</summary>

![Create event](screenshots/12-create-event.png)

![Manage event](screenshots/13-event-management.png)

</details>

### Staff Operations

![Staff dashboard](screenshots/14-staff-dashboard.png)

| QR validation | Access granted |
| --- | --- |
| ![QR validation](screenshots/15-qr-validation.png) | ![Access granted](screenshots/16-access-granted.png) |

### Responsive Design

<img src="screenshots/17-mobile-view.png" alt="PulsePass mobile homepage" width="320">

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot 4.1.1, Spring MVC, Spring Security, Spring Data JPA, Hibernate, Maven |
| Frontend | React 19, TypeScript 7, Vite 8, Tailwind CSS 4, React Router 8 |
| State management | TanStack Query 5 |
| Form management | React Hook Form 7, Zod 4 |
| Digital tickets | qrcode.react |
| QR scanning | @zxing/browser |
| Database | PostgreSQL 18.6 |
| Database migrations | Flyway |
| Backend testing | JUnit, Spring Boot Test, Testcontainers |
| Frontend testing | Vitest, React Testing Library |
| Infrastructure | Docker, Docker Compose |
| Version control | Git, GitHub |
| Security tooling | Gitleaks, OWASP Dependency-Check, npm audit |
| Typography | Inter, Space Grotesk via Fontsource |

### Backend

The backend provides a REST API implemented with Spring Boot and Java.

Its responsibilities include:

- Authentication and authorization.
- HTTP request processing.
- Business rule enforcement.
- Transaction management.
- Event lifecycle management.
- Ticket acquisition and validation.
- Relational data persistence.
- Scheduled background operations.

### Frontend

The frontend is a responsive single-page application built with React and TypeScript.

Its responsibilities include:

- User interface rendering.
- Client-side routing.
- API integration.
- Authentication state management.
- Form validation.
- Server-state caching.
- Digital ticket rendering.
- Camera-based QR code scanning.
- Administrative and staff dashboards.

### Database

PostgreSQL provides relational persistence for users, profiles, events, artists, venues, and tickets.

Flyway manages versioned database migrations, allowing the application to initialize a new database without manually creating its schema.

## System Architecture

PulsePass follows a layered architecture that separates presentation, security, business logic, and persistence.

```mermaid
flowchart TD
    A[Web Browser] --> B[React and TypeScript Frontend]
    B -->|HTTP / JSON / JWT| C[Spring Security Filter Chain]
    C --> D[REST Controllers]
    D --> E[Service Layer]
    E --> F[JPA Repositories]
    F --> G[(PostgreSQL)]
    H[Flyway Migrations] --> G
    I[Event Lifecycle Scheduler] --> E
```

### Architecture Components

| Component | Responsibility |
| --- | --- |
| Frontend | Presentation, navigation, form validation, and API integration. |
| Security | Authentication, JWT processing, and authorization. |
| Controllers | REST endpoints and HTTP request handling. |
| Services | Business logic and transaction boundaries. |
| Repositories | Database queries and persistence operations. |
| Domain entities | Representation of business objects and relationships. |
| DTOs | Data transfer between API clients and application layers. |
| Database | Relational data storage and integrity constraints. |
| Flyway | Database schema versioning. |
| Scheduler | Automatic finalization of eligible expired events. |

The Vite development server proxies API requests to the Spring Boot backend.

This development configuration simplifies local integration but does not replace a production reverse proxy or production deployment configuration.

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Spring Boot API
    participant D as PostgreSQL

    U->>F: Enter credentials
    F->>B: POST /api/auth/login
    B->>D: Retrieve user information
    D-->>B: User and password hash
    B->>B: Verify credentials
    B-->>F: JWT and expiration
    F->>B: GET /api/auth/me
    B-->>F: User information and roles
    F-->>U: Authenticated application
```

Protected requests include the JWT in the authorization header.

The backend validates authentication and permissions before executing protected operations.

## Business Logic

### Event Categories

The application supports six event categories.

| Category | Description |
| --- | --- |
| MUSIC | Concerts and music festivals. |
| SPORTS | Sports competitions and related events. |
| TECHNOLOGY | Technology conferences and exhibitions. |
| EDUCATION | Educational activities and conferences. |
| CULTURE | Cultural events and exhibitions. |
| ENTERTAINMENT | General entertainment activities. |

### Event Lifecycle

The event domain supports the following statuses:

- DRAFT
- PUBLISHED
- SOLD_OUT
- CANCELLED
- FINISHED

```mermaid
flowchart LR
    A[DRAFT] -->|Publish| B[PUBLISHED]
    B -->|Manual or scheduled finalization| C[FINISHED]
    D[SOLD_OUT] -->|Manual or scheduled finalization| C
```

The diagram represents the implemented publication and finalization workflow.

Additional domain statuses exist, although not every possible transition is exposed through the current administrative interface.

### Event Business Rules

- New events are created with the DRAFT status.
- Event creation requires a future start date.
- The end date must be later than the start date.
- Events are associated with a venue.
- Administrators can associate artists with events.
- Published future events are available for ticket acquisition.
- Events can be finalized manually after their start time.
- Published and sold-out events with an expired end date can be finalized automatically.
- Legacy events without an end date are not automatically finalized.
- Finished and cancelled events are not available for new ticket purchases.

### Automatic Event Finalization

The backend includes a scheduled event lifecycle process.

The scheduler periodically checks for eligible events whose end date has passed.

```mermaid
flowchart TD
    A[Scheduled execution] --> B[Find expired events]
    B --> C{Published or sold out?}
    C -->|Yes| D[Lock and verify event]
    C -->|No| E[Ignore event]
    D --> F{End date reached?}
    F -->|Yes| G[Set status to FINISHED]
    F -->|No| E
    G --> H[Persist changes]
```

The scheduler runs while the backend application is active.

### Ticket Types

| Type | Description |
| --- | --- |
| GENERAL | Standard event admission. |
| VIP | Premium admission category. |
| BACKSTAGE | Backstage admission category. |
| STUDENT | Student ticket category. |

Ticket prices are determined by backend pricing rules.

The current application simulates ticket purchases and does not process real financial transactions.

### Ticket Statuses

| Status | Description |
| --- | --- |
| RESERVED | Reserved ticket. |
| PAID | Ticket available for admission, subject to validation rules. |
| USED | Ticket already validated. |
| CANCELLED | Ticket no longer valid for admission. |

The simulated acquisition workflow creates tickets with the PAID status.

### Ticket Acquisition Rules

Before creating a ticket, the backend verifies:

- The requesting user is authorized.
- The user account is active.
- The event exists.
- The event is published.
- The event has not started.
- The user satisfies the minimum age requirement.
- The venue has available capacity.
- The requested ticket type is supported.

Ticket acquisition uses transactional business logic and event-level locking to coordinate capacity checks.

### Digital Ticket Validation

Digital tickets contain a QR code representing the unique ticket identifier.

The QR code does not contain the customer's personal information.

Staff members can scan the QR code or manually enter the ticket identifier.

```mermaid
sequenceDiagram
    participant S as Staff
    participant F as Frontend
    participant A as REST API
    participant D as PostgreSQL

    S->>F: Scan QR or enter ticket code
    F->>A: Request ticket information
    A->>D: Find ticket
    D-->>A: Ticket information
    A-->>F: Ticket details and status
    S->>F: Confirm admission
    F->>A: Request ticket validation
    A->>D: Lock ticket and verify status

    alt Eligible ticket
        A->>D: Update status to USED
        A-->>F: Validation successful
        F-->>S: Access granted
    else Invalid or previously used ticket
        A-->>F: Validation rejected
        F-->>S: Access denied
    end
```

Validation requires an eligible ticket and event.

The backend rejects tickets that have already been used, cancelled, or are otherwise unavailable for admission.

### Concurrency Control

Ticket validation uses pessimistic database locking within a transaction.

This prevents two concurrent validation requests from successfully using the same ticket in the tested scenario.

An automated concurrency integration test submits two simultaneous validation requests for the same ticket.

The expected and verified outcome is:

| Operation | Result |
| --- | --- |
| First successful validation | Access granted |
| Competing validation | Rejected |
| Final ticket status | USED |

The same ticket-locking mechanism is also used during cancellation operations.

## Project Structure

```text
pulsepass-fullstack/
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |   |   |-- java/com/pulsepass/
|   |   |   |-- resources/
|   |   |       |-- application.yaml
|   |   |       |-- db/migration/
|   |   |
|   |   |-- test/
|   |       |-- java/
|   |       |-- resources/
|   |
|   |-- pom.xml
|   |-- mvnw
|   |-- mvnw.cmd
|
|-- frontend/
|   |-- public/
|   |   |-- images/
|   |
|   |-- src/
|   |   |-- api/
|   |   |-- componentes/
|   |   |-- funcionalidades/
|   |   |-- layouts/
|   |   |-- lib/
|   |   |-- paginas/
|   |   |-- test/
|   |   |-- main.tsx
|   |   |-- router.tsx
|   |   |-- index.css
|   |
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.ts
|
|-- screenshots/
|-- compose.yaml
|-- config-local.example.bat
|-- iniciar-pulsepass.bat
|-- .gitignore
|-- .gitleaksignore
|-- README.md
```

Generated files, installed dependencies, build outputs, and private configuration files are excluded from version control.

## Getting Started

### Prerequisites

The following tools are required for local development:

- Git.
- Java Development Kit 21.
- Node.js compatible with Vite 8.
- npm.
- Docker Desktop with Docker Compose.
- A modern web browser.
- Windows for the provided automated startup script.

The Maven Wrapper is included in the backend, so a separate Maven installation is not required.

Verify the installed tools:

```powershell
git --version
java -version
node --version
npm --version
docker --version
docker compose version
```

### 1. Clone the Repository

```powershell
git clone https://github.com/ggarciaorozco/pulsepass-fullstack.git
cd pulsepass-fullstack
```

### 2. Configure Local Credentials

Create a private configuration file using the provided example:

```powershell
Copy-Item config-local.example.bat config-local.bat
```

Open the configuration file:

```powershell
notepad config-local.bat
```

Configure the following environment variables:

```bat
@echo off

set "DB_URL=jdbc:postgresql://localhost:5432/pulsepass"
set "DB_USERNAME=postgres"
set "DB_PASSWORD=YOUR_DATABASE_PASSWORD"
set "PULSEPASS_JWT_SECRET_BASE64=YOUR_BASE64_SECRET"
```

Replace the placeholder values with your own database password and Base64-encoded JWT signing secret.

If Python is installed, secure random values can be generated using:

```powershell
python -c "import secrets; print(secrets.token_hex(24))"
```

```powershell
python -c "import secrets, base64; print(base64.b64encode(secrets.token_bytes(48)).decode())"
```

The first command generates a random database password.

The second command generates a random Base64-encoded JWT signing secret.

Never commit or share the generated credentials.

The `config-local.bat` file is excluded from Git.

Verify this using:

```powershell
git check-ignore -v config-local.bat
```

### Environment Variables

| Variable | Description |
| --- | --- |
| DB_URL | PostgreSQL JDBC connection URL. |
| DB_USERNAME | PostgreSQL database username. |
| DB_PASSWORD | PostgreSQL database password. |
| PULSEPASS_JWT_SECRET_BASE64 | Base64-encoded JWT signing secret. |
| DB_SHOW_SQL | Optional SQL logging configuration; disabled by default. |

The database password and JWT signing secret must be provided through the environment.

### 3. Automated Startup

Make sure Docker Desktop is running.

From the root directory, execute:

```powershell
.\iniciar-pulsepass.bat
```

The startup script:

1. Loads the private local configuration.
2. Verifies Docker availability.
3. Creates or starts the PostgreSQL container.
4. Waits for PostgreSQL to become available.
5. Installs frontend dependencies when necessary.
6. Starts the Spring Boot backend.
7. Starts the React development server.
8. Opens the application in the browser.

During the first startup, dependency installation and compilation may take additional time.

Wait until both the backend and frontend are ready.

### Local Service Addresses

| Service | Address |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

Open the frontend:

```text
http://localhost:5173
```

### 4. Manual Startup

The application can also be started manually.

#### Start PostgreSQL

Open Command Prompt from the project root:

```bat
call config-local.bat
docker compose up -d
```

Verify the database container:

```bat
docker ps
```

#### Start the Backend

From Command Prompt in the project root:

```bat
call config-local.bat
cd backend
mvnw.cmd spring-boot:run
```

Flyway automatically applies pending database migrations during backend startup.

#### Start the Frontend

Open a separate terminal from the project root:

```powershell
cd frontend
npm ci
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### 5. Stop the Application

Stop the frontend and backend processes using `Ctrl + C` in their respective terminals.

To stop the PostgreSQL container without deleting its data:

```powershell
docker stop pulsepass-db
```

The PostgreSQL volume preserves database information between container restarts.

Do not remove the database volume unless you intentionally want to delete the stored data.

### Troubleshooting

#### PostgreSQL Port Conflict

PulsePass uses PostgreSQL port 5432 by default.

If another PostgreSQL installation is using the same port, identify the listening process:

```powershell
Get-NetTCPConnection -State Listen |
    Where-Object { $_.LocalPort -eq 5432 } |
    Select-Object LocalAddress, LocalPort, OwningProcess
```

Resolve the port conflict before starting the application.

#### Backend Connection Errors

If the frontend reports an API connection error, verify that the Spring Boot backend is running on port 8080.

```powershell
Test-NetConnection localhost -Port 8080
```

#### Database Authentication Errors

Verify that the database credentials match the credentials used when the PostgreSQL volume was initialized.

Changing the password in `config-local.bat` does not automatically change the password of an existing PostgreSQL database.

#### Existing Containers

The startup script uses the container name `pulsepass-db`.

When testing multiple copies of the project, ensure that each environment uses an independent database volume and that existing containers do not conflict.

Do not delete existing containers or volumes without verifying their contents.

#### Empty Event Catalog

A fresh database contains initial artists and venues but no published events.

An empty event catalog is expected until an administrator creates and publishes an event.

#### QR Camera Access

Camera-based QR scanning requires browser permission and a secure browser context.

Localhost is generally supported for local development.

If camera access is unavailable, staff members can use manual ticket code lookup.

## Demo Account Setup

A fresh installation includes:

- Five artists.
- Three venues.
- No predefined users.
- No predefined events.
- No predefined tickets.

This ensures that the application can be initialized without distributing privileged accounts or default passwords.

### 1. Register Demo Accounts

Open the application and register three accounts using the registration form.

| Username | Email | Intended role |
| --- | --- | --- |
| demo_user | demo.user@example.com | USER |
| demo_admin | demo.admin@example.com | ADMIN |
| demo_staff | demo.staff@example.com | STAFF |

Use fictional personal information and choose your own passwords that satisfy the registration requirements.

All newly registered accounts receive the USER role by default.

### 2. Provision Administrative Roles

The following operations are intended exclusively for controlled local development and demonstration environments.

Before assigning roles, verify that the PostgreSQL container belongs to the intended local installation:

```powershell
docker inspect pulsepass-db --format '{{json .Mounts}}'
```

Assign the ADMIN role:

```powershell
docker exec pulsepass-db psql -U postgres -d pulsepass -c "UPDATE users SET role = 'ADMIN' WHERE username = 'demo_admin' AND email = 'demo.admin@example.com';"
```

Assign the STAFF role:

```powershell
docker exec pulsepass-db psql -U postgres -d pulsepass -c "UPDATE users SET role = 'STAFF' WHERE username = 'demo_staff' AND email = 'demo.staff@example.com';"
```

Verify the assigned roles:

```powershell
docker exec pulsepass-db psql -U postgres -d pulsepass -c "SELECT username, role FROM users ORDER BY id;"
```

Expected demo account roles:

| Username | Role |
| --- | --- |
| demo_user | USER |
| demo_admin | ADMIN |
| demo_staff | STAFF |

Sign out and sign in again to obtain an updated JWT.

Direct SQL role provisioning is not exposed through the public application interface.

Production role management would require a dedicated and secured administrative process.

### 3. Create a Demo Event

Sign in using the ADMIN account.

Open the administrative dashboard and create an event.

Example event information:

| Field | Example |
| --- | --- |
| Event code | DEMO-FEST |
| Event name | PulsePass Music Festival |
| Category | MUSIC |
| Description | A live music festival featuring local artists and entertainment. |
| Start date | Select a future date and time. |
| End date | Select a date and time after the start date. |
| Minimum age | 18 |
| Venue | Select an available venue. |

After creating the event:

1. Associate one or more artists.
2. Publish the event.
3. Verify that it appears in the public event catalog.

### 4. Acquire Digital Tickets

Sign out of the ADMIN account and sign in as USER.

1. Open the published event.
2. Select a ticket type.
3. Complete the simulated purchase.
4. Open the digital ticket.
5. Verify that the QR code is displayed.
6. Open the personal ticket history.

No real payment is required or processed.

### 5. Validate Event Admission

Sign out of the USER account and sign in as STAFF.

1. Open the staff dashboard.
2. Search for the event using its event code.
3. Review the paid tickets.
4. Open the QR validation interface.
5. Scan a digital ticket or enter its code manually.
6. Review the ticket information.
7. Confirm admission.
8. Verify that the ticket status changes to USED.
9. Attempt to validate the same ticket again.
10. Verify that the repeated validation is rejected.

The staff dashboard displays updated attendance information.

## Database Migrations

Flyway manages the database schema and initial reference data.

The migrations are located in:

```text
backend/src/main/resources/db/migration/
```

| Version | Description |
| --- | --- |
| V1 | Create schema. |
| V2 | Insert initial artists. |
| V3 | Add streaming URL to event. |
| V4 | Add authentication to users. |
| V5 | Insert initial venues. |
| V6 | Add event end date. |

The migrations are applied automatically when the backend starts.

### Verify Applied Migrations

```powershell
docker exec pulsepass-db psql -U postgres -d pulsepass -c "SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank;"
```

A successfully initialized database should contain six successful migration records.

### Data Integrity

The database schema includes constraints for:

- Unique event identifiers.
- Unique ticket identifiers.
- Unique usernames.
- Unique email addresses.
- Unique venue identifiers.
- Positive venue capacity.
- Non-negative ticket prices.
- Valid user roles.
- Valid event end dates.

These constraints complement application-level validation and help preserve relational data integrity.

## Testing and Validation

PulsePass includes automated backend and frontend tests, together with manual functional verification.

### Test Summary

| Test category | Passed | Failed |
| --- | ---: | ---: |
| Backend automated tests | 64 | 0 |
| Frontend automated tests | 8 | 0 |
| Total automated tests | 72 | 0 |
| Manual functional checks | 19 | 0 |

The automated test suite was successfully executed from a clean clone on December 17, 2026.

### Backend Testing

The backend uses JUnit, Spring Boot Test, and Testcontainers.

Run the backend test suite:

```powershell
cd backend
.\mvnw.cmd clean test
```

Docker Desktop must be running because integration tests use a temporary PostgreSQL container.

Expected result:

```text
Tests run: 64, Failures: 0, Errors: 0, Skipped: 0

BUILD SUCCESS
```

### Backend Test Distribution

| Test class | Tests |
| --- | ---: |
| FlywayMigrationIT | 4 |
| PulsepassApplicationTests | 1 |
| EventArtistIT | 3 |
| EventRepositoryIT | 8 |
| EventSearchIT | 4 |
| TicketRepositoryIT | 10 |
| UserProfileIT | 5 |
| VenuePersistenceTest | 4 |
| EventLifecycleIT | 12 |
| TicketConcurrencyIT | 1 |
| TicketServiceIT | 12 |
| Total | 64 |

### Backend Test Coverage Areas

- Application context initialization.
- Database migration verification.
- Event persistence.
- Artist and event relationships.
- Event searching.
- User and profile persistence.
- Database uniqueness constraints.
- Venue capacity constraints.
- Ticket price constraints.
- Ticket persistence.
- Event lifecycle management.
- Manual event finalization.
- Automatic event finalization.
- Ticket validation rules.
- Prevention of repeated ticket usage.
- Concurrent ticket validation.

The listed test counts represent executed test cases, not a measured percentage of source code coverage.

### Frontend Testing

The frontend uses Vitest and React Testing Library.

Run the frontend test suite:

```powershell
cd frontend
npm test
```

Expected result:

```text
Test Files  3 passed (3)
Tests       8 passed (8)
```

### Frontend Test Distribution

| Test file | Tests |
| --- | ---: |
| Navbar.test.tsx | 4 |
| Boton.test.tsx | 2 |
| Campo.test.tsx | 2 |
| Total | 8 |

The current frontend tests cover navigation and selected reusable user interface components.

### Production Frontend Build

To verify TypeScript compilation and generate the production frontend assets:

```powershell
cd frontend
npm run build
```

The build executes:

```text
tsc -b && vite build
```

Generated files are stored in:

```text
frontend/dist/
```

The production build was successfully generated during the final clean installation verification.

A successful frontend build does not, by itself, constitute a complete production deployment.

### Clean Installation Verification

The final clean-clone verification was completed on December 17, 2026.

The verification environment included:

| Component | Environment |
| --- | --- |
| Operating system | Windows |
| Java | 21 |
| Spring Boot | 4.1.1 |
| PostgreSQL | 18.6 |
| Testcontainers | 2.0.5 |
| Vitest | 5.1.0 |
| Vite | 8.3.7 |
| Infrastructure | Docker Desktop |

The repository was cloned into a separate directory without reusing:

- Existing frontend dependencies.
- Previously compiled backend files.
- Private configuration files.
- The original PostgreSQL database.
- Existing user accounts.
- Existing event or ticket records.

A new database password and JWT signing secret were configured.

The automated startup script successfully initialized an independent PostgreSQL database and started both application layers.

### Final Verification Results

| Verification | Result |
| --- | --- |
| Independent repository clone | Passed |
| Independent PostgreSQL volume | Passed |
| Automated startup | Passed |
| Database initialization | Passed |
| Flyway migrations | 6/6 successful |
| Initial artists | 5 |
| Initial venues | 3 |
| Automated backend tests | 64/64 passed |
| Automated frontend tests | 8/8 passed |
| Manual functional checks | 19/19 passed |
| Concurrent ticket validation | Passed |
| TypeScript compilation | Passed |
| Production frontend build | Passed |
| Git working tree after testing | Clean |

### Manual Functional Verification

The following application operations were successfully verified in the independent environment:

- [x] User registration.
- [x] User authentication.
- [x] User profile access.
- [x] Logout.
- [x] Local role provisioning.
- [x] Administrative dashboard access.
- [x] Event creation.
- [x] Artist association.
- [x] Event publication.
- [x] Public event catalog visibility.
- [x] General ticket acquisition.
- [x] VIP ticket acquisition.
- [x] Digital QR code generation.
- [x] Staff dashboard access.
- [x] Paid ticket consultation.
- [x] Camera-based QR validation.
- [x] Duplicate ticket validation rejection.
- [x] Attendance statistics updates.
- [x] Administrative access restriction for USER accounts.

### Recorded Execution Times

| Operation | Recorded duration |
| --- | ---: |
| Backend clean compilation and tests | 29.016 seconds |
| Frontend tests | 12.07 seconds |
| Vite production build stage | 938 milliseconds |

These durations were recorded during one local execution and may vary depending on hardware, cached dependencies, and system resources.

Integration tests used a temporary PostgreSQL instance managed by Testcontainers.

The application database and the automated testing database remained independent.

These results demonstrate reproducible local installation and successful execution of the current test suite.

They do not constitute a production deployment, exhaustive test coverage, or a comprehensive security certification.

## Security

### Authentication and Authorization

PulsePass incorporates:

- JWT-based authentication.
- Password hashing.
- Role-based authorization.
- Protected REST endpoints.
- Protected frontend routes.
- Token expiration.
- Authentication state management.
- Session cleanup during logout.
- Server-side business rule validation.

### Credential Management

Sensitive configuration is provided through environment variables.

The repository includes an example configuration file but does not intentionally distribute local database passwords or operational JWT signing secrets.

The following files and directories are excluded from version control:

- Private local configuration files.
- Environment files containing credentials.
- Private key files.
- Compiled backend files.
- Frontend dependencies.
- Frontend build output.
- Local development logs.
- IDE configuration files.

SQL logging is disabled by default.

### Repository Secret Scanning

Gitleaks was used to inspect the repository history for potential exposed credentials.

A test-only JWT signing key was identified in the test configuration.

The key is intended exclusively for automated testing and is different from the locally configured operational signing secret.

A specific exception was documented in `.gitleaksignore` for the identified test-only key.

A subsequent repository history scan completed successfully with no additional detected leaks under that configuration.

Secret scanning does not guarantee that all possible sensitive information has been identified.

### Backend Dependency Analysis

OWASP Dependency-Check was used to analyze backend dependencies.

The analysis identified reported vulnerabilities associated with Apache Tomcat 11.0.24.

The embedded Tomcat dependencies were updated to version 11.0.30.

Following the update:

- Backend tests completed successfully.
- Dependency versions were verified.
- A subsequent dependency scan using the available cached vulnerability database reported no vulnerable dependencies.

The result is limited to the vulnerability data and analyzers available during the scan.

The Sonatype OSS Index analyzer was unavailable during the recorded analysis.

### Frontend Dependency Analysis

The frontend dependencies were reviewed using:

```powershell
cd frontend
npm audit
```

No unresolved audit findings were reported during the recorded frontend verification.

Dependency security results can change over time as new vulnerabilities are disclosed.

### Running Security Checks

#### Gitleaks

From the project root:

```powershell
docker run --rm --mount "type=bind,source=$($PWD.Path),target=/repo,readonly" ghcr.io/gitleaks/gitleaks:latest git /repo --gitleaks-ignore-path=/repo/.gitleaksignore --redact=100 --no-banner --log-opts="--all"
```

#### OWASP Dependency-Check

From the backend directory:

```powershell
.\mvnw.cmd org.owasp:dependency-check-maven:13.1.0:check
```

An NVD API key may be required for reliable vulnerability database updates.

If using an API key, provide it through an environment variable rather than committing it to the repository.

#### npm Audit

From the frontend directory:

```powershell
npm audit
```

### Security Scope

The current security measures are appropriate for demonstrating application security concepts in a controlled local environment.

Additional security hardening would be required before exposing the application to real customers or production infrastructure.

## Technical Skills Demonstrated

### Backend Development

- Java programming.
- Object-oriented programming.
- Spring Boot application development.
- REST API design.
- Layered architecture.
- Dependency injection.
- Business logic implementation.
- DTO-based API communication.
- Transaction management.
- Scheduled operations.
- Exception handling.
- Authentication and authorization.

### Frontend Development

- React application development.
- TypeScript.
- Component-based architecture.
- Responsive web design.
- Client-side routing.
- API integration.
- Form validation.
- Server-state management.
- Conditional rendering.
- User interface design.
- QR code generation.
- Browser camera integration.

### Database Development

- PostgreSQL.
- SQL.
- Relational database design.
- Object-relational mapping.
- Entity relationships.
- Database constraints.
- Database migrations.
- Transactional persistence.
- Pessimistic locking.
- Concurrency control.

### Testing and Quality Assurance

- JUnit.
- Spring Boot integration testing.
- Testcontainers.
- Vitest.
- React Testing Library.
- Functional testing.
- Regression testing.
- Concurrency testing.
- Database migration testing.
- Clean installation verification.
- Build validation.

### Security and Infrastructure

- JWT authentication.
- Role-based access control.
- Password hashing.
- Environment-based configuration.
- Docker container management.
- Docker Compose.
- Dependency vulnerability analysis.
- Repository secret scanning.
- Git version control.
- GitHub repository management.
- Automated local startup.

## Limitations and Roadmap

### Current Limitations

- Ticket purchases are simulated.
- No real payment gateway is integrated.
- Ticket pricing is determined by backend rules rather than an advanced pricing management interface.
- The application is designed primarily for local development and portfolio demonstration.
- Administrative and staff roles are provisioned through controlled local database operations.
- The QR code represents a ticket identifier and is not a rotating or cryptographically signed admission token.
- Camera access depends on browser permissions and secure-context requirements.
- Automatic event finalization requires the backend to remain running.
- Legacy events without an end date are excluded from automatic finalization.
- The current validation workflow does not enforce a configurable admission opening window.
- Automated tests cover selected functionality rather than every possible application scenario.
- Production deployment infrastructure has not been implemented.
- A comprehensive production security assessment has not been completed.

### Planned Improvements

- Real payment gateway integration.
- Configurable ticket pricing.
- Advanced event editing.
- Dedicated role management interface.
- Email verification.
- Password recovery.
- Ticket purchase confirmation emails.
- Configurable admission time windows.
- Cryptographically protected or rotating QR codes.
- Expanded API documentation.
- Additional backend and frontend tests.
- End-to-end browser testing.
- Code coverage reporting.
- Continuous integration workflows.
- Automated deployment pipelines.
- Production Docker configuration.
- HTTPS and production reverse proxy configuration.
- Monitoring and structured logging.
- Accessibility improvements.
- Online demonstration environment.

## Project Status

PulsePass is a functional full-stack academic and professional portfolio project.

### Completed

- [x] Backend REST API.
- [x] Responsive React frontend.
- [x] PostgreSQL database integration.
- [x] Database migration management.
- [x] Authentication and authorization.
- [x] Role-based application interfaces.
- [x] Event discovery.
- [x] Event administration.
- [x] Digital ticket acquisition.
- [x] Digital ticket QR generation.
- [x] Camera-based ticket validation.
- [x] Manual ticket validation.
- [x] Duplicate admission prevention.
- [x] Transactional concurrency control.
- [x] Automatic event finalization.
- [x] Administrative dashboard.
- [x] Staff attendance dashboard.
- [x] Docker configuration.
- [x] Automated local startup script.
- [x] Private credential configuration.
- [x] Repository secret scanning.
- [x] Dependency vulnerability analysis.
- [x] Backend automated testing.
- [x] Frontend automated testing.
- [x] Independent clean installation.
- [x] Final functional verification.
- [x] Production frontend build verification.
- [x] Application screenshots.
- [x] Technical documentation.
- [x] Demo account provisioning documentation.

### Future Work

- [ ] Production deployment.
- [ ] Real payment processing.
- [ ] Expanded automated test coverage.
- [ ] Continuous integration and deployment.
- [ ] Advanced production security hardening.
- [ ] Public online demonstration.

## Author and Credits

### Author

**Gabriela Garcia Orozco**

Systems Engineering Student at Universidad del Magdalena, Colombia.

PulsePass was developed as an academic software engineering and professional portfolio project to demonstrate practical experience in full-stack application development.

### Technical Interests

- Java and Spring Boot Development.
- Backend Development.
- Full-Stack Web Development.
- REST API Development.
- Software Architecture.
- SQL and Database Management.
- Python Programming.
- Data Science and Data Analytics.
- Software Testing.
- Application Security.

GitHub: [ggarciaorozco](https://github.com/ggarciaorozco)

### Academic Context

Universidad del Magdalena

Systems Engineering

Santa Marta, Colombia

The project demonstrates the practical application of software engineering principles, relational database management, object-oriented programming, full-stack development, application security, and software quality assurance.

### Image Credits

Event and promotional photography was sourced from [Unsplash](https://unsplash.com/).

Images remain subject to their applicable usage terms and any relevant third-party rights.

Unsplash license information:

https://unsplash.com/license

### Open Source Technologies

PulsePass uses third-party libraries, frameworks, and development tools.

Their respective licenses and ownership remain with their original authors and maintainers.

## License

The original source code of PulsePass is licensed under the MIT License.

See the [LICENSE](LICENSE) file for the full license terms.

Copyright (c) 2026 Gabriela Garcia Orozco.

Third-party libraries, fonts, photographs, and other external assets remain
subject to their respective licenses and usage terms. The MIT License does
not override those third-party rights.

---

Developed by Gabriela Garcia Orozco.

Universidad del Magdalena, Colombia.

Full-Stack Software Engineering Portfolio Project.

Last verified: December 17, 2026.