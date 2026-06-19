# Project Description

## Group Members

| Name                       | E-Mail                                  | Matriculation Number |
| -------------------------- | --------------------------------------- | -------------------- |
| David Knauer               | david.knauer@study.thws.de              | 5124063              |
| Niklas Haase               | niklas.haase@study.thws.de              | 5124066              |
| Augustin Tchoupou Gouonyim | augustin.tchoupougouonyim@study.thws.de | 5123107              |
| Gülsüm Erboğa              | guelsuem.erboga@study.thws.de           | 5123071              |

---

## Project Idea

Bookly is a web application for managing and discovering books. Building on the backend developed in the previous semester (hexagonal architecture, Quarkus, OpenLibrary integration), this semester a complete frontend will be added, enabling users to search for and rate books.

---

## Target Users & Goals

**Target Users:** Reading enthusiasts who want to manage their books and ratings digitally.

**Main Goals:**

- User-friendly interface for searching and managing books
- Write and view ratings and reviews
- Integration with the existing REST backend

---

## Core Features

- **Book Search** – Search by title, author, or ISBN
- **Ratings** – Rate books with 1–5 stars and write reviews
- **User Management** – Registration and login
- **Book Detail Page** – Display cover, description, and community ratings

---

## Backend & API

The project builds on the existing Bookly backend (Java, Quarkus, hexagonal architecture). Communication between frontend and backend is handled via the existing REST API. The backend uses JPA/Panache for persistence and the OpenLibrary REST API for external book data.

Backend repository: https://github.com/Fiinxx/bookly

---

## Project Scope

The following will be implemented as part of this course:

- Frontend development (Framework: [e.g. React / Vue / Angular])

- Anbindung an das bestehende Backend via REST
- Authentifizierung und Sessionverwaltung
- Deployment als Docker-Compose-Setup (Frontend + Backend)

Nicht im Scope: Grundlegende Backend-Änderungen, mobile App, Social-Features über einfache Bewertungen hinaus.

---

## Running the App

The React frontend project is located in the [app](./app) directory.

To run it locally:

1. Navigate to the app directory:
   ```bash
   cd app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

For detailed setup instructions, see the [App README](./app/README.md). For structural details, see the [Technical Documentation](./app/PROJECT_DOCUMENTATION.md).
