# 🏥 SmartCare – Hospital Management System

### Smarter Care, Healthier Life.

SmartCare is a modern Hospital Management System designed to simplify hospital operations, improve patient management, and make healthcare services more organized and accessible.

The system provides role-based dashboards for administrators, doctors, patients, receptionists, pharmacists, and laboratory staff.

> **Project Status:** In Development

---

## 📌 Table of Contents

- Project Overview
- Main Features
- User Roles
- Technology Stack
- Project Structure
- Prerequisites
- Installation Guide
- Environment Variables
- Run the Project
- API Documentation
- Security
- Testing
- Deployment
- Future Improvements

---

## 📖 Project Overview

SmartCare is a full-stack web application that helps hospitals manage their daily activities through a centralized digital platform.

The main goal is to reduce manual work, organize hospital information, and improve communication between patients and hospital staff.

### Objectives

- Simplify hospital management.
- Manage patient and doctor information.
- Organize appointment scheduling.
- Maintain medical records and prescriptions.
- Manage billing and payments.
- Manage pharmacy and laboratory services.
- Provide role-based dashboards.
- Improve operational efficiency.

---

## ✨ Main Features

### 1. Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Password hashing with bcrypt.
- Role-based access control.
- Secure profile management.

### 2. Patient Management
- Add and manage patient information.
- View patient profiles.
- Maintain patient medical history.
- Manage patient records.

### 3. Doctor Management
- Add and manage doctors.
- Manage doctor profiles.
- Manage departments and specializations.
- Manage doctor availability.

### 4. Appointment Management
- Book appointments.
- View appointment schedules.
- Approve or cancel appointments.
- Manage appointment status.

### 5. Medical Records & Prescriptions
- Maintain medical records.
- Manage prescriptions.
- View patient treatment history.
- Allow authorized doctors to manage clinical information.

### 6. Admission & Discharge
- Manage patient admissions.
- Track admitted patients.
- Manage bed availability.
- Record discharge information.

### 7. Billing & Payments
- Generate patient bills.
- Manage invoices.
- Track payment status.
- Maintain payment history.

### 8. Pharmacy Management
- Manage medicines.
- Track medicine stock.
- Manage medicine sales.
- Monitor stock availability.

### 9. Laboratory Management
- Manage laboratory tests.
- Create test requests.
- Update test status.
- Manage test reports.

### 10. Admin Dashboard
- View hospital statistics.
- Manage users and roles.
- Monitor appointments.
- Manage departments and services.
- View reports and analytics.

---

## 👥 User Roles

| Role | Responsibilities |
|---|---|
| Admin | Manage the entire system |
| Doctor | Manage appointments and clinical records |
| Patient | Book appointments and view personal records |
| Receptionist | Manage patients and appointments |
| Pharmacist | Manage medicines and pharmacy stock |
| Laboratory Staff | Manage laboratory tests and reports |

---

## 🛠️ Technology Stack

### Frontend
- Next.js – React-based frontend framework
- TypeScript – Type-safe JavaScript
- Tailwind CSS – Utility-first CSS framework
- shadcn/ui – UI components
- Lucide React – Icons
- Recharts – Charts and analytics

### Backend
- Node.js – JavaScript runtime
- Express.js – Backend web framework
- TypeScript – Type-safe backend development
- Mongoose – MongoDB object modeling
- JWT – Authentication
- bcrypt – Password hashing

### Database
- MongoDB – NoSQL database

### Additional Tools
- Git – Version control
- GitHub – Source code management
- Postman – API testing
- Cloudinary – Image storage (if integrated)
- Stripe – Payment integration (if integrated)

---

## 📂 Project Structure

```text
SmartCare/
│
├── client/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       ├── services/
│       ├── types/
│       └── utils/
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── types/
│       └── app.ts
│
├── docs/
│   ├── 01-project-overview.md
│   ├── 02-software-requirements-specification.md
│   ├── 03-system-architecture.md
│   ├── 04-database-design.md
│   ├── 05-api-documentation.md
│   ├── 06-ui-ux-requirements.md
│   ├── 07-security-requirements.md
│   ├── 08-testing-plan.md
│   ├── 09-deployment-plan.md
│   └── 10-development-roadmap.md
│
└── README.md
```

*Note: This is the proposed project structure. Actual folders may change during development.*

---

## ⚙️ Prerequisites

Before running the project, install:

- Node.js (LTS version)
- npm
- MongoDB Atlas account or local MongoDB
- Git
- VS Code

Check installed versions:

```bash
node -v
npm -v
git --version
```

---

## 🚀 Installation Guide

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd SmartCare
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## 🔐 Environment Variables

Create `.env.local` inside the `client` folder.

### Client – `client/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

Create `.env` inside the `server` folder.

### Server – `server/.env`

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=your_mongodb_connection_string

JWT_SECRET=your_strong_random_secret
JWT_EXPIRES_IN=7d

CLIENT_ORIGIN=http://localhost:3000
```

Add additional environment variables only when the related integrations are implemented.

**Important:** Never upload `.env` or `.env.local` files containing secrets to GitHub.

---

## ▶️ Run the Project

### Start Backend

Open a terminal:

```bash
cd server
npm run dev
```

### Start Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the application:

```text
http://localhost:3000
```

> Check the `scripts` section of each `package.json`. The actual development command may differ depending on the installed dependencies.

---

## 🔗 API Documentation

The backend uses REST API architecture.

**Base URL:**

```text
http://localhost:5000/api/v1
```

Example API modules:

| Module | Endpoint |
|---|---|
| Authentication | `/auth` |
| Users | `/users` |
| Patients | `/patients` |
| Doctors | `/doctors` |
| Appointments | `/appointments` |
| Medical Records | `/medical-records` |
| Prescriptions | `/prescriptions` |
| Admissions | `/admissions` |
| Billing | `/billing` |
| Pharmacy | `/pharmacy` |
| Laboratory | `/laboratory` |

These are planned API modules; exact routes and HTTP methods are defined in `docs/05-api-documentation.md`.

---

## 🔒 Security

SmartCare is designed with the following security practices:

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based authorization.
- Input validation.
- Protected API routes.
- Environment variable protection.
- Secure error handling.
- Access restrictions for sensitive patient information.

Use synthetic patient data during development and testing. Never expose real patient information in public repositories, screenshots, or test environments.

---

## 🧪 Testing

Planned testing activities:

- Unit Testing
- Integration Testing
- API Testing
- Authentication Testing
- Authorization Testing
- Frontend Testing
- Responsive Design Testing
- End-to-End Testing

Tools may include:

- Postman
- Jest
- Supertest
- Playwright

---

## 🌐 Deployment

Proposed deployment platforms:

| Part | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary (optional) |

Deployment configuration and environment variables should be completed before production release.

---

## 🔮 Future Improvements

- Online appointment booking.
- Online payment integration.
- Email and SMS notifications.
- Advanced analytics dashboard.
- Real-time appointment updates.
- Patient health report management.
- Mobile-friendly experience.
- Advanced search and filtering.

---

## 👨‍💻 Development Guidelines

- Use TypeScript for frontend and backend.
- Follow modular architecture.
- Write reusable components.
- Use meaningful variable and function names.
- Validate all incoming API requests.
- Keep sensitive information secure.
- Avoid unnecessary dependencies.
- Maintain proper Git commit messages.
- Update documentation when features change.

---

## 📌 Project Status

SmartCare is currently under development.

Features and modules will be implemented progressively according to the development roadmap.

---

## 📄 License

This project is currently developed for educational and project purposes.

A formal license can be added before public distribution.

---

**SmartCare – Smarter Care, Healthier Life.**