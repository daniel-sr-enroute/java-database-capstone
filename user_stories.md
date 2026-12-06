# User Story Template

**Title:**
_As a [user role], I want [feature/goal], so that [reason]._

**Acceptance Criteria:**
1. [Criteria 1]
2. [Criteria 2]
3. [Criteria 3]

**Priority:** [High/Medium/Low]
**Story Points:** [Estimated Effort in Points]
**Notes:**
- [Additional information or edge cases]

---

## Admin User Stories

### 1. Admin Portal Login
**Title:**
_As an admin, I want to log into the portal with my username and password, so that I can manage the platform securely._

**Acceptance Criteria:**
1. The login page provides input fields for username and password along with a submit button.
2. Entering valid admin credentials authenticates the user, issues a valid session/JWT token, and redirects to the Admin Dashboard.
3. Entering invalid credentials displays a clear error message without granting access to protected admin routes.

**Priority:** High
**Story Points:** 3
**Notes:**
- Passwords must be verified securely using hashed credentials (e.g., BCrypt), and failed login attempts should be logged.

### 2. Admin Portal Logout
**Title:**
_As an admin, I want to log out of the portal, so that I can protect system access when finished._

**Acceptance Criteria:**
1. A visible "Logout" button is accessible from the navigation bar on all authenticated admin pages.
2. Clicking "Logout" invalidates the active session or clears the authentication token and redirects the user to the login/role-selection screen.
3. Attempting to navigate back or access protected admin endpoints after logging out requires re-authentication.

**Priority:** High
**Story Points:** 2
**Notes:**
- Ensure browser back-button caching does not expose sensitive dashboard data after logout.

### 3. Add Doctors to the Portal
**Title:**
_As an admin, I want to add doctors to the portal, so that they can access the system and manage patient appointments._

**Acceptance Criteria:**
1. The Admin Dashboard includes an "Add Doctor" form requiring name, specialty, email, phone number, and available time slots.
2. Submitting valid doctor details persists the new doctor record in MySQL and displays a confirmation message.
3. Missing required fields or duplicate email addresses trigger validation errors and prevent duplicate entries.

**Priority:** High
**Story Points:** 5
**Notes:**
- Newly added doctors should immediately appear in the portal's doctor directory and search/filter views.

### 4. Delete Doctor's Profile from the Portal
**Title:**
_As an admin, I want to delete a doctor's profile from the portal, so that inactive or departed doctors are removed from the system._

**Acceptance Criteria:**
1. Each doctor entry in the admin management list includes a "Delete" action button.
2. Clicking "Delete" prompts a confirmation dialog before permanently removing the doctor record from the MySQL database.
3. Upon deletion, the doctor no longer appears in patient booking searches or portal listings.

**Priority:** Medium
**Story Points:** 3
**Notes:**
- Handle cascading or existing scheduled appointments gracefully so orphaned appointment records do not cause application errors.

### 5. Track Monthly Appointment Statistics via MySQL Stored Procedure
**Title:**
_As an admin, I want to run a stored procedure in MySQL CLI to get the number of appointments per month, so that I can track platform usage statistics._

**Acceptance Criteria:**
1. A stored procedure (e.g., `GetMonthlyAppointmentStats`) is defined in the MySQL database aggregating appointment counts grouped by year and month.
2. Executing `CALL GetMonthlyAppointmentStats();` in the MySQL CLI returns an accurate breakdown of total appointments per month.
3. The query executes cleanly even when months have zero or multiple appointments across different doctors.

**Priority:** Medium
**Story Points:** 3
**Notes:**
- Document the stored procedure SQL definition in the repository's database scripts folder for reproducibility.

---

## Patient User Stories

### 1. Browse Doctors Without Logging In
**Title:**
_As a patient, I want to view a list of doctors without logging in, so that I can explore options before registering._

**Acceptance Criteria:**
1. The public doctor directory page is accessible without authentication and displays each doctor's name, specialty, email, and available time slots.
2. Users can filter doctors by specialty or availability (such as AM/PM) and search by name without signing in.
3. Clicking "Book Now" while unauthenticated prompts the user to log in or register before completing a booking.

**Priority:** High
**Story Points:** 3
**Notes:**
- Configure `/public/**` or the public doctor listing endpoint in Spring Security to permit unauthenticated `GET` requests while hiding sensitive internal fields.

### 2. Patient Registration
**Title:**
_As a patient, I want to sign up using my email and password, so that I can create an account and book appointments._

**Acceptance Criteria:**
1. The registration form collects required patient details including name, email address, and password, and validates input formats on submit.
2. Submitting valid registration details hashes the password, stores the new patient record in MySQL with the `PATIENT` role, and confirms account creation.
3. Attempting to register with an already-registered email address or an invalid email/weak password displays a descriptive validation error.

**Priority:** High
**Story Points:** 3
**Notes:**
- Enforce `@NotBlank`, `@Email`, and `@Size(min = 8)` Bean Validation rules on the registration DTO/entity.

### 3. Patient Portal Login
**Title:**
_As a patient, I want to log into the portal, so that I can manage my bookings._

**Acceptance Criteria:**
1. The login screen allows patients to enter their registered email/username and password.
2. Valid credentials authenticate the patient, issue a valid session or JWT token, and redirect to the Patient Dashboard.
3. Invalid credentials return an authentication error message without exposing whether the email or password was incorrect.

**Priority:** High
**Story Points:** 3
**Notes:**
- Restrict patient-specific endpoints to users authenticated with the `PATIENT` role.

