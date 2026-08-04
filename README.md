# Employee Management System (MERN Stack)

A simple, full-featured Employee Management System built with MongoDB, Express, React, and Node.js. Includes secure login/registration and full CRUD for employee records.

## Features

- **Authentication** — Register/login with JWT, passwords hashed with bcrypt
- **View employees** — Table of all employee records
- **Add employee** — Create a new record
- **Update employee** — Edit an existing record
- **Delete employee** — Remove a record (with confirmation)
- **Search employees** — Live search across name, email, department, and designation

Employee record fields: **Full Name, Email, Phone Number, Department, Designation**

## Project Structure

```
employee-management-system/
├── backend/           Express + MongoDB API
│   ├── config/         DB connection
│   ├── middleware/      JWT auth middleware
│   ├── models/          User & Employee schemas
│   ├── routes/           Auth & Employee routes
│   ├── seed.js           Creates a default admin login
│   └── server.js          App entry point
└── frontend/           React app
    └── src/
        ├── api/           Axios instance
        ├── context/        Auth context (global login state)
        ├── components/       Navbar, PrivateRoute
        └── pages/            Login, Register, Dashboard, EmployeeForm
```

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally, or a free MongoDB Atlas cluster (get a connection string at mongodb.com/atlas)

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string and a secret key:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_management
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=1d
```

Create a default admin login (email: `admin@company.com`, password: `admin123`):

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

## 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

The default `.env` already points to `http://localhost:5000/api`, which matches the backend above.

Start the React app:

```bash
npm start
```

The app will open at `http://localhost:3000`.

## 3. Log In

Use the seeded admin account:
- **Email:** admin@company.com
- **Password:** admin123

Or click "Register here" on the login page to create your own account.

## API Reference

| Method | Endpoint                | Description                    | Auth required |
|--------|--------------------------|---------------------------------|:--:|
| POST   | /api/auth/register       | Register a new user             | No |
| POST   | /api/auth/login          | Log in, returns JWT             | No |
| GET    | /api/auth/me             | Get current user profile        | Yes |
| GET    | /api/employees           | List all employees              | Yes |
| GET    | /api/employees?search=x  | Search employees                | Yes |
| GET    | /api/employees/:id       | Get one employee                | Yes |
| POST   | /api/employees           | Create employee                 | Yes |
| PUT    | /api/employees/:id       | Update employee                 | Yes |
| DELETE | /api/employees/:id       | Delete employee                 | Yes |

All employee routes require an `Authorization: Bearer <token>` header — the frontend handles this automatically once you're logged in.

## Notes

- This is intentionally a simple/minimal implementation — a great starting point you can extend with things like pagination, role-based permissions, profile pictures, CSV export, etc.
- For production, use a strong random `JWT_SECRET` and enable HTTPS.
