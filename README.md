
# 🎵 PulsePass — Full-Stack Event & Ticket Management Platform

PulsePass is a full-stack web application designed to simplify event discovery, ticket management, access control, and event administration.

The application integrates a Spring Boot REST API with a React frontend and a PostgreSQL relational database, following a layered architecture and modern software development practices.

## 🚀 Features

### User Management

- User registration and authentication.
- JWT-based authentication.
- Role-based access control.
- User profile management.
- Secure password hashing.

### Event Management

- Event discovery and filtering.
- Event details.
- Artist and venue management.
- Event administration.

### Ticket Management

- Ticket acquisition.
- Personal ticket management.
- Paid ticket consultation.
- Ticket validation and access control.
- Prevention of repeated ticket usage.

## 🛠️ Technology Stack

### Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- PostgreSQL
- REST API
- JSON Web Tokens (JWT)
- Flyway
- Maven

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Hook Form
- Zod

### Development Tools

- Docker
- Docker Compose
- Git
- GitHub
- Visual Studio Code
- IntelliJ IDEA

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B -->|HTTP / JSON| C[Spring Boot REST API]
    C --> D[Spring Security / JWT]
    D --> E[Service Layer]
    E --> F[Repository Layer]
    F --> G[PostgreSQL Database]
    H[Flyway Migrations] --> G
```

The application follows a layered architecture that separates the user interface, business logic, security, and data persistence.

### Architecture Components

| Component | Responsibility |
|---|---|
| Frontend | User interface, navigation, and form validation |
| Controllers | REST API endpoints and HTTP request handling |
| Services | Business logic and application operations |
| Repositories | Database access and persistence |
| Security | Authentication and authorization |
| Database | Relational data storage |
| Flyway | Database schema versioning and migrations |

## 🔐 User Roles

| Role | Responsibilities |
|---|---|
| USER | Browse events, acquire tickets, and manage personal information |
| STAFF | Consult paid tickets and validate event access |
| ADMIN | Manage events and administrative resources |

## 📸 Application Screenshots

### Home Page

![Home Page](screenshots/home.png)

### User Registration

![Registration](screenshots/register.png)

### Successful Registration

![Registration Success](screenshots/registration-success.png)

### Authentication

![Login](screenshots/login.png)

### Event Catalog

![Events](screenshots/events.png)

### Event Details

![Event Details](screenshots/event-details.png)

### Personal Tickets

![My Tickets](screenshots/my-tickets.png)

### Administration

![Admin Dashboard](screenshots/admin-dashboard.png)

### Ticket Validation

![Ticket Validation](screenshots/ticket-validation.png)

## 📂 Project Structure

```text
pulsepass-fullstack/
├── backend/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── README.md
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── .env.example
├── screenshots/
├── compose.yaml
├── config-local.example.bat
├── iniciar-pulsepass.bat
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Java Development Kit 21
- Node.js and npm compatible with the frontend
- Docker Desktop with Docker Compose
- Git
- Python 3 or another secure Base64 key generator

### 1. Clone the repository

```bash
git clone https://github.com/ggarciaorozco/pulsepass-fullstack.git
cd pulsepass-fullstack
```

### 2. Configure environment variables

On Windows CMD, copy the example configuration file:

```cmd
copy config-local.example.bat config-local.bat
```

Open `config-local.bat` and configure the following environment variables:

```cmd
@echo off
set "DB_URL=jdbc:postgresql://localhost:5432/pulsepass"
set "DB_USERNAME=postgres"
set "DB_PASSWORD=YOUR_DATABASE_PASSWORD"
set "PULSEPASS_JWT_SECRET_BASE64=YOUR_BASE64_SECRET"
```

Generate a secure Base64 JWT secret using Python:

```bash
python -c "import secrets,base64; print(base64.b64encode(secrets.token_bytes(48)).decode())"
```

Replace the placeholder values with your own local credentials.

The private configuration file is excluded from Git through `.gitignore`.

Never commit real passwords, JWT secrets, or other sensitive credentials to version control.

### 3. Start the application automatically

Open Docker Desktop and wait until the Docker engine is running.

From the root directory, execute the following command in Windows CMD:

```cmd
iniciar-pulsepass.bat
```

The startup script is designed to:

- Check Docker availability.
- Create or start the PostgreSQL container.
- Wait for PostgreSQL to become available.
- Install missing frontend dependencies.
- Start the Spring Boot backend.
- Start the React frontend.
- Open the application in the browser.

Wait until both application servers have started.

### 4. Access the application

| Service | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

## 💻 Manual Installation

The backend and frontend can also be started separately.

### Start PostgreSQL

From the root directory in Windows CMD:

```cmd
call config-local.bat
docker compose up -d
```

This command assumes a fresh Docker Compose setup without an existing container using the same name or port.

### Start the backend

In the same terminal:

```cmd
cd backend
mvnw.cmd spring-boot:run
```

Flyway automatically executes pending database migrations.

### Start the frontend

Open a separate terminal in the root directory:

