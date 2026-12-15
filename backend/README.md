# PulsePass

Plataforma de eventos, artistas y entradas. Caso de estudio académico enfocado en la **capa de persistencia**: modelo relacional, migraciones Flyway, entidades JPA, repositories Spring Data, consultas y pruebas de integración contra PostgreSQL real.

## Tecnologías

- Java 21
- Spring Boot 4 (Spring Data JPA / Hibernate)
- PostgreSQL
- Flyway (único responsable del esquema)
- Testcontainers (PostgreSQL real en las pruebas, sin H2)
- Maven

## Requisitos

- JDK 21
- Docker en ejecución (Testcontainers levanta PostgreSQL automáticamente; no hace falta instalar PostgreSQL para correr las pruebas)

## Modelo de dominio

```mermaid
erDiagram
    VENUE ||--o{ EVENT : hosts
    EVENT }o--o{ ARTIST : features
    USER ||--|| USER_PROFILE : has
    USER ||--o{ TICKET : purchases
    EVENT ||--o{ TICKET : sells
```

| Entidad | Atributos principales |
|---|---|
| Venue | code (único), name, city, address, capacity (> 0), active |
| Event | eventCode (único), name, description, category, status, eventDate, minimumAge, streamingUrl (opcional), venue |
| Artist | stageName (único), genre, country, active |
| User | username (único), email (único), active |
| UserProfile | firstName, lastName, phone, city, birthDate, user (1:1, FK única) |
| Ticket | ticketCode (único), type, status, price, purchaseDate, user, event |

Los enums (`EventCategory`, `EventStatus`, `TicketType`, `TicketStatus`) se guardan por nombre (`@Enumerated(EnumType.STRING)`), no por ordinal, y la base de datos los restringe con `CHECK`.

**Decisiones de diseño**

- `Ticket` es una entidad y no un `@ManyToMany` entre `User` y `Event` porque tiene datos propios: código, tipo, precio, estado y fecha de compra.
- `Event` y `Artist` se relacionan N:M mediante la tabla `event_artists`, con clave primaria compuesta `(event_id, artist_id)` que impide repetir un par.
- Los precios usan `BigDecimal` / `NUMERIC(10,2)`, nunca `float` ni `double`.
- Las reglas críticas (unicidad, FKs, rangos) se refuerzan en PostgreSQL con `UNIQUE`, `FOREIGN KEY` y `CHECK`, no solo en Java.
- `SOLD_OUT` no se calcula automáticamente en este MVP.

## Migraciones Flyway

Ubicadas en `src/main/resources/db/migration`. Una base vacía se reconstruye ejecutándolas en orden.


| Migración | Objetivo |
|---|---|
| V1__create_schema.sql | Crea el esquema relacional inicial, entidades, restricciones e índices. |
| V2__insert_initial_artists.sql | Inserta los artistas iniciales. |
| V3__add_streaming_url_to_event.sql | Agrega la URL de streaming opcional a los eventos. |
| V4__add_auth_to_users.sql | Agrega credenciales, roles de usuario y permite teléfonos opcionales. |
| V5__insert_initial_venues.sql | Inserta las sedes iniciales. |


## Repositories y consultas

Todos extienden `JpaRepository`. Las consultas simples usan Query Methods; las que requieren joins, conteos o varios filtros usan JPQL.

