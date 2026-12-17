# PulsePass

**Full-Stack Event Management and Digital Ticketing Platform**

![Java](https://img.shields.io/badge/Java-21-ED8B00)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1.1-6DB33F)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED)

PulsePass is a full-stack web application for event discovery, digital ticket acquisition, event administration, and access control. It integrates a Spring Boot REST API, a responsive React frontend, and a PostgreSQL database using a layered architecture.

Developed as an academic and professional portfolio project at Universidad del Magdalena, Colombia, PulsePass demonstrates end-to-end application development, transactional business logic, role-based security, automated testing, and local deployment.

![PulsePass homepage](screenshots/01-home.png)

## Table of Contents

- [Key Features](#key-features)
- [User Roles](#user-roles)
- [Application Screenshots](#application-screenshots)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Business Logic](#business-logic)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database Migrations](#database-migrations)
- [Testing and Validation](#testing-and-validation)
- [Security](#security)
- [Limitations and Roadmap](#limitations-and-roadmap)
- [Author and Credits](#author-and-credits)

## Key Features

### Event Discovery

- Responsive event catalog with search, category filters, sorting, and upcoming-event filtering.
- Event details, artist profiles, and venue information.
- Event imagery and optional streaming links.

### User Management

- User registration and authentication.
- JWT-based session management.
- Role-based access control.
- Personal user profiles.
- Secure password hashing.
- Responsive authentication forms.

### Digital Ticketing

- Simulated ticket acquisition with General, VIP, Backstage, and Student ticket types.
- Personal ticket history and status filtering.
- Digital tickets with QR codes for paid entries.
- Print-friendly ticket layout and PDF export through the browser print dialog.
- Ticket cancellation subject to business rules.

### Administration

- Event dashboard with status and category distributions.
- Event creation with start and end dates.
- Event publication and artist association.
- Manual and scheduled event finalization.

### Access Control

- Staff dashboard with ticket counts, simulated revenue, and attendance progress.
- Camera-based QR scanning and manual ticket code lookup.
- Explicit confirmation before marking a ticket as used.
- Transactional validation with pessimistic locking to prevent duplicate admission.

## User Roles

| Role | Capabilities |
| --- | --- |
| Visitor | Browse public events, artists, and venues; register and sign in. |
| USER | Acquire simulated tickets, manage personal tickets, and access account information. |
| STAFF | Consult paid and used tickets, monitor attendance, and validate admission. |
| ADMIN | Create, publish, manage, and finalize events; access staff operations. |

## Application Screenshots

### Event Discovery

| Event Catalog | Event Details |
| --- | --- |
| ![Event catalog](screenshots/02-events-catalog.png) | ![Event details](screenshots/03-event-details.png) |

<details>
<summary>Artist Directory</summary>

![Artist directory](screenshots/04-artists.png)

</details>

### Authentication and Account

| Sign In | Registration |
| --- | --- |
| ![Sign in](screenshots/05-login.png) | ![Registration](screenshots/06-register.png) |

<details>
<summary>User Profile</summary>

![User profile](screenshots/07-user-profile.png)

</details>

### Digital Ticketing

| Ticket Acquisition | Digital Ticket |
| --- | --- |
| ![Ticket acquisition](screenshots/08-ticket-purchase.png) | ![Digital ticket](screenshots/09-digital-ticket.png) |

<details>
<summary>Personal Ticket History</summary>

![Personal tickets](screenshots/10-my-tickets.png)

</details>

### Administration

![Administration dashboard](screenshots/11-admin-dashboard.png)

<details>
<summary>Event Creation and Management</summary>

#### Create Event

![Create event](screenshots/12-create-event.png)

#### Manage Event

![Manage event](screenshots/13-event-management.png)

</details>

### Staff Operations

![Staff dashboard](screenshots/14-staff-dashboard.png)

| QR Validation | Access Granted |
| --- | --- |
| ![QR validation](screenshots/15-qr-validation.png) | ![Access granted](screenshots/16-access-granted.png) |

### Responsive Design

PulsePass provides a responsive interface designed for desktop and mobile devices.

<p align="center">
    <img src="screenshots/17-mobile-view.png" alt="PulsePass mobile homepage" width="320">
</p>

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot 4.1.1, Spring MVC, Spring Security, Spring Data JPA, Hibernate, Maven |
| Frontend | React 19, TypeScript 7, Vite 8, Tailwind CSS 4, React Router 8 |
| State and Forms | TanStack Query 5, React Hook Form 7, Zod 4 |
| Digital Tickets | qrcode.react, @zxing/browser |
| Database | PostgreSQL 18, Flyway |
| Testing | JUnit, Spring Boot Test, Testcontainers, Vitest, React Testing Library |
| Infrastructure | Docker, Docker Compose, Git, GitHub |
| Security Tooling | Gitleaks, OWASP Dependency-Check, npm audit |
| Typography | Inter, Space Grotesk via Fontsource |

## System Architecture

PulsePass follows a layered architecture that separates presentation, security, business logic, and data persistence.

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
| Frontend | User interface, navigation, form validation, and API integration |
| Security | Authentication, JWT processing, and role-based authorization |
| Controllers | REST API endpoints and HTTP request handling |
| Services | Business logic, validation, and transaction management |
| Repositories | Database access and persistence |
| PostgreSQL | Relational data storage |
| Flyway | Database schema versioning and migrations |
| Scheduler | Automatic event lifecycle management |

The frontend handles presentation, routing, form validation, and API integration.

Spring Security processes authentication and authorization before protected controller operations. Services implement business rules and transaction boundaries, while repositories manage persistence.

Flyway versions the database schema and applies pending migrations during backend startup.

The Vite development server proxies API requests to the Spring Boot backend. This development configuration is not a production reverse proxy.

## Business Logic

### Event Lifecycle

```mermaid
flowchart LR
    A[DRAFT] -->|Publish future event| B[PUBLISHED]
    B -->|Manual or scheduled finalization| C[FINISHED]
    D[SOLD_OUT] -->|Manual or scheduled finalization| C
```

The domain also defines SOLD_OUT and CANCELLED states. The diagram focuses on publication and finalization rather than implying that every possible state transition is exposed in the user interface.

New events require an end date later than their start date.

Administrators can finalize published or sold-out events after their start time.

A scheduled task checks expired events approximately every minute while the backend is running.

Legacy events without an end date are excluded from automatic finalization.

### Ticket Acquisition and Validation

```mermaid
sequenceDiagram
    actor U as User
    participant API as Spring Boot API
    participant DB as PostgreSQL
    actor S as Staff

    U->>API: Request ticket
    API->>DB: Lock event and check eligibility and capacity
    API->>DB: Persist simulated PAID ticket
    API-->>U: Ticket code and details

    S->>API: Look up ticket code
    API-->>S: Ticket information
    S->>API: Confirm admission
    API->>DB: Lock ticket and check status and event

    alt Valid paid ticket
        API->>DB: Update status to USED
        API-->>S: Access granted
    else Invalid or previously used ticket
        API-->>S: Reject validation
    end
```

Ticket acquisition checks event publication, start date, user eligibility, and capacity.

The application assigns ticket prices through backend business logic. No external payment is processed.

QR codes contain ticket identifiers rather than personal information.

Validation requires an authorized staff or administrator account. The backend checks ticket status, event status, and the configured event end date.

Pessimistic database locking protects ticket state transitions. A concurrency integration test verifies that two simultaneous validation requests cannot both succeed for the same ticket.

### Ticket Statuses

| Status | Description |
| --- | --- |
| RESERVED | Ticket reserved but not marked as paid |
| PAID | Ticket eligible for admission, subject to validation rules |
| USED | Ticket successfully validated for admission |
| CANCELLED | Ticket cancelled and unavailable for admission |

## Project Structure

```text
pulsepass-fullstack/
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |   |   |-- java/
|   |   |   `-- resources/
|   |   |       `-- db/migration/
|   |   `-- test/
|   |-- pom.xml
|   |-- mvnw
|   `-- mvnw.cmd
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |-- componentes/
|   |   |-- funcionalidades/
|   |   |-- layouts/
|   |   |-- lib/
|   |   `-- pages/
|   |-- package.json
|   |-- package-lock.json
|   `-- vite.config.ts
|
|-- screenshots/
|-- compose.yaml
|-- config-local.example.bat
|-- iniciar-pulsepass.bat
|-- .gitignore
|-- .gitleaksignore
`-- README.md
```

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Java Development Kit 21.
- Node.js and npm compatible with Vite 8.
- Docker Desktop with Docker Compose.
- Git.
- Python 3 or another secure Base64 key generator.
- Windows for the provided automated startup script.

Verify that your Node.js version meets the frontend dependency requirements.

### 1. Clone the Repository

```bash
git clone https://github.com/ggarciaorozco/pulsepass-fullstack.git
cd pulsepass-fullstack
```

### 2. Configure Local Credentials

In Windows Command Prompt (CMD), copy the example configuration file:

```cmd
copy config-local.example.bat config-local.bat
```

Open `config-local.bat` and configure your own credentials:

```bat
@echo off

set "DB_URL=jdbc:postgresql://localhost:5432/pulsepass"
set "DB_USERNAME=postgres"
set "DB_PASSWORD=YOUR_DATABASE_PASSWORD"
set "PULSEPASS_JWT_SECRET_BASE64=YOUR_BASE64_SECRET"
```

Generate a cryptographically random Base64 JWT secret locally:

```bash
python -c "import secrets,base64; print(base64.b64encode(secrets.token_bytes(48)).decode())"
```

Replace both placeholders with your own local credentials.

Keep the generated secret private. The local configuration file is excluded from Git.

Never commit passwords, JWT secrets, API keys, or other sensitive credentials to version control.

### Environment Variables

| Variable | Purpose |
| --- | --- |
| DB_URL | PostgreSQL JDBC connection URL |
| DB_USERNAME | Database username |
| DB_PASSWORD | Local database password |
| PULSEPASS_JWT_SECRET_BASE64 | Base64-encoded JWT signing secret |
| DB_SHOW_SQL | Optional SQL logging flag; defaults to false |

### 3. Automated Startup on Windows

Start Docker Desktop and wait for the Docker engine to become available.

From the repository root in Windows CMD:

```cmd
iniciar-pulsepass.bat
```

The startup script is designed to:

1. Check Docker availability.
2. Create or start the PostgreSQL container.
3. Wait for database readiness.
4. Install missing frontend dependencies.
5. Start the Spring Boot backend.
6. Start the React frontend.
7. Open the application in the browser.

Wait for both application servers to finish starting.

### 4. Access the Application

| Service | Address |
| --- | --- |
| Frontend | http://localhost:5173 |
| REST API Server | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

### Manual Startup

The backend and frontend can also be started independently.

#### Start PostgreSQL

From the repository root in Windows CMD:

```cmd
call config-local.bat
docker compose up -d
```

Wait for PostgreSQL to become available.

You can check the database readiness using:

```cmd
docker exec pulsepass-db pg_isready -U postgres -d pulsepass
```

#### Start the Backend

In the same terminal:

```cmd
cd backend
mvnw.cmd spring-boot:run
```

Flyway automatically applies pending database migrations.

#### Start the Frontend

Open a separate CMD terminal in the repository root:

```cmd
cd frontend
npm ci
npm run dev
```

Open the application at:

http://localhost:5173

### Setup Notes

- The default ports must be available before starting the application.
- A native PostgreSQL service may conflict with Docker on port 5432.
- The Docker Compose configuration is intended for local development.
- Do not expose the database port to untrusted networks.
- An existing PostgreSQL volume retains its original database credentials.
- Changing the environment file does not reset an existing database password.
- Do not delete existing database volumes to resolve credential or port conflicts.
- Administrative and staff accounts require separate local provisioning.
- Public registration is intended for ordinary users.
- If the backend port changes, update the Vite development proxy accordingly.
- Camera scanning requires browser permission and a secure context, such as localhost or HTTPS.

## Database Migrations

PulsePass uses PostgreSQL as its relational database management system.

Spring Data JPA and Hibernate provide database access and object-relational mapping.

Flyway applies versioned migrations during backend startup. Hibernate validates the database schema against the entity mappings.

| Version | Description |
| --- | --- |
| V1 | Initial relational database schema |
| V2 | Initial artist records |
| V3 | Event streaming URL support |
| V4 | User authentication and role management |
| V5 | Initial venue records |
| V6 | Event end date and date consistency constraint |

The sixth migration preserves existing event records by allowing legacy end dates to remain null.

## Testing and Validation

### Automated Testing Results

Latest reported local verification results:

| Check | Result |
| --- | --- |
| Backend Automated Tests | 64 passed |
| Frontend Automated Tests | 8 passed |
| Total Automated Tests | 72 passed |
| Frontend Production Build | Successful |
| Concurrent Ticket Validation | One successful admission, one rejected request |
| Database Migrations | 6 applied |
| Gitleaks Repository History Scan | No unignored findings |
| OWASP Dependency-Check | No vulnerabilities reported in the final cached-data scan |

### Backend Tests

The backend testing suite uses:

- JUnit.
- Spring Boot Test.
- Testcontainers.
- Maven Surefire.
- PostgreSQL test containers.

Start Docker Desktop and run the following commands from the repository root in CMD:

```cmd
cd backend
mvnw.cmd clean test
```

The suite includes:

- Repository integration tests.
- Service integration tests.
- Database migration verification.
- Event lifecycle validation.
- Ticket validation rules.
- Concurrent ticket validation.

### Concurrency Testing

A dedicated integration test submits two concurrent validation requests for the same paid ticket.

The expected behavior is:

1. One request successfully validates the ticket.
2. The ticket status changes to USED.
3. The second request is rejected.
4. The ticket cannot be admitted twice.

This test demonstrates transactional business logic and database-level concurrency control.

### Frontend Tests and Build

The frontend testing configuration uses Vitest and React Testing Library.

From the repository root:

```cmd
cd frontend
npm ci
npm test
npm run build
```

Frontend tests cover selected user interface components.

Broader user flows have been checked manually. The eight automated frontend tests do not represent complete end-to-end coverage.

### Local Functional Verification

The following functionalities have been tested manually:

- User registration.
- User authentication.
- Login and logout.
- Role-specific navigation.
- Event discovery and filtering.
- Event details.
- Simulated ticket acquisition.
- Digital ticket generation.
- Personal ticket consultation.
- Ticket cancellation.
- Event creation and publication.
- Manual event finalization.
- Automatic event finalization.
- Camera-based QR scanning.
- Manual ticket validation.
- Duplicate admission rejection.
- Staff dashboard updates.
- Responsive interface behavior.

### Clean Installation Verification

Earlier versions were verified using independent clean installations, including manual and automated startup.

These tests used separate database environments to avoid modifying the original application data.

A final clean-clone verification of the current portfolio version is planned before publication.

## Security

PulsePass incorporates multiple security mechanisms across the frontend, backend, and development environment.

### Application Security

- JWT-based authentication.
- Role-based API authorization.
- Password hashing.
- Protected application operations.
- Backend business-rule enforcement.
- Frontend form validation.
- Environment-based credential configuration.
- Private configuration files excluded from Git.
- SQL logging disabled by default.
- Pessimistic locking for ticket validation and cancellation.

### Repository Security

The repository history was analyzed using Gitleaks to identify potentially exposed credentials and sensitive information.

Gitleaks uses a narrowly scoped exception for a documented test-only JWT key.

The latest repository history scan reported no unignored findings.

### Dependency Security

Backend dependencies were analyzed using OWASP Dependency-Check.

The embedded Apache Tomcat dependencies were updated to version 11.0.30 to address findings from the local dependency audit.

The backend test suite passed after the update.

A subsequent OWASP scan using cached vulnerability data reported no vulnerable dependencies. The scan did not include Sonatype OSS Index analysis.

Frontend dependency auditing was performed using:

```bash
npm audit
```

These checks reduce known risks but do not constitute a comprehensive production security audit or guarantee the absence of vulnerabilities.

## Technical Skills Demonstrated

### Backend Development

- Java programming.
- Object-oriented programming.
- Spring Boot application development.
- REST API design and implementation.
- Layered software architecture.
- Dependency injection.
- Transaction management.
- Business-rule implementation.
- Scheduled background tasks.
- Concurrent request handling.

### Frontend Development

- React application development.
- TypeScript.
- Responsive web design.
- Component-based architecture.
- Client-side routing.
- API integration.
- Server-state management.
- Form validation.
- QR code generation and scanning.
- Role-specific user interfaces.

### Database Development

- Relational database design.
- PostgreSQL.
- SQL.
- Object-relational mapping.
- Database migrations.
- Data integrity constraints.
- Transactional data persistence.
- Pessimistic database locking.

### Security and Infrastructure

- JWT authentication.
- Role-based access control.
- Environment variable management.
- Secret management.
- Docker container management.
- Docker Compose.
- Dependency vulnerability analysis.
- Repository security auditing.
- Git version control.

### Software Quality

- Automated testing.
- Integration testing.
- Concurrency testing.
- Functional testing.
- Debugging.
- Technical documentation.
- Dependency management.
- Reproducible local environments.

## Limitations and Roadmap

PulsePass is an academic portfolio application, not a production ticketing service.

### Current Limitations

- Ticket payments and revenue figures are simulated.
- No external payment gateway is integrated.
- Ticket prices are assigned by backend logic.
- A production checkout should disclose the final price before confirmation.
- QR codes identify tickets and are not cryptographic proof of ownership.
- A dedicated admission opening window is not implemented.
- Scheduled finalization requires a running backend and consistent application time configuration.
- Staff and administrator provisioning is a local setup task.
- Production deployment and operational hardening remain outside the current scope.

### Planned Improvements

- Payment gateway integration.
- Expanded REST API documentation with OpenAPI.
- Additional automated frontend tests.
- End-to-end testing.
- Continuous integration with GitHub Actions.
- Production deployment configuration.
- HTTPS configuration.
- Application monitoring and logging.
- Improved ticket pricing and checkout.
- Event-specific admission windows.
- Hosted application demonstration.

## Project Status

Functional full-stack academic project prepared for professional portfolio demonstration.

| Area | Status |
| --- | --- |
| Backend Development | Completed |
| Frontend Development | Completed |
| PostgreSQL Integration | Completed |
| REST API Integration | Completed |
| Authentication and Authorization | Completed |
| Responsive Interface Redesign | Completed |
| Digital Ticketing | Completed |
| QR Code Validation | Completed |
| Event Lifecycle Management | Completed |
| Automated Testing | Completed for current scope |
| Concurrency Testing | Completed |
| Local Security Auditing | Completed for current scope |
| Docker Configuration | Completed |
| Technical Documentation | Completed |
| Final Clean-Clone Verification | Planned |
| Production Deployment | Planned |

## Author and Credits

### Gabriela Garcia Orozco

**Systems Engineering Student | Full-Stack Developer**

Universidad del Magdalena, Colombia.

PulsePass is an individual academic portfolio project covering backend and frontend development, relational database design, API integration, authentication and authorization, transactional ticketing, automated testing, responsive interface design, and Docker-based local setup.

### Technical Interests

- Java and Spring Boot Development.
- Full-Stack Web Development.
- Backend Development.
- REST API Development.
- Software Architecture.
- SQL and Database Management.
- Python Programming.
- Data Science and Analytics.
- Software Security.

GitHub: [ggarciaorozco](https://github.com/ggarciaorozco)

### Photography

Event and homepage photography sourced from [Unsplash](https://unsplash.com/).

See the [Unsplash License](https://unsplash.com/license) for information about permitted image usage.

Individual photo sources and any additional applicable rights should be verified before public distribution.

### Academic Context

Developed as an academic software engineering project at Universidad del Magdalena, Colombia.

The project demonstrates the practical application of software engineering principles through the design, implementation, testing, and documentation of a full-stack event management platform.

---

<p align="center">
    <strong>PulsePass</strong>
    <br>
    Full-Stack Event Management and Digital Ticketing Platform
    <br>
    Developed by Gabriela Garcia Orozco
</p>