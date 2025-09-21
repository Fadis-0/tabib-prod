# Tabibi: System Analysis and Conception

**Version:** 1.0  
**Date:** 2025-09-12

---

### 1. Introduction

#### 1.1. Project Vision
To create a trusted, modern, and accessible digital platform that seamlessly connects patients with healthcare providers, simplifying the process of finding care and managing medical practices.

#### 1.2. Purpose
This document defines the business requirements, functional scope, and high-level system architecture for the "Tabibi" platform. It is intended to serve as a foundational blueprint for project stakeholders, designers, and development teams to derive concrete implementation plans.

#### 1.3. Target Audience
The platform serves two primary groups:
*   **Patients:** Individuals seeking medical consultation and services.
*   **Healthcare Providers (Doctors):** Licensed medical professionals seeking to manage their practice, schedule, and patient interactions digitally.

---

### 2. System Conception

#### 2.1. Core Concept
Tabibi is a two-sided marketplace. On one side, it empowers patients to find and book appointments with doctors based on specialty, location, and other criteria. On the other side, it provides doctors with a powerful "Practice Hub" — a suite of digital tools to manage their appointments, patients, and professional profile.

#### 2.2. User Roles & Goals

*   **The Patient ("Alex")**
    *   **Goal:** Find a qualified dermatologist nearby for a non-urgent consultation.
    *   **Needs:** To easily search and filter doctors, compare them based on real patient reviews, see their availability, and book a slot directly from the app. Alex also wants to manage their upcoming and past appointments in one place.

*   **The Doctor ("Dr. Chen")**
    *   **Goal:** Efficiently manage her schedule, reduce administrative overhead, and maintain a professional online presence.
    *   **Needs:** A clear calendar view of her appointments, a secure way to manage her patient list, tools to communicate with patients about their appointments, and insights into her practice's performance (e.g., number of appointments, patient demographics).

---

### 3. Functional Requirements (Features)

#### 3.1. Unified User Account System
*   **F-1.1:** A single, secure registration and login system for all users.
*   **F-1.2:** The system must clearly distinguish between `PATIENT` and `DOCTOR` roles, granting different permissions and views accordingly.
*   **F-1.3:** Users must be able to manage their core account settings (e.g., password, email).

#### 3.2. Doctor Discovery Portal (Patient-Facing)
*   **F-2.1:** A powerful search engine allowing patients to find doctors by specialty, name, and geographic location.
*   **F-2.2:** Search results must be displayable as both a list and on an interactive map.
*   **F-2.3:** Each doctor will have a public profile page detailing their specialty, qualifications, office address, consultation fees, and aggregated patient ratings.

#### 3.3. Appointment Management System
*   **F-3.1:** Patients can view a doctor's real-time availability and request an appointment.
*   **F-3.2:** The system must handle the full lifecycle of an appointment: `Requested` -> `Confirmed` -> `Completed` / `Canceled`.
*   **F-3.3:** Automated notifications (e.g., email, push) for appointment confirmations, reminders, and cancellations.
*   **F-3.4:** Both patients and doctors have a personal dashboard to view their history of upcoming and past appointments.

#### 3.4. The "Practice Hub" (Doctor-Facing Dashboard)
*   **F-4.1:** A secure, role-exclusive dashboard for doctors.
*   **F-4.2:** **Overview:** A summary view of the day's/week's key metrics (e.g., upcoming appointments, new messages, revenue).
*   **F-4.3:** **Patient Roster:** A system to manage the list of patients associated with the doctor, with access to their profiles and appointment history.
*   **F-4.4:** **Schedule Management:** A visual calendar interface for doctors to manage their availability and oversee all booked appointments.
*   **F-4.5:** **Practice Analytics:** Simple charts and statistics visualizing patient activity, appointment trends, and other key performance indicators.

#### 3.5. Secure Messaging
*   **F-5.1:** A secure, one-to-one messaging channel between a doctor and their confirmed patients.
*   **F-5.2:** Communication is intended for logistical purposes (e.g., appointment clarifications) and should not replace a formal consultation. This must be made clear in the UI.

#### 3.6. Trust & Review System
*   **F-6.1:** After a `Completed` appointment, patients are prompted to leave a rating (e.g., 1-5 stars) and an optional review for the doctor.
*   **F-6.2:** Ratings are aggregated and displayed publicly on the doctor's profile to build trust and inform patient choice.

---

### 4. Non-Functional Requirements

*   **NF-1. Security:** The system must ensure the confidentiality and integrity of all user data. It must be designed in accordance with healthcare data privacy regulations (e.g., HIPAA). Access to sensitive information must be strictly role-based and auditable.
*   **NF-2. Performance:** The user interface must be fast and responsive. Search results and data loading should feel near-instantaneous. The backend must be able to handle peak loads without degradation.
*   **NF-3. Usability & Accessibility:** The platform must be intuitive for users with varying levels of technical literacy. It should adhere to WCAG 2.1 AA standards for accessibility.
*   **NF-4. Internationalization (i18n):** The platform must support multiple languages and right-to-left (RTL) text direction to cater to a global user base.
*   **NF-5. Scalability:** The architecture must be modular and scalable to accommodate future growth in users, features, and data volume without requiring a complete redesign.
*   **NF-6. Reliability:** The system must be highly available (target 99.9% uptime) and implement regular data backups to prevent data loss.

---

### 5. High-Level System Architecture

This describes the logical separation of concerns, not a specific technology stack.

*   **5.1. Frontend Application:** A modern client-side application (e.g., a Single Page Application) that runs in the user's browser. It is responsible for rendering the user interface, managing local UI state, and communicating with the Backend API. It will contain no business logic.

*   **5.2. Backend API Service:** A central service that exposes a secure and stateless API. It is the single source of truth for the Frontend. It is responsible for:
    *   User authentication and authorization.
    *   Executing all business logic (e.g., scheduling rules, data aggregation).
    *   Validating data from the client.
    *   Interacting with the Data Store.

*   **5.3. Data Store:** A secure, relational database system responsible for the persistent storage of all application data (users, appointments, etc.). Data integrity is paramount.

*   **5.4. Real-time Service:** A dedicated service (e.g., using WebSockets) that manages persistent connections with clients to enable real-time features like Secure Messaging and instant notifications.
