
# PulsePass — Full-Stack Event & Ticket Management Platform

PulsePass is a full-stack web application designed to simplify event discovery, ticket management, access control, and event administration.

The application integrates a Spring Boot REST API with a React frontend and a PostgreSQL relational database.

## Features

### User Management
- User registration and authentication.
- JWT-based authentication.
- Role-based access control.
- User profile management.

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
- JWT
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

## System Architecture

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

## User Roles

| Role | Responsibilities |
|---|---|
| USER | Browse events and manage personal tickets |
| STAFF | Consult paid tickets and validate event access |
| ADMIN | Manage events and administrative resources |

## Application Screenshots

### Home Page

![Home Page](screenshots/homepage.png)

### User Registration

![Registration](screenshots/registrocompletado.png)

### Authentication

![Login](screenshots/login.png)

### Event Catalog

![Events](screenshots/eventos.png)

### Event Details

![Event Details](screenshots/detallevento.png)

### Personal Tickets

![My Tickets](screenshots/mis-tickets.png)

### Administration

![Admin Dashboard](screenshots/admindashboard.png)

### Ticket Validation

![Ticket Validation](screenshots/validarticket.png)


## Project Structure

```text
pulsepass-fullstack/
├── backend/
├── frontend/
├── screenshots/
├── compose.yaml
├── config-local.example.bat
├── iniciar-pulsepass.bat
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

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

Open `config-local.bat` and configure your own database password and JWT secret.

Generate a secure Base64 JWT secret:

```bash
python -c "import secrets,base64; print(base64.b64encode(secrets.token_bytes(48)).decode())"
```

Never commit real credentials to version control.

### 3. Start the application

Open Docker Desktop.

On Windows, execute:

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

### 4. Access the application

| Service | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

Wait until both application servers have started.

### Installation Notes

The automated startup script is designed for Windows.

The required ports must be available before starting the application.

A clean installation requires its own database credentials and JWT secret.

Administrative and staff accounts must be provisioned separately in the local development environment.

Clean installation testing is currently pending.

## Functional Testing

The application includes the following functional testing scenarios:

- User registration.
- User authentication.
- Event discovery.
- Event details.
- Ticket acquisition.
- Personal ticket consultation.
- Role-based authorization.
- Ticket validation.
- Duplicate ticket validation.

## Security

- JWT-based authentication.
- Role-based authorization.
- Password hashing.
- Form validation.
- Environment-based credential configuration.
- Private local configuration excluded from Git.

## Academic Context

PulsePass was developed as a collaborative academic software engineering project at Universidad del Magdalena, Colombia.

The project demonstrates the practical application of full-stack development, object-oriented programming, database management, software architecture, and application security.

## Portfolio Maintainer

**Gabriela Garcia Orozco**

Systems Engineering Student

Technical interests:

- Java and Spring Boot Development
- Full-Stack Web Development
- REST API Development
- SQL and Database Management
- Python and Data Analytics

GitHub: https://github.com/ggarciaorozco

## Contributors

This application originated as a collaborative academic project.

Gabriela Garcia y Juan David Pardo

## Project Status

Functional academic project prepared for portfolio demonstration.

Further improvements include deployment, expanded documentation, and additional installation testing.
