# Smart Clinic Management System – Database Schema Design

## MySQL Database Design

Structured, transactional, and relational clinic data is stored in MySQL to enforce referential integrity, unique constraints, and ACID compliance across users, schedules, and appointments.

### Table: admin
- `id`: INT, Primary Key, Auto Increment
- `username`: VARCHAR(50), Not Null, Unique
- `email`: VARCHAR(100), Not Null, Unique
- `password_hash`: VARCHAR(255), Not Null
- `created_at`: TIMESTAMP, Default CURRENT_TIMESTAMP

> **Design Notes (`admin`):**
> - Stores platform administrator accounts separate from clinical users (`doctors` and `patients`) for clear role-based access control.
> - `password_hash` stores BCrypt-hashed credentials rather than plain-text passwords.

---

### Table: clinic_locations
- `id`: INT, Primary Key, Auto Increment
- `name`: VARCHAR(100), Not Null
- `address`: VARCHAR(255), Not Null
- `city`: VARCHAR(100), Not Null
- `phone`: VARCHAR(20), Not Null

> **Design Notes (`clinic_locations`):**
> - Normalizes physical clinic branches so multiple doctors can be assigned to a branch without duplicating address details.

---

### Table: doctors
- `id`: INT, Primary Key, Auto Increment
- `clinic_location_id`: INT, Foreign Key → `clinic_locations(id)` (ON DELETE SET NULL)
- `full_name`: VARCHAR(100), Not Null
- `specialty`: VARCHAR(100), Not Null
- `email`: VARCHAR(100), Not Null, Unique
- `phone`: VARCHAR(20), Not Null
- `password_hash`: VARCHAR(255), Not Null
- `available_times`: JSON, Not Null (e.g., `["09:00-10:00", "10:00-11:00", "14:00-15:00"]`)
- `is_active`: BOOLEAN, Not Null, Default TRUE
- `created_at`: TIMESTAMP, Default CURRENT_TIMESTAMP

> **Design Notes (`doctors`):**
> - `email` is `UNIQUE` to prevent duplicate doctor registrations, with format validation (`@Email`, `@NotBlank`) enforced at the Spring Boot application layer via Bean Validation.
> - Each doctor maintains their own `available_times` schedule (or dedicated availability slots) so patients only see open hours for that specific doctor.
> - Soft-deleting via `is_active = FALSE` (or `ON DELETE RESTRICT`) preserves historical medical and appointment records when a doctor leaves the clinic.

---

### Table: patients
- `id`: INT, Primary Key, Auto Increment
- `full_name`: VARCHAR(100), Not Null
- `email`: VARCHAR(100), Not Null, Unique
- `phone`: VARCHAR(20), Not Null
- `date_of_birth`: DATE, Not Null
- `password_hash`: VARCHAR(255), Not Null
- `created_at`: TIMESTAMP, Default CURRENT_TIMESTAMP

> **Design Notes (`patients`):**
> - Email and phone formats are validated in Java (`@Email`, `@Pattern`) before persistence, while MySQL enforces `NOT NULL` and `UNIQUE` constraints at the storage layer.

---

### Table: appointments
- `id`: INT, Primary Key, Auto Increment
- `doctor_id`: INT, Foreign Key → `doctors(id)` (ON DELETE RESTRICT)
- `patient_id`: INT, Foreign Key → `patients(id)` (ON DELETE RESTRICT)
- `appointment_time`: DATETIME, Not Null
- `duration_minutes`: INT, Not Null, Default 60
- `status`: INT, Not Null, Default 0 (`0 = Scheduled`, `1 = Completed`, `2 = Cancelled`)
- `created_at`: TIMESTAMP, Default CURRENT_TIMESTAMP
- **Constraints:** `UNIQUE KEY uq_doctor_slot (doctor_id, appointment_time)`

> **Design Notes (`appointments`):**
> - **Overlapping Appointments:** A composite unique constraint on `(doctor_id, appointment_time)` combined with service-layer validation prevents a doctor from being double-booked for the same one-hour time slot.
> - **Data Retention & Deletion Policy:** Foreign keys use `ON DELETE RESTRICT` rather than `ON DELETE CASCADE` because healthcare regulations require retaining historical patient appointment logs forever; canceled bookings update `status = 2` instead of deleting rows.

---

## MongoDB Collection Design

Semi-structured, rapidly evolving clinical records—such as prescriptions with variable medication lists, free-form physician notes, pharmacy metadata, and follow-up tags—are stored in MongoDB to avoid rigid schema migrations.

### Collection: prescriptions

```json
{
  "_id": "ObjectId('665f1a9b2c4d8e001f3a9012')",
  "appointmentId": 131,
  "patientId": 26,
  "patientName": "John Smith",
  "doctorId": 4,
  "doctorName": "Dr. Emily Adams",
  "issuedAt": "2025-05-23T10:45:00Z",
  "medications": [
    {
      "name": "Vitamin C tablets",
      "dosage": "500mg",
      "frequency": "Twice a day",
      "durationDays": 30
    },
    {
      "name": "Loratadine",
      "dosage": "10mg",
      "frequency": "Once daily as needed",
      "durationDays": 14
    }
  ],
  "doctorNotes": "Take Vitamin C after meals. Monitor symptoms and schedule a follow-up if congestion persists.",
  "refillCount": 1,
  "pharmacy": {
    "name": "Walgreens SF",
    "location": "Market Street",
    "phone": "+1-415-555-0194"
  },
  "tags": ["outpatient", "vitamin-supplement", "allergy-care"],
  "metadata": {
    "schemaVersion": "1.1",
    "signedDigitally": true,
    "attachments": [
      {
        "fileName": "lab-summary-2025-05.pdf",
        "mimeType": "application/pdf",
        "storageUrl": "[https://storage.smartclinic.local/docs/lab-summary-2025-05.pdf](https://storage.smartclinic.local/docs/lab-summary-2025-05.pdf)"
      }
    ]
  }
}
