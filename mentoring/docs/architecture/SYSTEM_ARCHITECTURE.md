# System Architecture

## Architektura 3-tier
System zbudowany w architekturze trójwarstwowej:
1. **Frontend (Presentation Layer)**: React, Vite, Shadcn/ui.
2. **Backend (Application Layer)**: NestJS, REST API.
3. **Database (Data Layer)**: PostgreSQL, Prisma ORM.

## Szczegóły modułów
* **Auth**: JWT, Passport.js.
* **Meetings**: Moduł zarządzania kalendarzem i spotkaniami.
* **Goals**: Moduł celów OKR.

## Integracje zewnętrzne
* AWS S3 / MinIO (storage)
* Redis (cache)

## Bezpieczeństwo i skalowalność
* HTTPS/TLS
* Rate limiting
* Input validation (DTOs)
* Horizontal scaling (Docker, K8s ready)
