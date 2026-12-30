---
title: "Library API"
description: "A REST API for managing a library catalog, loans, returns, and fines, with role-based access and JWT authentication."
technologies:
  - "Java 25"
  - "Spring Boot"
  - "Spring Data JPA"
  - "PostgreSQL 17"
  - "Spring Security"
  - "JWT"
  - "Docker Compose"
repository: "https://github.com/rmlho/Library-Spring_Boot"
image: "/projects/library-api/SwaggerUI.png"
imageAlt: "Interactive Swagger UI documentation for the Library API"
---

## Features

- Manage books, authors, and publishers
- Record and retrieve loans, returns, and fines
- Authentication and authorization with Spring Security and JWT
- Request validation and standardized error responses
- Pagination and sorting for supported queries
- Interactive API documentation with OpenAPI and Swagger UI

## Run with Docker

Requirements: Git and Docker with Docker Compose.

Clone the repository and create a local configuration file:

```bash
git clone https://github.com/rmlho/Library-Spring_Boot.git
cd Library-Spring_Boot
cp .env.example .env
```

Edit `.env` and set your database credentials and a strong JWT key. To generate a random key, run `openssl rand -hex 32` and copy the output to `JWT_KEY`. For example:

```plaintext
DB_USERNAME=library
DB_PASSWORD=set-a-strong-password
JWT_KEY=replace-with-a-strong-random-secret
JWT_EXPIRATION=86400000
```

`JWT_EXPIRATION` is specified in milliseconds; the example value corresponds to 24 hours. Do not share or commit the `.env` file.

Start the API and PostgreSQL:

```bash
docker compose up --build -d
```

Compose builds the API image locally and starts the services once the database is ready. Java, Maven, and PostgreSQL do not need to be installed on the host. The API is available at `http://localhost:8081`, and the interactive documentation at `http://localhost:8081/swagger-ui/index.html`.

To follow application logs and stop the services:

```bash
docker compose logs -f app
docker compose down
```

PostgreSQL data is retained in the `postgres_data` volume when the containers are stopped. To remove the data as well, run `docker compose down -v`.

## Roles and Permissions

New accounts are assigned the `READER` role. Except for registration, login, and API documentation, requests require a valid JWT.

| Role | Responsibilities and access |
| --- | --- |
| `READER` | Browse books, request or update their own rentals, return books, view their own rentals, and view fines for their rentals. |
| `LIBRARY` | Manage books, authors, and publishers; view and manage rentals; list overdue rentals; view and process fines. Can also use reader features. |
| `ADMIN` | Has library and reader permissions, and can change users' roles to `LIBRARY` or `ADMIN`. |

Role changes are restricted to administrators. Rental and fine lookups available to readers are scoped to the authenticated user's own records.

## API

The main resources are available at:

| Resource | Base endpoint |
| --- | --- |
| Authentication | `/v1/auth` |
| Books | `/v1/books` |
| Authors | `/v1/author` |
| Publishers | `/v1/publisher` |
| Loans | `/v1/rent` |
| Fines | `/v1/fine` |

Register an account and log in to obtain a token:

```bash
curl -X POST http://localhost:8081/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"reader@example.com","password":"password123"}'

curl -X POST http://localhost:8081/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"reader@example.com","password":"password123"}'
```

Send the returned token in the `Authorization: Bearer <token>` header to access protected routes. The Swagger documentation lists the endpoints, parameters, and request formats.

![Interactive Swagger UI documentation for the Library API](/Portfolio-website/projects/library-api/SwaggerUI.png)

Example request and response in Postman:

![Creating a book and viewing the API response in Postman](/Portfolio-website/projects/library-api/Postman.png)

## Architecture

The application follows a layered architecture, separating HTTP controllers, business services, persistence repositories, and JPA entities. DTOs define input and output data, while a global handler standardizes error responses.

## Author

Joao Gabriel Ramalho · [@rmlho](https://github.com/rmlho)