```cmd
cd frontend
npm ci
npm run dev
```

Open the application at:

http://localhost:5173

### Installation Notes

- The automated startup script is designed for Windows.
- The required ports must be available before starting the application.
- A clean installation requires its own database credentials and JWT secret.
- Administrative and staff accounts must be provisioned separately in the local development environment.
- Existing PostgreSQL containers must use credentials compatible with the local configuration.
- The default Vite development proxy connects to the backend on port 8080.
- If the backend port changes, the Vite proxy configuration must be updated accordingly.

## 🗄️ Database Management

PulsePass uses PostgreSQL as its relational database management system.

Spring Data JPA and Hibernate provide database access and object-relational mapping.

Flyway manages database schema changes through versioned SQL migrations.

### Database Migrations

| Version | Description |
|---|---|
| V1 | Initial relational database schema |
| V2 | Initial artist records |
| V3 | Event streaming URL support |
| V4 | User authentication and role management |
| V5 | Initial venue records |

Database migrations are automatically executed during backend startup.

## 🧪 Testing and Validation

### Automated Testing

The project includes backend and frontend testing configurations.

To execute backend tests, open Docker Desktop and run the following command from the `backend/` directory:

```cmd
mvnw.cmd clean test
```

The backend uses Maven Surefire to execute its configured test classes.

### Local Functional Testing

The following application functionalities were tested locally:

- User registration.
- User authentication.
- Event discovery.
- Event details.
- Ticket acquisition.
- Personal ticket consultation.
- Role-based authorization.
- Ticket validation.
- Duplicate ticket validation.

### Clean Installation Verification

A manual clean installation was successfully tested on Windows using a separate copy of the repository and an independent PostgreSQL database.

The test environment used the following ports:

| Service | Test Port |
|---|---|
| PostgreSQL | 5434 |
| Spring Boot | 8081 |
| React | 5174 |

The following functionalities were successfully verified:

- Repository cloning.
- Independent PostgreSQL container creation.
- Backend startup with a new database.
- Frontend dependency installation.
- Frontend and backend integration.
- Home page access.
- Event catalog access.
- User registration.
- User authentication.
- User profile access.
- Logout.

The frontend development proxy was adjusted to connect to the independent backend.

The manual installation was completed without modifying the original database.

Automated startup verification from a clean environment is pending.

## 🔒 Security

The application incorporates the following security mechanisms:

- JWT-based authentication.
- Role-based authorization.
- Password hashing.
- Protected API endpoints.
- Frontend form validation.
- Environment-based credential configuration.
- Private configuration files excluded from Git.
- SQL logging disabled by default.
- Separation of local and test environments.

A complete production security audit is outside the current scope of this academic project.

## 📚 Technical Skills Demonstrated

This project demonstrates practical knowledge in:

### Software Development

- Object-oriented programming.
- Layered software architecture.
- Full-stack web development.
- Backend development.
- REST API development.
- Frontend and backend integration.
- Software testing and debugging.

### Database Development

- Relational database management.
- SQL.
- PostgreSQL.
- Object-relational mapping.
- Database migrations.
- Data persistence.

### Security and Infrastructure

- JWT authentication.
- Role-based access control.
- Environment variable management.
- Docker container management.
- Docker Compose.
- Git version control.
- Development environment configuration.

## 🎓 Academic Context

PulsePass was developed as a collaborative academic software engineering project at Universidad del Magdalena, Colombia.

The project demonstrates the practical application of full-stack development, object-oriented programming, database management, software architecture, application security, and collaborative software development.

## 👩‍💻 Portfolio Maintainer

**Gabriela Garcia Orozco**

Systems Engineering Student at Universidad del Magdalena.

### Technical Interests

- Java and Spring Boot Development
- Full-Stack Web Development
- Backend Development
- REST API Development
- SQL and Database Management
- Python Programming
- Data Analytics
- Software Development

GitHub: [ggarciaorozco](https://github.com/ggarciaorozco)

## 🤝 Contributors

This application originated as a collaborative academic project.

- Gabriela Garcia Orozco
- Juan David Pardo

The project acknowledges the contributions of its original development team.

Individual responsibilities can be documented as part of the project portfolio.

## 📌 Project Status

Functional full-stack academic project prepared for professional portfolio demonstration.

### Completed

- [x] Backend development.
- [x] Frontend development.
- [x] PostgreSQL database integration.
- [x] REST API integration.
- [x] Authentication and authorization.
- [x] Docker configuration.
- [x] Automated startup script implementation.
- [x] Local functional testing.
- [x] Manual clean installation testing.
- [x] Application screenshots.
- [x] Technical documentation.

### Planned Improvements

- [ ] Automated startup verification from a clean environment.
- [ ] Additional security and repository history review.
- [ ] Expanded API documentation.
- [ ] Additional automated tests.
- [ ] Production deployment configuration.
- [ ] Online demonstration.
- [ ] Continuous integration and deployment.

---

Developed as an academic software engineering project at Universidad del Magdalena, Colombia.
