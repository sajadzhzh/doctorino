Doctorino – Authentication API Contract
1. Overview
This document defines the authentication API contract for the Doctorino medical appointment booking platform.

The system supports three user roles:
- Patient: A regular user who can register and book appointments.
- Doctor: A verified doctor who can manage appointments and patient information.
- Admin: An administrator who manages users, doctors, and platform activities.
Important: All users who register through the public registration page will have the patient role by default. Doctor and admin roles are assigned through administrative processes.
2. Authentication Endpoints
2.1. User Registration
Endpoint: POST /api/auth/register

Registers a new patient account.

- Request Body:
{
  "fullName": "John Doe",
  "phone": "09123456789",
  "password": "Password123"
}
- Success Response:
{
  "success": true,
  "message": "Registration completed successfully.",
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "phone": "09123456789",
    "role": "patient"
  }
}
2.2. User Login
Endpoint: POST /api/auth/login

Authenticates an existing user.

- Request Body:
{
  "phone": "09123456789",
  "password": "Password123",
  "remember": true
}
- Success Response:
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "phone": "09123456789",
    "role": "patient"
  }
}
The authentication system should use a secure session mechanism, preferably an HttpOnly, Secure cookie.
2.3. Get Current User
Endpoint: GET /api/auth/me

Returns the currently authenticated user's information.

- Success Response:
{
  "success": true,
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "phone": "09123456789",
    "email": null,
    "role": "patient",
    "status": "active"
  }
}
2.4. User Logout
Endpoint: POST /api/auth/logout

Logs out the current user and invalidates their session.

- Success Response:
{
  "success": true,
  "message": "Logout successful."
}
3. Password Recovery
The password recovery process will not use an OTP verification system.
3.1. Forgot Password
Endpoint: POST /api/auth/forgot-password

Starts the password recovery process.

- Request Body:
{
  "phone": "09123456789"
}
- Success Response:
{
  "success": true,
  "message": "If an account exists with this phone number, password recovery instructions will be provided."
}
For security reasons, the API should not reveal whether the submitted phone number belongs to an existing account.
3.2. Reset Password
- Endpoint: POST /api/auth/reset-password

Sets a new password using a secure, time-limited reset token.

- Request Body:
{
  "resetToken": "secure-reset-token",
  "password": "NewPassword123"
}
- Success Response:
{
  "success": true,
  "message": "Password has been reset successfully."
}
Security Requirements:
- Reset tokens must be secure and time-limited.
- Passwords must contain at least 8 characters.
- Passwords must be securely hashed before storage.
- Reset tokens must become invalid after use.
- Existing sessions should be invalidated after a successful password reset.
- A secure method for delivering the reset token must be selected before implementation.
4. Standard API Response Structure
All API endpoints should follow a consistent response structure.
- Success Response
interface ApiSuccess<T> {
  success: true;
  message?: string;
  data: T;
}
- Error Response
interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string>;
}
- Example Error Response:
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "phone": "Invalid phone number.",
    "password": "Password must contain at least 8 characters."
  }
}
5. HTTP Status Codes
Status Code	Description
- 200	Request successful
- 201	Resource created successfully
- 400	Bad request
- 401	Unauthorized
- 403	Forbidden
- 404	Resource not found
- 409	Conflict (e.g. duplicate phone number)
- 422	Validation error
- 429	Too many requests
- 500	Internal server error
6. Endpoint Summary
- Method	Endpoint	Description
- POST	/api/auth/register	Register a new patient
- POST	/api/auth/login	Authenticate a user
- GET	/api/auth/me	Get current user information
- POST	/api/auth/logout	Log out the current user
- POST	/api/auth/forgot-password	Start password recovery
- POST	/api/auth/reset-password	Set a new password
7. General Security Requirements
- All passwords must be securely hashed.
- Authentication must use secure session management.
- Protected endpoints must verify user authentication.
- Role-based authorization must be enforced.
- Input data must be validated on the server.
- Sensitive information must never be exposed in API responses.
- Login and password recovery endpoints must have rate limiting.
Document: Doctorino Authentication API Contract
Version: 1.0
Status: Planning – UI completed, backend implementation pending.