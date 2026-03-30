# Freelance Auth Manager

Portfolio project focused on authentication, authorization, and protected business workflows.

## Project Summary

This project simulates a real client requirement where an internal tool must support secure login, role-based access, and user-scoped data visibility. It extends beyond basic CRUD by introducing security controls and multi-user behavior.

The application includes:

- user registration and login
- JWT authentication
- role-based authorization
- protected project and task APIs
- React login flow and secured dashboard
- Dockerized local environment

## Problem It Solves

Many internal tools need more than just forms and tables. They need:

- authenticated access
- user-specific data visibility
- admin oversight
- API protection for frontend and external consumers

This project demonstrates exactly that workflow.

## Stack

- Java 8
- Spring Boot 2.7
- Spring Security
- JWT
- Spring Data JPA
- PostgreSQL
- H2 for local fallback
- React
- Docker
- OpenAPI / Swagger

## Main Features

- User registration
- User login with JWT token issuance
- Protected backend endpoints
- Roles: `ADMIN`, `USER`
- Users manage their own projects and tasks
- Admin can view all users, projects, and tasks
- Swagger UI for authenticated API exploration

## Architecture

### Security Layer

- JWT token generation and validation
- authentication filter for protected routes
- Spring Security configuration for stateless auth
- role-based access control for admin-only operations

### Domain Layer

- `AppUser` with roles
- `Project` with owner relationship
- `TaskItem` with assignee and project ownership checks

### Frontend

- login/register screen
- token persistence in local storage
- protected dashboard after authentication
- role-aware UI behavior for admin vs user

## Demo Credentials

- Admin: `admin@demo.com / password`
- User: `user@demo.com / password`

## Run Locally

```bash
docker compose up --build
```

## Access

- Frontend: `http://localhost:3001`
- Backend API: `http://localhost:8081/api`
- Swagger UI: `http://localhost:8081/swagger-ui/index.html`

## Portfolio Value

This project demonstrates:

- Spring Security fundamentals
- JWT-based authentication
- role-based backend authorization
- protected frontend flows
- multi-user application design
- ownership-aware backend business rules

## Suggested Screenshots

Add these screenshots before publishing:

- login page
- authenticated dashboard
- admin user view
- Swagger UI with bearer auth

## Next Improvements

- refresh token flow
- password reset flow
- audit logging
- integration tests for auth lifecycle
- deployment to a public demo environment
