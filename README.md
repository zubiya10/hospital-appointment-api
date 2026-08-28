# Hospital Appointment API

A REST API for managing patients, doctors, and hospital appointments using **Node.js, Express, TypeScript, Prisma, and PostgreSQL**.

---

## 1. Technologies Used

* Node.js
* TypeScript
* Express.js
* Prisma ORM
* PostgreSQL
* ts-node
* Swagger UI

---

## 2. Project Structure

```text
hospital-appointment-api/
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── appointments.ts
│   ├── doctors.ts
│   ├── patients.ts
│   ├── server.ts
│   ├── swagger.ts
│   │
│   └── lib/
│       └── prisma.ts
│
├── .env
├── package.json
├── package-lock.json
└── README.md
```

---

# 3. Running the API

Install dependencies:

```bash
npm install
```

Run the database seed:

```bash
npm run seed
```

Start the server:

```bash
npm start
```

The API will run at:

```text
http://localhost:3000
```

Swagger documentation:

```text
http://localhost:3000/api-docs
```

---

# 4. API Base URL

```text
http://localhost:3000
```

All API endpoints below use this base URL.

---

# 5. Health Check

## GET `/`

Checks whether the API is running.

### Request

```http
GET /
```

### Expected Response

```json
{
  "message": "Hospital Appointment API is running"
}
```

### Status Code

```text
200 OK
```

---

# 6. Database Health Check

## GET `/health`

Checks whether the API can connect to PostgreSQL.

### Request

```http
GET /health
```

### Expected Response

```json
{
  "status": "ok",
  "database": "connected"
}
```

### Status Code

```text
200 OK
```

If the database connection fails:

```json
{
  "status": "error",
  "database": "disconnected"
}
```

---

# 7. Patient APIs

## POST `/patients`

