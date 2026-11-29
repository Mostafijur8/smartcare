# Feature Requirements

# 3. Full Feature Requirements

## 3.1 Public Website

### Pages

-   Home
-   About Hospital
-   Doctors
-   Doctor Details
-   Departments
-   Department Details
-   Services
-   Service Details (প্রয়োজন হলে)
-   Appointment Booking
-   Contact
-   FAQ
-   Privacy Policy
-   Terms & Conditions
-   404 / Not Found

### Home Page Sections

-   Header/Navbar
-   Hero section এবং appointment CTA
-   Hospital introduction
-   Key statistics (verified data only)
-   Featured departments
-   Featured doctors
-   Services
-   Appointment steps
-   Testimonials/reviews (moderated)
-   Contact/location information
-   Footer

### Public Website Behaviour

-   Responsive mobile/tablet/desktop layout।
-   Doctor search: name, specialization, department।
-   Doctor details: qualification, experience, department, consultation
    fee, available schedule।
-   Appointment CTA থেকে login/booking flow-এ যাওয়া।
-   Contact form-এ validation, spam protection এবং success/error
    feedback।
-   SEO metadata, page title, description, Open Graph image।
-   Public pages-এ কোনো private patient information দেখানো যাবে না।

## 3.2 Authentication & Account

### Features

-   Register (প্রাথমিকভাবে Patient registration)
-   Login
-   Logout
-   Forgot password
-   Reset password
-   Email verification
-   Optional Google login
-   Refresh/session strategy
-   Role-based redirect
-   Change password
-   Profile update
-   Account status: active / inactive / suspended

### Rules

-   Password কখনো plain text-এ save করা যাবে না।
-   Password hash করতে bcrypt ব্যবহার করতে হবে।
-   JWT secret ও অন্যান্য secret `.env`-এ থাকবে।
-   Access token-এর মেয়াদ সীমিত হবে; refresh token ব্যবহার করলে secure
    storage, rotation ও revocation strategy নির্ধারণ করতে হবে।
-   Patient registration থেকে কেউ নিজে Admin/Doctor role নিতে পারবে না।
-   Doctor/Staff account authorized Admin তৈরি বা approve করবে।
-   Login, reset password ও verification endpoint-এ rate limiting থাকবে।

## 3.3 Patient Dashboard

-   Overview: upcoming appointment, recent prescription, pending bill,
    recent lab result।
-   My Profile: name, contact, address, date of birth, emergency
    contact।
-   Book Appointment: department → doctor → date → available slot →
    confirmation।
-   My Appointments: upcoming, completed, cancelled।
-   Appointment History।
-   Doctor Search।
-   Prescription List এবং prescription details।
-   Medical History: diagnosis, allergy, treatment notes
    (permission-based)।
-   Lab Test Results: status, report download।
-   Billing History: invoice, paid/due status, payment receipt।
-   Notifications।
-   Profile image upload।

Patient শুধু নিজের তথ্য দেখতে পারবে। অন্য patient-এর ID পরিবর্তন করে data
access করা যাবে না (IDOR protection)।

## 3.4 Doctor Dashboard

-   Overview: today's appointments, upcoming patients, pending lab
    requests।
-   My Profile: qualification, specialization, experience, fee।
-   My Schedule: weekly availability, break time, leave।
-   Appointment List: date/status অনুযায়ী filter।
-   Patient List: assigned/authorized patients only।
-   Patient Details: প্রয়োজনীয় medical history, allergy ও prior records।
-   Diagnosis এবং treatment notes।
-   Create/Update Prescription।
-   Lab Test Request।
-   Appointment status: confirmed, checked-in, in-progress, completed,
    cancelled।
-   Notifications।

Clinical records-এ কে কখন create/update করেছে তা log করতে হবে। Completed
prescription-এর পরিবর্তন version/history সহ রাখতে হবে।

## 3.5 Admin Dashboard

### Overview

-   Total patients/doctors/staff
-   Today's appointments
-   Pending appointments
-   Monthly/daily revenue
-   Occupied/available beds
-   Pending lab requests
-   Low-stock/expiring medicine alerts

### Management Modules

-   Users & Roles
-   Doctors
-   Patients
-   Staff
-   Departments
-   Services
-   Appointments
-   Medicines & Categories
-   Pharmacy / Purchases / Sales
-   Laboratory / Test Catalog
-   Payments / Invoices
-   Rooms / Beds
-   Admissions / Discharges
-   Notices
-   Reviews
-   Reports & Analytics
-   Website Settings
-   Audit Logs

### Admin Rules

-   Delete-এর বদলে গুরুত্বপূর্ণ record-এ archive/soft delete বিবেচনা করতে
    হবে।
-   Admin action-এ confirmation dialog থাকবে।
-   Destructive/financial action audit log-এ রাখতে হবে।
-   Role ও permission পরিবর্তন restricted থাকবে।

## 3.6 Receptionist Dashboard

-   New patient registration
-   Existing patient search (Patient ID, phone, name)
-   Appointment booking
-   Appointment confirmation/rescheduling/cancellation
-   Patient check-in
-   Queue/token management
-   Invoice তৈরি ও payment entry
-   Admission request/record
-   Discharge workflow (authorized approval সহ)
-   Daily appointment list

Receptionist clinical diagnosis বা doctor-এর signed prescription পরিবর্তন
করতে পারবে না।

## 3.7 Pharmacist Dashboard

-   Medicine CRUD
-   Medicine category
-   Batch number
-   Supplier
-   Purchase records
-   Stock in / stock out
-   Stock adjustment
-   Low-stock alert
-   Expiry alert
-   Prescription view (authorized prescription only)
-   Dispensing / medicine sales
-   Sales history
-   Return/refund workflow (approval policy সহ)

**Inventory rule:** medicine stock শুধু quantity field দিয়ে নয়; batch-wise
stock movement record রাখতে হবে। Sale/dispense হলে stock movement তৈরি
হবে।

## 3.8 Laboratory Dashboard

-   Test categories
-   Test catalog এবং price
-   Test requests
-   Request priority
-   Sample collection status
-   Test processing status
-   Result entry
-   Report upload
-   Report verification/approval
-   Report download
-   Test billing status

Possible statuses: requested → scheduled → sample-collected → processing
→ completed → verified → delivered / cancelled।

Result কে enter করেছে এবং কে verify করেছে তা সংরক্ষণ করতে হবে।

------------------------------------------------------------------------
