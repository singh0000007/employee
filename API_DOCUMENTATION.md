# API Documentation

Base URL (local development):

```
http://localhost:5000/api
```

All request and response bodies are JSON. Protected endpoints require a JWT sent in the `Authorization` header:

```
Authorization: Bearer <token>
```

---

## Table of Contents

- [Authentication](#authentication)
  - [Register](#1-register-a-new-user)
  - [Login](#2-login)
  - [Get current user](#3-get-current-user)
- [Employees](#employees)
  - [List / search employees](#4-list--search-employees)
  - [Get one employee](#5-get-one-employee)
  - [Create employee](#6-create-employee)
  - [Update employee](#7-update-employee)
  - [Delete employee](#8-delete-employee)
- [Error Format](#error-format)
- [Status Codes Used](#status-codes-used)

---

## Authentication

### 1. Register a new user

Creates a new user account and returns an auth token immediately (the user is logged in right after registering).

```
POST /api/auth/register
```

**Auth required:** No

**Request body**

| Field | Type | Required | Notes |
|---|---|:--:|---|
| `name` | string | Yes | Full name |
| `email` | string | Yes | Must be unique |
| `password` | string | Yes | Minimum 6 characters |
| `role` | string | No | `admin` or `manager`; defaults to `admin` |


### 2. Login

Authenticates a user and returns a JWT.

```
POST /api/auth/login
```

**Auth required:** No

**Request body**

| Field | Type | Required |
|---|---|:--:|
| `email` | string | Yes |
| `password` | string | Yes |


### 3. Get current user

Returns the profile of the currently authenticated user. Useful for restoring session state on app load.

```
GET /api/auth/me
```

**Auth required:** Yes


### 4. List / search employees

Returns all employees, or a filtered subset if a `search` query parameter is provided. Search matches (case-insensitive, partial match) against `fullName`, `email`, `phoneNumber`, `department`, and `designation`.

```
GET /api/employees
GET /api/employees?search=<term>
```

**Auth required:** Yes

**Query parameters**

| Param | Type | Required | Description |
|---|---|:--:|---|
| `search` | string | No | Filters results across name, email, phone, department, designation |

**Example request**

```
GET /api/employees?search=engineering
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```


### 5. Get one employee

Fetches a single employee record by ID — used to pre-fill the edit form.

```
GET /api/employees/:id
```

**Auth required:** Yes


### 6. Create employee

```
POST /api/employees
```

**Auth required:** Yes

**Request body**

| Field | Type | Required |
|---|---|:--:|
| `fullName` | string | Yes |
| `email` | string | Yes (must be unique) |
| `phoneNumber` | string | Yes |
| `department` | string | Yes |
| `designation` | string | Yes |



### 7. Update employee

Partially or fully updates an existing employee. Only fields included in the request body are changed.

```
PUT /api/employees/:id
```

**Auth required:** Yes

**Request body** — any subset of:

| Field | Type |
|---|---|
| `fullName` | string |
| `email` | string |
| `phoneNumber` | string |
| `department` | string |
| `designation` | string |

**Example request**

```json
PUT /api/employees/66b1f1d2a1b2c3d4e5f6a7c1
Authorization: Bearer <token>
Content-Type: application/json

{
  "designation": "Senior Software Engineer"
}
```

**Success response — `200 OK`**

Returns the updated employee document.

**Error responses**

| Status | Cause | Body |
|---|---|---|
| `404` | No employee with that ID | `{ "message": "Employee not found" }` |

---

### 8. Delete employee

```
DELETE /api/employees/:id
```

**Auth required:** Yes

**Example request**

```
DELETE /api/employees/66b1f1d2a1b2c3d4e5f6a7c1
Authorization: Bearer <token>
```

**Success response — `200 OK`**

```json
{
  "message": "Employee removed",
  "id": "66b1f1d2a1b2c3d4e5f6a7c1"
}
```

**Error responses**

| Status | Cause | Body |
|---|---|---|
| `404` | No employee with that ID | `{ "message": "Employee not found" }` |

---

## Error Format

All error responses share the same shape:

```json
{
  "message": "Human-readable description of what went wrong"
}
```

Unhandled server errors return `500` with the underlying error message in the same `message` field.

## Status Codes Used

| Code | Meaning | Used when |
|---|---|---|
| `200 OK` | Success | Successful GET, PUT, DELETE |
| `201 Created` | Resource created | Successful POST (register, create employee) |
| `400 Bad Request` | Invalid input | Missing/invalid fields, duplicate email |
| `401 Unauthorized` | Auth failure | Missing/invalid/expired token, wrong login credentials |
| `404 Not Found` | Resource missing | Employee ID doesn't exist, unknown route |
| `500 Internal Server Error` | Unexpected server error | Database errors, uncaught exceptions |
