# 🔐 Authentication Service API

A production-inspired authentication service built with **Node.js**, **Express.js**, **TypeScript**, **Prisma**, and **PostgreSQL**.

This project was built to understand how modern authentication systems are designed and implemented beyond simple login and registration. It focuses on secure authentication flows, session management, role-based authorization, password recovery, and clean backend architecture.

---

## 🚀 Features

### Authentication

- User Registration
- User Login
- JWT Access Token Authentication
- Refresh Token Authentication
- Secure Logout
- Protected Routes

### Authorization

- Role-Based Access Control (RBAC)
- Admin-only Route Protection

### Account Security

- Forgot Password
- Password Reset
- Email Verification
- Password Hashing with bcrypt

### Session Management

- Secure Refresh Token Storage
- Hashed Refresh Tokens
- Token Revocation
- Token Expiration

### Backend Architecture

- Feature-based folder structure
- Layered architecture
- Request validation using Zod
- Centralized error handling
- Prisma ORM with PostgreSQL

---

# 🏗 Architecture

The application follows a layered architecture where each layer has a single responsibility.

```text
                Client
                   │
                   ▼
             Express Server
                   │
                   ▼
                Routes
                   │
                   ▼
             Controllers
                   │
                   ▼
               Services
                   │
                   ▼
        Prisma ORM / PostgreSQL
```

For protected routes:

```text
Client
   │
Access Token
   │
   ▼
Authentication Middleware
   │
Role Authorization Middleware
   │
Controller
   │
Service
   │
Database
```

---

# 📂 Project Structure

```text
src
├── app.ts
├── server.ts
│
├── config/
│
├── constants/
│
├── middlewares/
│   ├── auth.middleware.ts
│   ├── authorize.middleware.ts
│   └── errorHandler.ts
│
├── modules/
│   ├── auth/
│   │   ├── controller
│   │   ├── service
│   │   ├── routes
│   │   ├── validation
│   │   └── jwt
│   │
│   └── user/
│       ├── controller
│       ├── service
│       ├── routes
│       └── validation
│
├── utils/
│
└── generated/
    └── prisma/

prisma
├── schema.prisma
└── migrations/
```

---

# 📦 Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JSON Web Tokens (JWT)
- bcrypt
- Zod
- Pino Logger

---

# 🗄 Database Models

The application consists of four primary models:

### User

Stores user account information.

### RefreshToken

Maintains authenticated sessions using hashed refresh tokens.

### PasswordResetToken

Stores temporary password reset tokens.

### EmailVerificationToken

Stores verification tokens for account activation.

> **Note:** All tokens are stored as hashes instead of plain text for improved security.

---

# 🔄 Authentication Flow

## Registration

```text
Register
     │
Validate Input
     │
Hash Password
     │
Create User
     │
Return Success
```

---

## Login

```text
Login
     │
Validate Credentials
     │
Generate Access Token
     │
Generate Refresh Token
     │
Hash Refresh Token
     │
Store Session
     │
Return Tokens
```

---

## Refresh Token

```text
Refresh Token
      │
Verify JWT
      │
Hash Token
      │
Find Session
      │
Generate New Access Token
      │
Return Access Token
```

---

## Logout

```text
Logout
     │
Verify Refresh Token
     │
Find Session
     │
Revoke Session
     │
Return Success
```

---

## Password Reset

```text
Forgot Password
       │
Generate Token
       │
Hash Token
       │
Store Token
       │
Reset Password
       │
Update Password
```

---

## Email Verification

```text
Generate Token
      │
Store Hash
      │
Verify Token
      │
Mark User Verified
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Authenticate user |
| POST | `/api/v1/auth/refresh` | Generate a new access token |
| POST | `/api/v1/auth/logout` | Logout user |
| POST | `/api/v1/auth/forgot-password` | Generate password reset token |
| POST | `/api/v1/auth/reset-password` | Reset password |
| POST | `/api/v1/auth/verify-email` | Verify email address |

---

## Users

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/users/me` | Get authenticated user |
| DELETE | `/api/v1/users/:id` | Delete user (Admin only) |
| GET | `/api/v1/users/dashboard` | Admin dashboard |

---

# 🔒 Security Features

- Passwords are hashed using **bcrypt**
- Refresh tokens are stored as hashes
- Password reset tokens are hashed
- Email verification tokens are hashed
- JWT authentication
- Refresh token revocation
- Role-Based Authorization (RBAC)
- Input validation using Zod
- Centralized error handling

---

# ⚙️ Getting Started

## Prerequisites

- Node.js 18+
- PostgreSQL

---

## Installation

```bash
git clone https://github.com/<your-username>/authentication-service.git

cd authentication-service

npm install
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=3000

DATABASE_URL=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

JWT_ACCESS_TOKEN_EXPIRY=1h
JWT_REFRESH_TOKEN_EXPIRY=7d
```

---

## Run Database Migrations

```bash
npx prisma migrate dev
```

---

## Generate Prisma Client

```bash
npx prisma generate
```

---

## Start Development Server

```bash
npm run dev
```

---

# 📈 Future Improvements

- OAuth (Google / GitHub)
- Docker Support
- Email Provider Integration
- Refresh Token Rotation
- Rate Limiting
- Redis Session Store
- Two-Factor Authentication (2FA)

---

# 📚 What I Learned

Building this project helped me understand:

- Authentication vs Authorization
- JWT Access & Refresh Token strategy
- Secure session management
- Role-Based Access Control
- Password recovery flows
- Email verification flows
- Prisma schema design
- Feature-based backend architecture
- Express middleware design
- Layered application architecture
- Error handling patterns

---

# 📄 License

This project is licensed under the MIT License.