| Repository | Método | Tipo | Requisito |
|---|---|---|---|
| `VenueRepository` | `findByCode` | Query Method | FR-VEN-001 |
| `ArtistRepository` | `findByStageName` | Query Method | FR-ART-001 |
| `UserRepository` | `findByEmailIgnoreCase`, `findByUsername` | Query Method | FR-USR-001 |
| `EventRepository` | `findByEventCode` | Query Method | FR-EVT-001 |
| `EventRepository` | `findByStatusOrderByEventDateAsc` | Query Method | FR-EVT-005 |
| `EventRepository` | `findByVenue_Code` | Query Method (navega relación) | FR-VEN-004 |
| `EventRepository` | `findByArtistStageName` | JPQL con JOIN y DISTINCT | FR-SRC-001, FR-ART-004 |
| `EventRepository` | `findByCityAndArtistStageName` | JPQL con varias asociaciones | FR-SRC-002 |
| `EventRepository` | `findRecommended` | JPQL con filtros, DISTINCT y orden | FR-SRC-003 |
| `TicketRepository` | `findByUser_Email`, `findByUser_EmailAndStatus` | Query Method (navega relación) | FR-TKT-006 |
| `TicketRepository` | `findByEvent_EventCodeAndStatus` | Query Method (dos igualdades simples) | FR-TKT-007 |
| `TicketRepository` | `countByEventCodeAndStatus` | JPQL con COUNT | FR-TKT-008 |
| `TicketRepository` | `findByEventDateAfter` | JPQL con JOIN y orden | FR-SRC-004 |

## Pruebas

Las pruebas de integración usan PostgreSQL real con Testcontainers. Flyway construye el esquema y luego se ejecutan los repositories. Cada prueba corre en una transacción que se revierte al terminar.

| Clase | Cubre |
|---|---|
| `FlywayMigrationIT` | V1, V2 y V3 desde una base vacía; `ddl-auto=validate` |
| `VenuePersistenceTest` | Persistencia de Venue, código único, capacidad válida |
| `EventRepositoryIT` | Venue 1:N Event, cartelera, código único, enums como texto |
| `EventArtistIT` | Event N:M Artist, sin pares duplicados |
| `UserProfileIT` | User 1:1 UserProfile, unicidad de username y email |
| `TicketRepositoryIT` | Ticket → User y Event, ventas PAID, restricciones UNIQUE, CHECK y FK |
| `EventSearchIT` | Búsquedas por artista, ciudad y eventos recomendados |


## Cómo ejecutar

### 1. Ejecutar las pruebas automatizadas

Con Docker abierto, desde la carpeta `backend/`:

```bash
# Windows CMD
mvnw.cmd clean test

# Linux / macOS
./mvnw clean test
```

Debe terminar en `BUILD SUCCESS`.

El `pom.xml` configura Surefire para incluir también las clases terminadas en `IT`, que Maven ignora por defecto.

### 2. Configurar la base de datos

La aplicación requiere una base de datos PostgreSQL llamada `pulsepass`, disponible en `localhost:5432`.

### 3. Configurar las variables de entorno

Antes de iniciar el backend, define las siguientes variables desde Windows CMD:

```cmd
set "DB_URL=jdbc:postgresql://localhost:5432/pulsepass"
set "DB_USERNAME=postgres"
set "DB_PASSWORD=YOUR_DATABASE_PASSWORD"
set "PULSEPASS_JWT_SECRET_BASE64=YOUR_BASE64_SECRET"
```

Para generar una clave JWT segura en Base64:

```cmd
python -c "import secrets,base64; print(base64.b64encode(secrets.token_bytes(48)).decode())"
```

Reemplaza los valores de ejemplo en tu configuración local. No almacenes credenciales reales en el repositorio.

### 4. Ejecutar el backend

Desde la carpeta `backend/`:

```bash
# Windows CMD
mvnw.cmd spring-boot:run

# Linux / macOS
./mvnw spring-boot:run
```

Flyway ejecutará automáticamente las migraciones pendientes de la base de datos.

El backend estará disponible en:

http://localhost:8080

### 5. Inicio automático en Windows

También es posible iniciar la aplicación completa utilizando el script `iniciar-pulsepass.bat`, ubicado en la raíz del repositorio.

Consulta el README principal para conocer las instrucciones de configuración.

## Estructura

```
src/main/java/com/pulsepass/
  domain/          entidades JPA
  domain/enums/    EventCategory, EventStatus, TicketType, TicketStatus
  repository/      repositories Spring Data
src/main/resources/
  application.yaml
  db/migration/    V1, V2, V3
src/test/java/com/pulsepass/
  IntegrationTestBase.java
  migration/       FlywayMigrationIT
  repository/      pruebas de repositories
```