### 4. Patient Portal Logout
**Title:**
_As a patient, I want to log out of the portal, so that I can secure my account._

**Acceptance Criteria:**
1. A "Logout" option is clearly visible in the navigation bar across all authenticated patient views.
2. Clicking "Logout" terminates the active session or invalidates/removes the client JWT token and redirects to the login or role-selection page.
3. Subsequent attempts to access protected patient pages or endpoints require logging in again.

**Priority:** High
**Story Points:** 2
**Notes:**
- Clear any client-side stored tokens (such as `localStorage` or cookies) upon logout.

### 5. Book an Hour-Long Appointment
**Title:**
_As a patient, I want to log in and book an hour-long appointment, so that I can consult with a doctor._

**Acceptance Criteria:**
1. Authenticated patients can select a doctor, choose an available date, and pick an open one-hour time slot (e.g., `09:00-10:00`).
2. Submitting the booking saves the appointment in MySQL linked to both the patient and doctor IDs and displays a confirmation message.
3. Double-booking an already reserved time slot or selecting a past date is prevented with a clear error message.

**Priority:** High
**Story Points:** 5
**Notes:**
- Automatically mark the booked one-hour slot as unavailable for other patients once confirmed.

### 6. View Upcoming Appointments
**Title:**
_As a patient, I want to view my upcoming appointments, so that I can prepare accordingly._

**Acceptance Criteria:**
1. The Patient Dashboard displays a chronological list of the logged-in patient's scheduled appointments, showing the doctor's name, specialty, appointment date, and time slot.
2. Patients can view only their own appointments and cannot access bookings belonging to other patients.
3. If the patient has no scheduled appointments, an informative empty-state message with a link to browse doctors is shown.

**Priority:** Medium
**Story Points:** 3
**Notes:**
- Include actions to update or cancel upcoming appointments alongside a link to view associated prescriptions once completed.

---

## Doctor User Stories

### 1. Doctor Portal Login
**Title:**
_As a doctor, I want to log into the portal, so that I can manage my appointments._

**Acceptance Criteria:**
1. The login page accepts the doctor's registered email/username and password.
2. Submitting valid doctor credentials authenticates the user, issues a valid session or JWT token with the `DOCTOR` role, and redirects to the Doctor Dashboard.
3. Invalid credentials display an authentication error message without granting access to protected doctor views or endpoints.

**Priority:** High
**Story Points:** 3
**Notes:**
- Restrict doctor-specific views and REST endpoints to authenticated users holding the `DOCTOR` role.

### 2. Doctor Portal Logout
**Title:**
_As a doctor, I want to log out of the portal, so that I can protect my data._

**Acceptance Criteria:**
1. A visible "Logout" button is present in the navigation bar on all authenticated doctor pages.
2. Clicking "Logout" terminates the active session or clears the client authentication token and redirects to the login or role-selection page.
3. Navigating back or requesting protected doctor routes after logging out requires re-authentication.

**Priority:** High
**Story Points:** 2
**Notes:**
- Ensure stored JWT tokens are removed from browser storage upon logout to prevent unauthorized access on shared clinic terminals.

### 3. View Appointment Calendar
**Title:**
_As a doctor, I want to view my appointment calendar, so that I can stay organized._

**Acceptance Criteria:**
1. The Doctor Dashboard displays a scheduled list or calendar view of the logged-in doctor's appointments sorted by date and time slot.
2. Each entry clearly shows the appointment date, one-hour time slot, patient name, and booking status.
3. Doctors can filter appointments by date (such as today or upcoming dates) and see only appointments assigned to their own profile.

**Priority:** High
**Story Points:** 5
**Notes:**
- Display an empty-state message when no appointments are scheduled for the selected date.

### 4. Mark Unavailability
**Title:**
_As a doctor, I want to mark my unavailability, so that patients see only my available slots._

**Acceptance Criteria:**
1. The doctor portal provides an interface to select specific dates or one-hour time slots and mark them as unavailable.
2. Saving unavailability updates the doctor's availability schedule in MySQL so blocked slots no longer appear as bookable on the patient portal.
3. Existing confirmed appointments cannot be silently overwritten without prompting or warning the doctor.

**Priority:** High
**Story Points:** 5
**Notes:**
- Re-opening a previously blocked slot should immediately restore it as selectable for patient bookings.

### 5. Update Profile Specialization and Contact Information
**Title:**
_As a doctor, I want to update my profile with my specialization and contact information, so that patients have up-to-date information._

**Acceptance Criteria:**
1. The doctor profile page pre-populates current profile fields and allows editing specialization, phone number, and contact email.
2. Submitting valid updates persists the changes to MySQL and immediately reflects the updated details in the public doctor directory.
3. Invalid email formats, empty required fields, or duplicate emails trigger validation errors without saving partial updates.

**Priority:** Medium
**Story Points:** 3
**Notes:**
- Apply Bean Validation annotations (`@NotBlank`, `@Email`) on the doctor update DTO/entity.

### 6. View Patient Details for Upcoming Appointments
**Title:**
_As a doctor, I want to view the patient details for upcoming appointments, so that I can be prepared._

**Acceptance Criteria:**
1. Clicking on an upcoming appointment in the doctor's schedule opens the associated patient's record and appointment details.
2. The view displays relevant patient information (such as full name, contact details, appointment history, and prior prescriptions from MongoDB).
3. Doctors can access records only for patients who have scheduled appointments with them.

**Priority:** Medium
**Story Points:** 3
**Notes:**
- Integrate relational patient/appointment data from MySQL with prescription history stored in MongoDB on the Patient Record view.