Creates a new patient.

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "dateOfBirth": "1995-05-20"
}
```

### Required Fields

* `name`
* `email`

### Optional Fields

* `phone`
* `dateOfBirth`

### Expected Response

```json
{
  "id": 9,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "date_of_birth": "1995-05-20T00:00:00.000Z",
  "created_at": "2026-08-28T15:00:00.000Z"
}
```

### Status Code

```text
201 Created
```

### Validation Errors

Missing name/email:

```json
{
  "error": "Name and email are required"
}
```

Invalid email:

```json
{
  "error": "Invalid email format"
}
```

Invalid phone:

```json
{
  "error": "Phone must be exactly 10 digits"
}
```

Invalid date of birth:

```json
{
  "error": "Invalid date of birth"
}
```

Duplicate email:

```json
{
  "error": "Email already exists"
}
```

---

# 8. Get Patient

## GET `/patients/:id`

Gets a patient using their ID.

### Example

```http
GET /patients/6
```

### Expected Response

```json
{
  "id": 6,
  "name": "Aditi Mehra",
  "email": "aditi@example.com",
  "phone": "9876543210",
  "date_of_birth": "1990-04-12T00:00:00.000Z",
  "created_at": "2026-08-28T15:05:58.316Z"
}
```

### Status Code

```text
200 OK
```

### If Patient Does Not Exist

```json
{
  "error": "Patient not found"
}
```

### Status Code

```text
404 Not Found
```

---

# 9. Search Patients

## GET `/patients`

Searches patients by name.

### Example

```http
GET /patients?name=Aditi
```

### Expected Response

```json
[
  {
    "id": 6,
    "name": "Aditi Mehra",
    "email": "aditi@example.com",
    "phone": "9876543210",
    "date_of_birth": "1990-04-12T00:00:00.000Z",
    "created_at": "2026-08-28T15:05:58.316Z"
  }
]
```

If no name is supplied:

```http
GET /patients
```

the API returns the available patients according to the search implementation.

---

# 10. Update Patient Phone

## PATCH `/patients/:id/phone`

Updates a patient's phone number.

### Example

```http
PATCH /patients/6/phone
```

### Request Body

```json
{
  "phone": "9123456789"
}
```

### Expected Response

```json
{
  "id": 6,
  "name": "Aditi Mehra",
  "email": "aditi@example.com",
  "phone": "9123456789"
}
```

### Status Code

```text
200 OK
```

### Invalid Phone

```json
{
  "error": "Phone must be exactly 10 digits"
}
```

---

# 11. Delete Patient

## DELETE `/patients/:id`

Deletes a patient.

### Example

```http
DELETE /patients/6
```

### Expected Response

The deleted patient record is returned.

```json
{
  "id": 6,
  "name": "Aditi Mehra",
  "email": "aditi@example.com"
}
```

### Status Code

```text
200 OK
```

### If Patient Does Not Exist

```json
{
  "error": "Patient not found"
}
```

---

# 12. Doctor APIs

## POST `/doctors`

Creates a new doctor.

### Request Body

```json
{
  "name": "Dr. New Doctor",
  "specialty": "Cardiology",
  "email": "doctor@example.com"
}
```

### Required Fields

* `name`
* `specialty`
* `email`

### Expected Response

```json
{
  "id": 9,
  "name": "Dr. New Doctor",
  "specialty": "Cardiology",
  "email": "doctor@example.com",
  "created_at": "2026-08-28T15:30:00.000Z"
}
```

### Status Code

```text
201 Created
```

### Duplicate Email

```json
{
  "error": "Email already exists"
}
```

### Status Code

```text
409 Conflict
```

---

# 13. Get Doctor

## GET `/doctors/:id`

Gets a doctor using their ID.

### Example

```http
GET /doctors/8
```

### Expected Response

```json
{
  "id": 8,
  "name": "Dr. Test",
  "specialty": "Neurology",
  "email": "test.doctor@example.com",
  "created_at": "2026-08-28T15:14:07.384Z"
}
```

### Status Code

```text
200 OK
```

---

# 14. List Doctors

## GET `/doctors`

Returns doctors.

### Example

```http
GET /doctors
```

### Expected Response

```json
[
  {
    "id": 6,
    "name": "Dr. Ananya",
    "specialty": "Dermatology",
    "email": "ananya@hospital.io"
  },
  {
    "id": 5,
    "name": "Dr. Priya Sharma",
    "specialty": "Cardiology",
    "email": "priya.sharma@hospital.io"
  }
]
```

---

# 15. Filter Doctors by Specialty

## GET `/doctors?specialty=Neurology`

Returns doctors with a specific specialty.

### Request

```http
GET /doctors?specialty=Neurology
```

### Expected Response

```json
[
  {
    "id": 7,
    "name": "Dr. Rahul Mehta",
    "specialty": "Neurology",
    "email": "rahul.mehta@hospital.io"
  },
  {
    "id": 8,
    "name": "Dr. Test",
    "specialty": "Neurology",
    "email": "test.doctor@example.com"
  }
]
```

---

# 16. Delete Doctor

## DELETE `/doctors/:id`

Deletes a doctor.

### Example

```http
DELETE /doctors/8
```

### Expected Response

The deleted doctor record is returned.

### If Doctor Does Not Exist

```json
{
  "error": "Doctor not found"
}
```

---

# 17. Appointment APIs

## POST `/appointments`

Books an appointment for a patient with a doctor.

### Request Body

```json
{
  "patientId": 6,
  "doctorId": 8,
  "date": "2026-10-05T10:00:00",
  "notes": "Regular consultation"
}
```

### Required Fields

* `patientId`
* `doctorId`
* `date`

### Optional Field

* `notes`

### Expected Response

```json
{
  "id": 13,
  "patient_id": 6,
  "doctor_id": 8,
  "appointment_date": "2026-10-05T04:30:00.000Z",
  "status": "scheduled",
  "notes": "Regular consultation",
  "created_at": "2026-08-28T15:27:26.952Z",
  "patients": {
    "name": "Aditi Mehra",
    "email": "aditi@example.com"
  },
  "doctors": {
    "name": "Dr. Test",
    "specialty": "Neurology"
  }
}
```

### Status Code

```text
201 Created
```

---

# 18. Appointment Validation

The API validates:

### Invalid Patient ID

```json
{
  "error": "Invalid patient ID"
}
```

### Invalid Doctor ID

```json
{
  "error": "Invalid doctor ID"
}
```

### Invalid Date

```json
{
  "error": "Invalid appointment date"
}
```

### Past Appointment

```json
{
  "error": "Appointment date must be in the future"
}
```

### Invalid Notes

```json
{
  "error": "Notes must be a string"
}
```

### Patient Does Not Exist

```json
{
  "error": "Patient not found"
}
```

### Doctor Does Not Exist

```json
{
  "error": "Doctor not found"
}
```

### Doctor Already Booked

```json
{
  "error": "Doctor already has an appointment at this time"
}
```

The duplicate appointment returns:

```text
409 Conflict
```

---

# 19. Get Full Appointment

## GET `/appointments/:id`

Gets complete appointment details including patient and doctor information.

### Example

```http
GET /appointments/13
```

### Expected Response

```json
{
  "id": 13,
  "patient_id": 6,
  "doctor_id": 8,
  "appointment_date": "2026-10-05T04:30:00.000Z",
  "status": "scheduled",
  "notes": "Regular consultation",
  "created_at": "2026-08-28T15:27:26.952Z",
  "patients": {
    "id": 6,
    "name": "Aditi Mehra",
    "email": "aditi@example.com",
    "phone": "9876543210"
  },
  "doctors": {
    "id": 8,
    "name": "Dr. Test",
    "specialty": "Neurology",
    "email": "test.doctor@example.com"
  }
}
```

---

# 20. Get Doctor's Upcoming Appointments

## GET `/doctors/:id/appointments`

Returns upcoming scheduled appointments for a doctor.

### Example

```http
GET /doctors/8/appointments
```

### Expected Response

```json
[
  {
    "id": 13,
    "patient_id": 6,
    "doctor_id": 8,
    "appointment_date": "2026-10-05T04:30:00.000Z",
    "status": "scheduled",
    "notes": "Regular consultation",
    "patients": {
      "name": "Aditi Mehra",
      "phone": "9876543210"
    }
  }
]
```

Completed and cancelled appointments are not included.

---

# 21. Update Appointment Status

## PATCH `/appointments/:id/status`

Changes the appointment status.

### Allowed Status Values

```text
scheduled
completed
cancelled
```

### Example Request

```http
PATCH /appointments/13/status
```

### Request Body

```json
{
  "status": "completed"
}
```

### Expected Response

```json
{
  "id": 13,
  "patient_id": 6,
  "doctor_id": 8,
  "appointment_date": "2026-10-05T04:30:00.000Z",
  "status": "completed",
  "notes": "Regular consultation"
}
```

### Invalid Status

```json
{
  "error": "Status must be scheduled, completed, or cancelled"
}
```

### Appointment Not Found

```json
{
  "error": "Appointment not found"
}
```

---

# 22. Cancel All Patient Appointments

## PATCH `/patients/:id/appointments/cancel`

Cancels all scheduled appointments belonging to a patient.

### Example

```http
PATCH /patients/6/appointments/cancel
```

### Expected Response

```json
{
  "message": "Appointments cancelled",
  "count": 2
}
```

The `count` represents the number of appointments that were changed to `cancelled`.

---

# 23. Delete Appointment

## DELETE `/appointments/:id`

Deletes an appointment.

### Example

```http
DELETE /appointments/13
```

### Expected Response

The deleted appointment record is returned.

### If Appointment Does Not Exist

```json
{
  "error": "Appointment not found"
}
```

---

# 24. 404 Route Handling

If an unknown endpoint is requested:

### Example

```http
GET /something-that-does-not-exist
```

### Response

```json
{
  "error": "Route not found",
  "path": "/something-that-does-not-exist"
}
```

### Status Code

```text
404 Not Found
```

---

# 25. HTTP Status Codes

| Code | Meaning                                          |
| ---- | ------------------------------------------------ |
| 200  | Request successful                               |
| 201  | Resource created                                 |
| 400  | Invalid request/data                             |
| 404  | Resource or route not found                      |
| 409  | Conflict, such as duplicate email or appointment |
| 500  | Internal server error                            |

---

# 26. Complete Endpoint List

| Method | Endpoint                            | Purpose                        |
| ------ | ----------------------------------- | ------------------------------ |
| GET    | `/`                                 | Check API                      |
| GET    | `/health`                           | Check database                 |
| POST   | `/patients`                         | Create patient                 |
| GET    | `/patients`                         | Search/list patients           |
| GET    | `/patients/:id`                     | Get patient                    |
| PATCH  | `/patients/:id/phone`               | Update phone                   |
| DELETE | `/patients/:id`                     | Delete patient                 |
| POST   | `/doctors`                          | Create doctor                  |
| GET    | `/doctors`                          | List/filter doctors            |
| GET    | `/doctors/:id`                      | Get doctor                     |
| DELETE | `/doctors/:id`                      | Delete doctor                  |
| POST   | `/appointments`                     | Book appointment               |
| GET    | `/appointments/:id`                 | Get appointment                |
| GET    | `/doctors/:id/appointments`         | Doctor's upcoming appointments |
| PATCH  | `/appointments/:id/status`          | Update appointment status      |
| PATCH  | `/patients/:id/appointments/cancel` | Cancel patient's appointments  |
| DELETE | `/appointments/:id`                 | Delete appointment             |

---

# 27. Swagger Documentation

Interactive API documentation is available at:

```text
http://localhost:3000/api-docs
```

Swagger allows you to:

* View all endpoints
* See request parameters
* See request bodies
* See response codes
* Send API requests directly from the browser
* Test the API without PowerShell

---

# 28. Database Models

## Patient

```text
patients
├── id
├── name
├── email
├── phone
├── date_of_birth
└── created_at
```

## Doctor

```text
doctors
├── id
├── name
├── specialty
├── email
└── created_at
```

## Appointment

```text
appointments
├── id
├── patient_id
├── doctor_id
├── appointment_date
├── status
├── notes
└── created_at
```

---

# 29. Relationships

```text
Patient
   │
   │ 1
   │
   │
   │ many
   ▼
