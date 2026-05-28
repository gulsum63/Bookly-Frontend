# Projektbeschreibung

## Gruppenmitglieder

| Name | E-Mail | Matrikelnummer |
|------|--------|----------------|
| David Knauer | david.knauer@study.thws.de | 5124063 |
| Niklas Haase | niklas.haase@study.thws.de | 5124066 |
| Augustin Tchoupougouonyim | augustin.tchoupougouonyim@study.thws.de | 5123107 |
| Gülsüm Erboğa | guelsuem.erboga@study.thws.de | 5123071 |

---

## Projektidee

Bookly ist eine Webanwendung zur Verwaltung und Entdeckung von Büchern. Aufbauend auf dem im Vorsemester entwickelten Backend (hexagonale Architektur, Quarkus, OpenLibrary-Integration) wird in diesem Semester ein vollständiges Frontend ergänzt, das Nutzern ermöglicht, Bücher zu suchen und zu bewerten.

---

## Zielgruppe & Ziele

**Zielgruppe:** Lesebegeisterte, die ihre Bücher und Bewertungen digital verwalten möchten.

**Hauptziele:**
- Benutzerfreundliche Oberfläche zur Buchsuche und -verwaltung
- Bewertungen und Rezensionen schreiben und einsehen
- Integration mit dem bestehenden REST-Backend

---

## Kernfunktionen

- **Buchsuche** – Suche über Titel, Autor oder ISBN
- **Bewertungen** – Bücher mit 1–5 Sternen bewerten und Rezensionen verfassen
- **Benutzerverwaltung** – Registrierung und Login
- **Buchdetailseite** – Anzeige von Cover, Beschreibung und Community-Bewertungen

---

## Backend & API

Das Projekt baut auf dem bestehenden Bookly-Backend auf (Java, Quarkus, hexagonale Architektur). Die Kommunikation zwischen Frontend und Backend erfolgt über die vorhandene REST-API. Das Backend nutzt JPA/Panache für die Persistenz und die OpenLibrary REST API für externe Buchdaten.

Repository des Backends: https://github.com/Fiinxx/bookly

---

## Projektumfang

Im Rahmen dieses Kurses wird folgendes umgesetzt:

- Frontend-Entwicklung (Framework: [z.B. React / Vue / Angular])
- Anbindung an das bestehende Backend via REST
- Authentifizierung und Sessionverwaltung
- Deployment als Docker-Compose-Setup (Frontend + Backend)

Nicht im Scope: Grundlegende Backend-Änderungen, mobile App, Social-Features über einfache Bewertungen hinaus.****