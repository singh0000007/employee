# Employee Management System

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application for managing employee records — with secure authentication and complete CRUD functionality.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the repository](#1-clone-the-repository)
  - [2. Backend setup](#2-backend-setup)
  - [3. Frontend setup](#3-frontend-setup)
  - [4. Log in](#4-log-in)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [API Documentation](#api-documentation)
- [Authentication Flow](#authentication-flow)
- [Data Model](#data-model)
- [Deployment Notes](#deployment-notes)
- [Roadmap / Possible Improvements](#roadmap--possible-improvements)
- [License](#license)

---

## Overview

The Employee Management System lets an authenticated user (HR admin/manager) manage a company's employee directory through a clean web interface. It supports creating, viewing, searching, updating, and deleting employee records, all protected behind a login screen.

This project was built to demonstrate a complete, production-shaped MERN application: RESTful API design, JWT-based authentication, password hashing, Mongoose schema validation, and a React frontend using Context API for global auth state, protected routes, and Axios interceptors.

## Features

-  **Authentication** — Register and log in with JWT-based sessions; passwords hashed with bcrypt
-  **View records** — Browse all employees in a sortable table
-  **Add employee** — Create new employee records
-  **Update employee** — Edit existing records
-  **Delete employee** — Remove records with a confirmation prompt
-  **Search** — Live, debounced search across name, email, department, phone, and designation
- **Protected routes** — All employee data requires a valid login, enforced on both frontend and backend

Employee record fields: **Full Name**, **Email**, **Phone Number**, **Department**, **Designation**

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, Context API |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose ODM |
| Auth | JSON Web Tokens (JWT), bcrypt.js |
| Dev tools | nodemon, dotenv |

## Project Structure

```
employee-management-system/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT verification middleware
│   ├── models/
│   │   ├── User.js            # User schema + password hashing
│   │   └── Employee.js        # Employee schema
│   ├── routes/
│   │   ├── authRoutes.js      # /api/auth endpoints
│   │   └── employeeRoutes.js  # /api/employees endpoints
│   ├── seed.js                # Creates a default admin user
│   ├── server.js              # App entry point
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js       # Configured Axios instance + interceptors
│   │   ├── context/
│   │   │   └── AuthContext.js # Global auth state
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── EmployeeForm.js
│   │   ├── App.js             # Route definitions
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Prerequisites

- **Node.js** v18 or later
- **MongoDB** — either running locally, or a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
- **npm** (comes with Node.js)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd employee-management-system
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_management
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=1d
```

Seed a default admin account:

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Confirm it's up by visiting `http://localhost:5000` in a browser — you should see:

```json
{ "message": "Employee Management API is running" }
```

### 3. Frontend setup

Open a **new terminal**:

```bash
cd frontend
npm install
cp .env.example .env
```

Open `frontend/.env` and confirm it points at your backend:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

> **Running in a cloud/container dev environment (e.g. GitHub Codespaces, Gitpod)?**
> `localhost` won't resolve to the backend from your browser. Use the forwarded/public URL for port 5000 instead, e.g.:
> `REACT_APP_API_URL=https://<your-codespace-id>-5000.app.github.dev/api`
> Restart `npm start` after changing this file — environment variables are only read at startup.

Start the React app:

```bash
npm start
```

The app opens at `http://localhost:3000`.

### 4. Log in

Use the seeded admin account:

| Field | Value |
|---|---|
| Email | `admin@company.com` |
| Password | `admin123` |

Or click **Register** on the login page to create your own account.

## Environment Variables

**`backend/.env`**

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the API server listens on | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/employee_management` |
| `JWT_SECRET` | Secret key used to sign JWTs — keep this private | `a_long_random_string` |
| `JWT_EXPIRES_IN` | Token lifetime | `1d` |

**`frontend/.env`**

| Variable | Description | Example |
|---|---|---|
| `REACT_APP_API_URL` | Base URL of the backend API, including `/api` | `http://localhost:5000/api` |

Neither `.env` file is committed to version control (`.gitignore`) — always copy from the matching `.env.example`.

## Available Scripts

**Backend** (`cd backend`)

| Command | Description |
|---|---|
| `npm run dev` | Start the API with auto-restart on file changes (nodemon) |
| `npm start` | Start the API in production mode |
| `npm run seed` | Create a default admin user (`admin@company.com` / `admin123`) |

**Frontend** (`cd frontend`)

| Command | Description |
|---|---|
| `npm start` | Start the React development server |
| `npm run build` | Build a production-optimized bundle |

## API Documentation

Full endpoint-by-endpoint reference — request/response shapes, headers, status codes — is in **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**.

Quick summary:

| Method | Endpoint | Auth | Description |
|---|---|:--:|---|
| POST | `/api/auth/register` | No | Register a new user |
| POST | `/api/auth/login` | No | Log in, returns a JWT |
| GET | `/api/auth/me` | Yes | Get the logged-in user's profile |
| GET | `/api/employees` | Yes | List employees (supports `?search=`) |
| GET | `/api/employees/:id` | Yes | Get one employee |
| POST | `/api/employees` | Yes | Create an employee |
| PUT | `/api/employees/:id` | Yes | Update an employee |
| DELETE | `/api/employees/:id` | Yes | Delete an employee |

## Authentication Flow

1. User submits credentials on the login form.
2. Backend verifies the password against the bcrypt hash stored in MongoDB.
3. On success, the backend signs a JWT containing the user's ID and returns it.
4. The frontend stores the token in `localStorage` and in React Context (`AuthContext`).
5. An Axios request interceptor automatically attaches `Authorization: Bearer <token>` to every subsequent API call.
6. The backend's `protect` middleware verifies that token on every protected route before allowing the request through.
7. If a token is missing, invalid, or expired, the API responds `401 Unauthorized` and the frontend automatically logs the user out.

## Data Model

**User**

| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `email` | String | Required, unique |
| `password` | String | Required, min 6 chars, stored as a bcrypt hash |
| `role` | String | `admin` \| `manager`, defaults to `admin` |

**Employee**

| Field | Type | Notes |
|---|---|---|
| `fullName` | String | Required |
| `email` | String | Required, unique, validated format |
| `phoneNumber` | String | Required |
| `department` | String | Required |
| `designation` | String | Required |

Both schemas include auto-managed `createdAt` / `updatedAt` timestamps.

## Deployment Notes

- Use a strong, random `JWT_SECRET` in production (never reuse the example value).
- Serve the frontend over HTTPS and restrict CORS to your actual frontend domain (currently `cors()` allows all origins — fine for development, not for production).
- Consider moving the JWT from `localStorage` to an httpOnly cookie to reduce XSS exposure.
- Point `MONGO_URI` at a managed MongoDB instance (e.g. Atlas) rather than a local database.