Appointment
   ▲
   │ many
   │
   │ 1
   │
Doctor
```

One patient can have multiple appointments.

One doctor can have multiple appointments.

Each appointment belongs to one patient and one doctor.

---

# 30. Current Features

The API currently supports:

* Patient management
* Doctor management
* Appointment booking
* Appointment lookup
* Doctor appointment schedules
* Appointment status management
* Appointment cancellation
* Appointment deletion
* Email validation
* Phone validation
* Date validation
* Future appointment validation
* Patient existence validation
* Doctor existence validation
* Duplicate appointment prevention
* Duplicate email prevention
* Database health checking
* 404 route handling
* Global error handling
* Swagger API documentation

---

# 31. Future Improvements

Possible next features:

1. User authentication
2. Patient login
3. Doctor login
4. Admin login
5. Role-based authorization
6. Password hashing
7. JWT authentication
8. Appointment rescheduling
9. Doctor availability/time slots
10. Pagination
11. Better database constraints
12. Automated tests
13. Frontend application
14. Deployment
15. Production environment configuration

---

# 32. Development Command

Start the development server:

```bash
npm start
```

Seed the database:

```bash
npm run seed
```

Swagger:

```text
http://localhost:3000/api-docs
```

API:

```text
http://localhost:3000
```

---

## Hospital Appointment API

**Version:** 1.0.0

**Status:** Development

**Backend:** Node.js + Express + TypeScript

**Database:** PostgreSQL

**ORM:** Prisma

```
```
## Project Status

Hospital Appointment API completed with:
- Patient management
- Doctor management
- Appointment booking
- Appointment status management
- Appointment conflict prevention
- Input validation
- Error handling
- CORS support
- Health check
- PostgreSQL database with Prisma ORM
