# SmartCare --- Hospital Management System

## Detailed Project Requirements & Development Roadmap

**Project type:** Hospital Website + Hospital Management System (HMS)\
**Frontend:** Next.js 16 (App Router), TypeScript, Tailwind CSS,
shadcn/ui\
**Backend:** Node.js, Express.js, TypeScript\
**Database:** MongoDB + Mongoose\
**Project name:** SmartCare

------------------------------------------------------------------------

# 1. Project Goal

SmartCare হবে একটি responsive Hospital Management System যেখানে public
website, patient portal, doctor portal, receptionist portal, pharmacist
portal, laboratory portal এবং admin dashboard থাকবে।

সিস্টেমের মূল লক্ষ্য:

-   হাসপাতালের public information অনলাইনে দেখানো।
-   Patient account তৈরি, appointment booking এবং medical information
    দেখা।
-   Doctor-এর schedule, appointment, prescription ও patient records
    পরিচালনা।
-   Receptionist-এর মাধ্যমে patient registration, check-in, admission ও
    billing করা।
-   Pharmacist-এর মাধ্যমে medicine stock, expiry, purchase ও sales
    পরিচালনা।
-   Laboratory staff-এর মাধ্যমে test request, test processing ও report
    পরিচালনা।
-   Admin-এর মাধ্যমে পুরো hospital operation, user, finance ও report
    নিয়ন্ত্রণ।
-   Role-based access control (RBAC), secure authentication এবং audit
    trail নিশ্চিত করা।

> **Important:** এটি একটি শিক্ষামূলক/প্রজেক্ট-ভিত্তিক HMS specification।
> বাস্তব রোগীর তথ্য ব্যবহারের আগে স্থানীয় আইন, privacy policy, security
> review এবং clinical workflow validation প্রয়োজন।

------------------------------------------------------------------------

# 2. User Roles & Permissions

প্রতিটি user-এর একটি নির্দিষ্ট role থাকবে। Backend-এ permission যাচাই হবে;
শুধু frontend থেকে menu লুকিয়ে security নিশ্চিত হবে না।

  -----------------------------------------------------------------------
  Role                                প্রধান দায়িত্ব
  ----------------------------------- -----------------------------------
  Admin                               সব module পরিচালনা, user/role,
                                      settings, reports

  Doctor                              নিজের schedule, appointments,
                                      assigned patients, diagnosis,
                                      prescription, lab request

  Patient                             নিজের profile, appointments,
                                      prescriptions, reports, bills

  Receptionist                        patient registration, appointment,
                                      check-in, admission/discharge,
                                      billing entry

  Pharmacist                          medicine, stock, purchase,
                                      prescription-based dispensing,
                                      sales

  Laboratory Staff                    test catalog, test request,
                                      sample/status, result/report
  -----------------------------------------------------------------------

## 2.1 Permission Rules

-   Admin: system policy অনুযায়ী সব module-এ access।
-   Doctor: শুধু নিজের appointments এবং অনুমোদিত/assigned patient records।
-   Patient: শুধু নিজের personal, appointment, prescription, test report ও
    billing data।
-   Receptionist: registration ও front-desk workflow; clinical
    diagnosis/prescription edit নয়।
-   Pharmacist: medicine ও dispensing data; অপ্রয়োজনীয় medical record
    access নয়।
-   Laboratory Staff: lab request ও result data; pharmacy/finance
    administration নয়।
-   Sensitive action (যেমন prescription edit, payment refund, discharge)
    audit log-এ রাখতে হবে।
-   Role change শুধু authorized admin করতে পারবে।

------------------------------------------------------------------------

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

# 4. Backend Functional Requirements

## 4.1 API Foundation

-   Express app setup
-   `/api/v1` API prefix
-   Modular routes/controllers/services/models
-   Central error handler
-   404 handler
-   Request validation
-   CORS allowlist
-   JSON/body size limit
-   Helmet security headers
-   Rate limiting
-   Request logging
-   Health-check endpoint

## 4.2 Authentication & Authorization

-   Register/login/logout
-   Password hashing
-   JWT verification middleware
-   Role/permission middleware
-   Email verification
-   Forgot/reset password
-   Account status check
-   Token/session revocation strategy

## 4.3 CRUD & Data Query

-   Create/read/update/archive
-   Pagination
-   Search
-   Filtering
-   Sorting
-   Date range filters
-   Consistent API response format
-   Duplicate data checks
-   Database indexes

## 4.4 File Upload

-   Profile image
-   Lab report
-   Prescription attachment (if required)
-   Allowed file type and size validation
-   Secure file storage (Cloudinary or private object storage)
-   Never trust the uploaded filename or MIME type alone
-   Private medical files must not be exposed through public URLs

## 4.5 Email & Notification

-   Email verification
-   Password reset
-   Appointment confirmation/reminder
-   Payment receipt
-   Lab report ready notification
-   In-app notification
-   Read/unread state

## 4.6 API Response Convention

Success response-এ consistent structure রাখতে হবে। উদাহরণ:

``` json
{
  "success": true,
  "message": "Doctors fetched successfully",
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
```

Error response-এ safe message ও appropriate HTTP status দিতে হবে।
Production response-এ stack trace বা secret প্রকাশ করা যাবে না।

------------------------------------------------------------------------

# 5. Database Design Requirements

MongoDB collections এবং তাদের সম্পর্ক আগে design করতে হবে। প্রয়োজন অনুযায়ী
collection-এ অতিরিক্ত metadata রাখা যাবে।

## 5.1 Core Collections

### users

-   `_id`
-   name
-   email (unique, normalized)
-   passwordHash
-   role
-   phone
-   address
-   profileImage
-   status
-   emailVerifiedAt
-   createdAt / updatedAt

### doctors

-   `_id`
-   userId (users reference)
-   departmentId
-   specialization
-   qualifications\[\]
-   experienceYears
-   consultationFee
-   biography
-   availability
-   status

### patients

-   `_id`
-   userId (users reference)
-   patientNumber (unique)
-   dateOfBirth
-   gender
-   bloodGroup
-   emergencyContact
-   allergies\[\]
-   relevant medical profile fields

### departments

-   name
-   slug (unique)
-   description
-   headDoctorId (optional)
-   image
-   status

### appointments

-   appointmentNumber (unique)
-   patientId
-   doctorId
-   departmentId
-   appointmentDate
-   startTime / endTime
-   status
-   reason (minimum necessary information)
-   paymentStatus
-   createdBy
-   timestamps

### doctorSchedules

-   doctorId
-   weekday
-   startTime
-   endTime
-   slotDuration
-   breakIntervals\[\]
-   effectiveFrom / effectiveTo
-   exceptions / leave dates

### prescriptions

-   patientId
-   doctorId
-   appointmentId
-   diagnosis
-   medicines\[\]
-   dosage instructions
-   notes
-   status / version
-   createdAt / updatedAt

### medicalRecords

-   patientId
-   doctorId
-   appointmentId
-   recordType
-   diagnosis
-   notes
-   allergies / relevant observations
-   createdBy
-   timestamps

### labTests

-   name
-   categoryId
-   description
-   price
-   preparationInstructions
-   status

### labRequests

-   patientId
-   doctorId
-   appointmentId
-   tests\[\]
-   requestStatus
-   sampleStatus
-   resultFiles\[\]
-   enteredBy
-   verifiedBy
-   timestamps

### medicines

-   name
-   genericName
-   categoryId
-   unit
-   reorderLevel
-   status

### medicineBatches

-   medicineId
-   batchNumber
-   expiryDate
-   purchasePrice
-   sellingPrice
-   availableQuantity
-   supplierId

### stockMovements

-   medicineId
-   batchId
-   movementType (purchase/sale/adjustment/return)
-   quantity
-   referenceId
-   performedBy
-   createdAt

### invoices

-   invoiceNumber
-   patientId
-   items\[\]
-   subtotal
-   discount
-   tax (if applicable)
-   total
-   paidAmount
-   dueAmount
-   status
-   createdBy

### payments

-   invoiceId
-   patientId
-   amount
-   method
-   transactionReference
-   status
-   paidAt
-   receivedBy

### rooms

-   roomNumber
-   roomType
-   floor
-   dailyCharge
-   status

### beds

-   roomId
-   bedNumber
-   status

### admissions

-   patientId
-   bedId
-   admittedAt
-   expectedDischargeAt
-   dischargedAt
-   admissionStatus
-   admittedBy
-   dischargedBy

### notifications

-   recipientUserId
-   type
-   title
-   message
-   link
-   readAt
-   createdAt

### reviews

-   patientId (optional, policy-based)
-   rating
-   comment
-   moderationStatus
-   createdAt

### contactMessages

-   name
-   email
-   subject
-   message
-   status
-   createdAt

### auditLogs

-   actorUserId
-   action
-   resourceType
-   resourceId
-   safe metadata
-   timestamp

## 5.2 Database Rules

-   Mongoose schema validation ব্যবহার করতে হবে।
-   Email, patient number, appointment number-এর unique index।
-   Frequently queried fields-এ প্রয়োজন অনুযায়ী index।
-   Reference consistency এবং delete/archive policy নির্ধারণ।
-   Sensitive fields API response-এ বাদ দিতে হবে।
-   Date/time timezone policy নির্ধারণ করতে হবে (database-এ UTC রাখা এবং
    UI-তে local time দেখানো recommended)।
-   Appointment slot conflict database-level safe strategy দিয়ে আটকাতে
    হবে।
-   Payment ও stock operation-এর জন্য transaction/atomic update প্রয়োজন
    হতে পারে।
-   Medical record ও audit log-এর retention policy নির্ধারণ করতে হবে।

------------------------------------------------------------------------

# 6. Appointment Workflow --- Step by Step

1.  Patient login/register করবে।
2.  Department নির্বাচন করবে।
3.  Doctor নির্বাচন করবে।
4.  System doctor-এর schedule ও exceptions দেখবে।
5.  Patient date নির্বাচন করবে।
6.  Backend available time slots তৈরি/যাচাই করবে।
7.  Patient slot নির্বাচন করে booking submit করবে।
8.  Backend একই slot-এ অন্য active booking আছে কি না atomically যাচাই
    করবে।
9.  Appointment `pending` বা policy অনুযায়ী `confirmed` হবে।
10. Patient ও relevant staff notification পাবে।
11. Patient hospital-এ এলে receptionist check-in করবে।
12. Doctor consultation শুরু ও complete করবে।
13. Doctor prescription/lab request তৈরি করতে পারবে।
14. Appointment history-তে final status থাকবে।

### Appointment Status

-   pending
-   confirmed
-   checked-in
-   in-progress
-   completed
-   cancelled
-   no-show
-   rescheduled

### Important Rules

-   একই doctor-এর একই slot-এ overlapping active appointment হবে না।
-   Cancellation/reschedule policy থাকবে।
-   Past date বা unavailable slot বুক করা যাবে না।
-   Patient অন্য patient-এর appointment পরিবর্তন করতে পারবে না।
-   Status transition backend-এ validate করতে হবে।

------------------------------------------------------------------------

# 7. Medical Workflow

1.  Doctor authorized patient record খুলবে।
2.  প্রয়োজনীয় medical history ও allergy দেখবে।
3.  Consultation note/diagnosis লিখবে।
4.  Prescription তৈরি করবে।
5.  প্রয়োজন হলে lab test request করবে।
6.  Lab staff sample ও test status update করবে।
7.  Authorized staff result enter করবে।
8.  Authorized verifier result approve করবে।
9.  Patient অনুমোদিত report দেখতে/download করতে পারবে।
10. সংশ্লিষ্ট action audit log-এ সংরক্ষিত হবে।

**Clinical safety:** Prescription বা lab result-এর জন্য কে
তৈরি/পরিবর্তন/verify করেছে এবং কখন করেছে তা সংরক্ষণ করতে হবে।

------------------------------------------------------------------------

# 8. Admission & Discharge Workflow

1.  Authorized staff admission তৈরি করবে।
2.  Available room/bed যাচাই হবে।
3.  Bed assign হলে bed status occupied হবে।
4.  Admission history তৈরি হবে।
5.  Room charge admission period অনুযায়ী হিসাব হবে।
6.  Discharge request তৈরি হবে।
7.  Required clearance/approval সম্পন্ন হবে।
8.  Final invoice update হবে।
9.  Discharge time save হবে।
10. Bed status available হবে।

একটি bed একই সময়ে একাধিক active admission-এ assign করা যাবে না।

------------------------------------------------------------------------

# 9. Billing & Payment Workflow

## Billing Items

-   Consultation fee
-   Medicine
-   Laboratory test
-   Room/bed charge
-   Other hospital service

## Invoice

-   Unique invoice number
-   Patient details
-   Itemized charges
-   Discount/adjustment
-   Total
-   Paid amount
-   Due amount
-   Payment status

## Payment Status

-   unpaid
-   partially-paid
-   paid
-   failed
-   refunded (যদি refund feature থাকে)

## Payment Rules

-   Payment confirmation শুধু trusted backend/webhook থেকে হবে।
-   Frontend success page দেখে payment paid mark করা যাবে না।
-   Provider transaction ID ও payment status verify করতে হবে।
-   Duplicate webhook/payment processing আটকাতে হবে।
-   Test mode দিয়ে শুরু করতে হবে।
-   Refund হলে authorization ও audit log লাগবে।

------------------------------------------------------------------------

# 10. Pharmacy Workflow

1.  Admin/pharmacist medicine catalog তৈরি করবে।
2.  Purchase entry-তে supplier, batch, expiry, quantity save হবে।
3.  Stock movement record তৈরি হবে।
4.  Prescription অনুযায়ী pharmacist medicine dispense করবে।
5.  Batch expiry ও available quantity যাচাই হবে।
6.  Sale record ও invoice update হবে।
7.  Stock কমে গেলে low-stock alert হবে।
8.  Expiry-এর আগে alert দেখাবে।
9.  Return/adjustment হলে আলাদা stock movement হবে।

------------------------------------------------------------------------

# 11. Laboratory Workflow

1.  Doctor lab request তৈরি করবে।
2.  Patient/staff test schedule করবে।
3.  Sample collection status update হবে।
4.  Lab staff processing status update করবে।
5.  Result enter হবে।
6.  Authorized person result verify করবে।
7.  Report secure storage-এ থাকবে।
8.  Patient ও doctor notification পাবে।
9.  Billing status update হবে।

------------------------------------------------------------------------

# 12. Reports & Analytics

## Dashboard Metrics

-   Total active patients
-   Total active doctors
-   Today's appointments
-   Appointment status breakdown
-   Daily/monthly revenue
-   Pending invoices
-   Occupied/available beds
-   Pharmacy low-stock items
-   Expiring medicine batches
-   Pending/completed lab tests

## Reports

-   Appointment report
-   Patient registration report
-   Doctor activity report
-   Revenue/payment report
-   Pharmacy purchase/sales/stock report
-   Laboratory report
-   Admission/discharge report

Report-এ date range, filter, pagination এবং authorized export option
থাকবে। Role অনুযায়ী data সীমাবদ্ধ করতে হবে।

------------------------------------------------------------------------

# 13. UI/UX Requirements

## Common Layout

-   Responsive navbar
-   Role-based sidebar
-   Breadcrumb
-   Page title and actions
-   Main content area
-   Footer (public website)
-   Profile menu
-   Notification menu

## Dashboard UI

-   Statistic cards
-   Charts
-   Recent activity
-   Data tables
-   Filters
-   Search
-   Pagination

## Reusable Components

-   Button
-   Input
-   Select
-   Textarea
-   Date picker
-   Dialog / confirmation modal
-   Dropdown menu
-   Tabs
-   Badge/status label
-   Data table
-   Pagination
-   Skeleton
-   Empty state
-   Error state
-   Toast
-   File uploader

## States for Every Data Page

-   Initial loading
-   Skeleton loading
-   Empty data
-   Error
-   Success
-   Permission denied
-   Not found

## Accessibility & Responsive

-   Keyboard navigation
-   Visible focus state
-   Form label and error message
-   Adequate color contrast
-   Mobile-friendly tables (card view or horizontal scroll)
-   Touch-friendly controls

------------------------------------------------------------------------

# 14. Recommended Technology & Libraries

## Frontend --- Install as Needed

  --------------------------------------------------------------------------
  Tool                    Purpose                    Priority
  ----------------------- -------------------------- -----------------------
  Next.js 16              App framework, routing,    Required
                          Server Components          

  TypeScript              Type safety                Required

  Tailwind CSS            Styling                    Required

  shadcn/ui               UI components              Required

  lucide-react            Icons                      Required

  React Hook Form         Form state                 Recommended

  Zod                     Validation                 Recommended

  @hookform/resolvers     Connect Zod to React Hook  Recommended
                          Form                       

  TanStack Query          API                        Recommended
                          fetching/cache/mutations   

  TanStack Table          Advanced data tables       When needed

  Recharts                Dashboard charts           When needed

  Sonner                  Toast notifications        Recommended

  date-fns                Date formatting            When needed

  Motion                  Animation                  Optional

  next-themes             Dark mode                  Optional

  Axios                   HTTP client                Optional; native fetch
                                                     is enough for many
                                                     projects
  --------------------------------------------------------------------------

## Backend

  Tool                 Purpose                     Priority
  -------------------- --------------------------- --------------------------------
  Node.js              Runtime                     Required
  Express.js           REST API                    Required
  TypeScript           Type safety                 Required
  MongoDB              Database                    Required
  Mongoose             ODM                         Required
  Zod                  Request validation          Recommended
  bcrypt               Password hashing            Required
  jsonwebtoken         JWT                         If JWT auth selected
  dotenv               Environment variables       Required
  cors                 CORS                        Required
  helmet               Security headers            Recommended
  express-rate-limit   Rate limiting               Recommended
  cookie-parser        Cookie parsing              If cookie auth used
  multer               Multipart upload handling   If local/multipart upload used
  Cloudinary SDK       Media storage               If Cloudinary selected
  Nodemailer           Email                       When email features begin
  pino-http / morgan   HTTP logging                Recommended

## Development & Deployment

-   Git + GitHub
-   Postman or Bruno
-   MongoDB Atlas
-   Vercel (frontend)
-   Render or another Node-compatible host (backend)
-   Cloudinary (media)
-   Stripe or local payment gateway (choose based on project
    requirement)

> Avoid installing every library at the beginning. Add a dependency only
> when the corresponding feature is being implemented. Use either native
> `fetch` or Axios; use one, not both without a clear reason. Use
> shadcn/ui as the component source rather than adding several competing
> UI libraries.

------------------------------------------------------------------------

# 15. Suggested Project Structure

## Frontend (Next.js App Router)

``` text
smartcare-client/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── doctors/
│   │   │   ├── departments/
│   │   │   ├── services/
│   │   │   ├── appointment/
│   │   │   └── contact/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   ├── doctor/
│   │   │   ├── patient/
│   │   │   ├── receptionist/
│   │   │   ├── pharmacist/
│   │   │   └── laboratory/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── shared/
│   │   ├── layout/
│   │   └── forms/
│   ├── features/
│   │   ├── auth/
│   │   ├── doctors/
│   │   ├── patients/
│   │   ├── appointments/
│   │   ├── prescriptions/
│   │   ├── pharmacy/
│   │   ├── laboratory/
│   │   └── billing/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── config/
├── .env.local
└── package.json
```

## Backend (Express + TypeScript)

``` text
smartcare-server/
├── src/
│   ├── config/
│   ├── middlewares/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── doctors/
│   │   ├── patients/
│   │   ├── departments/
│   │   ├── appointments/
│   │   ├── prescriptions/
│   │   ├── medical-records/
│   │   ├── pharmacy/
│   │   ├── laboratory/
│   │   ├── billing/
│   │   ├── admissions/
│   │   └── notifications/
│   ├── utils/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
└── package.json
```

প্রতিটি backend module-এ প্রয়োজন অনুযায়ী: - `model.ts` - `validation.ts` -
`service.ts` - `controller.ts` - `route.ts`

------------------------------------------------------------------------

# 16. Development Phases --- Exact Work Order

প্রতিটি phase শেষ করার আগে নিচের acceptance criteria পূরণ করবে। Phase-এর
কাজ Git branch/commit দিয়ে সংরক্ষণ করবে।

## Phase 0 --- Planning & Setup

**কাজের ক্রম** 1. Requirements freeze এবং MVP scope নির্ধারণ। 2.
Frontend/backend আলাদা repository বা folder তৈরি। 3. Git repository ও
`.gitignore` setup। 4. Next.js TypeScript project তৈরি। 5. Express
TypeScript server তৈরি। 6. Environment variable structure তৈরি। 7.
MongoDB Atlas project/database setup। 8. API base URL ও CORS policy
নির্ধারণ। 9. Folder architecture তৈরি। 10. README ও setup instructions
লেখা।

**Complete যখন** - Frontend ও backend আলাদাভাবে run হয়। - Backend health
endpoint response দেয়। - MongoDB connection সফল। - Secret GitHub-এ
commit হয় না।

## Phase 1 --- Frontend Foundation

**কাজের ক্রম** 1. Design reference, color palette, typography এবং spacing
ঠিক করা। 2. Tailwind CSS ও shadcn/ui setup। 3. Global font, color token,
theme ও global CSS। 4. Reusable Button, Input, Badge, Card, Dialog
তৈরি/নির্বাচন। 5. Public Navbar তৈরি। 6. Public Footer তৈরি। 7. Public
layout তৈরি। 8. Home page section তৈরি। 9. About page তৈরি। 10. Doctors
list ও doctor details-এর static UI তৈরি। 11. Departments ও services page
UI তৈরি। 12. Appointment booking UI তৈরি (এখন mock/static data)। 13.
Contact, FAQ, Privacy Policy page তৈরি। 14. Auth page-এর UI তৈরি (এখনো
real authentication নয়)। 15. Dashboard shared layout: sidebar, topbar,
breadcrumb। 16. Admin dashboard overview UI। 17. Doctor, Patient,
Receptionist, Pharmacist ও Laboratory dashboard-এর basic layout। 18.
Responsive mobile/tablet/desktop test। 19. Loading, empty, error এবং
not-found UI। 20. Accessibility ও visual consistency check।

**Complete যখন** - সব public page navigation কাজ করে। - Dashboard layout
responsive। - Role অনুযায়ী sample menu দেখানো যায় (এটি security নয়, শুধু
UI)। - Forms-এ client-side validation ও feedback আছে। - কোনো page ভাঙা
বা dead link নেই।

## Phase 2 --- Authentication & Authorization

**কাজের ক্রম** 1. User model ও role enum তৈরি। 2. Register/login
validation। 3. Password hashing। 4. Login/register API। 5. JWT/session
strategy implement। 6. Authentication middleware। 7. Role/permission
middleware। 8. Frontend auth state/session handling। 9. Protected
dashboard routes। 10. Role-based redirect। 11. Logout। 12. Forgot/reset
password। 13. Email verification। 14. Login rate limiting ও security
tests।

**Complete যখন** - Unauthorized user protected API access করতে পারে
না। - Patient নিজে Admin role নিতে পারে না। - Backend প্রতিটি protected
request-এ permission যাচাই করে। - Logout/session revocation policy
কার্যকর।

## Phase 3 --- User & Hospital Directory Management

**কাজের ক্রম** 1. User management API। 2. Admin create/approve staff
flow। 3. Doctor model ও CRUD। 4. Patient model ও registration। 5. Staff
management। 6. Department CRUD। 7. Public doctor/department API। 8.
Frontend list, details, create/edit forms। 9.
Search/filter/sort/pagination। 10. Role-based data access tests।

**Complete যখন** - Admin doctor/staff manage করতে পারে। - Patient
registration ও profile কাজ করে। - Public visitor approved doctor ও
department দেখতে পারে। - User নিজের অনুমোদিত data-ই দেখতে পারে।

## Phase 4 --- Appointment & Scheduling

**কাজের ক্রম** 1. Doctor weekly schedule model। 2. Break, leave ও
schedule exception। 3. Available slot calculation। 4. Appointment create
API। 5. Double-booking prevention। 6. Appointment list/detail API। 7.
Confirm/cancel/reschedule। 8. Receptionist booking ও check-in। 9. Doctor
appointment workflow। 10. Patient appointment history। 11. Appointment
notifications। 12. Date/time edge-case tests।

**Complete যখন** - Unavailable/past slot booking হয় না। - একই doctor-এর
একই সময় duplicate active booking হয় না। - Patient, doctor ও receptionist
নিজ নিজ permission অনুযায়ী কাজ করতে পারে।

## Phase 5 --- Medical Records & Prescription

**কাজের ক্রম** 1. Medical record model/API। 2. Allergy ও medical history।
3. Consultation notes। 4. Diagnosis। 5. Prescription model/API। 6.
Prescription medicine/dosage form। 7. Prescription view/print। 8.
Doctor-only create/update permission। 9. Patient read-only access। 10.
Audit trail ও record history।

**Complete যখন** - Doctor authorized patient-এর record তৈরি করতে পারে। -
Patient শুধু নিজের approved record দেখতে পারে। - Prescription-এর author ও
timestamp সংরক্ষিত হয়।

## Phase 6 --- Billing & Payment

**কাজের ক্রম** 1. Service/fee catalog। 2. Invoice model ও invoice number।
3. Invoice item calculation। 4. Payment record। 5. Partial/due payment।
6. Payment gateway test integration (প্রয়োজন হলে)। 7. Backend payment
verification/webhook। 8. Receipt UI/PDF। 9. Refund policy (optional)।
10. Financial audit log।

**Complete যখন** - Invoice total backend-এ calculate হয়। - Frontend নিজে
payment paid mark করতে পারে না। - Duplicate payment/webhook safely
handle হয়।

## Phase 7 --- Pharmacy & Inventory

**কাজের ক্রম** 1. Medicine category। 2. Medicine catalog। 3. Supplier। 4.
Batch ও expiry model। 5. Purchase entry। 6. Stock movement। 7.
Prescription dispensing। 8. Sales invoice integration। 9.
Low-stock/expiry alerts। 10. Stock reconciliation tests।

**Complete যখন** - Batch-wise stock সঠিক থাকে। - Expired/insufficient
stock dispense হয় না। - Purchase/sale/adjustment-এর history থাকে।

## Phase 8 --- Laboratory, Admission & Bed Management

**কাজের ক্রম** 1. Lab test catalog/category। 2. Doctor lab request। 3.
Test scheduling ও sample status। 4. Result entry ও verification। 5.
Secure report upload/download। 6. Room CRUD। 7. Bed CRUD ও availability।
8. Admission workflow। 9. Discharge workflow। 10. Room charge ও invoice
integration। 11. Status/permission tests।

**Complete যখন** - Lab report authorized user-ই upload/verify করতে
পারে। - একই bed-এ overlapping active admission হয় না। - Discharge-এর পর
bed availability update হয়।

## Phase 9 --- Notifications, Reports & Settings

**কাজের ক্রম** 1. In-app notification model/API। 2. Read/unread
notification। 3. Email templates ও email service। 4. Appointment
reminder। 5. Payment/lab/prescription notification। 6. Admin notice। 7.
Dashboard aggregate APIs। 8. Date-range reports। 9. Charts ও filters।
10. Website settings। 11. Audit log viewer। 12. Export feature
(authorized roles only)।

**Complete যখন** - Notification correct recipient-কে যায়। - Dashboard
metrics database data থেকে আসে। - Report role ও date filter অনুযায়ী সঠিক
হয়।

## Phase 10 --- Testing, Security & Deployment

**কাজের ক্রম** 1. Unit tests। 2. API integration tests। 3. End-to-end
critical workflow tests। 4. Role/permission matrix tests। 5. Input
validation ও malicious input tests। 6. Rate limit/CORS/security header
review। 7. File upload security test। 8. Payment webhook test। 9.
Responsive/browser testing। 10. Production environment variables। 11.
Database backup/restore plan। 12. Frontend deploy। 13. Backend deploy।
14. CORS production domain update। 15. Smoke test ও error monitoring।
16. README, demo credentials ও final documentation।

**Complete যখন** - Critical user flows end-to-end কাজ করে। -
Unauthorized access tests pass করে। - Production environment-এ secret
নিরাপদ থাকে। - Deployment-এর পর frontend/backend/database connection কাজ
করে।

------------------------------------------------------------------------

# 17. What to Build First --- Recommended MVP

সব feature একসঙ্গে তৈরি না করে প্রথমে একটি working MVP বানাও।

### MVP 1

-   Public Home, About, Doctors, Departments, Contact
-   Patient registration/login
-   Admin-created Doctor/Staff accounts
-   Role-based dashboards
-   Doctor & Patient management
-   Appointment booking and management
-   Basic prescription
-   Basic invoice/payment status (manual/test mode)

### MVP 2

-   Medical history
-   Lab requests/results
-   Pharmacy inventory
-   Admission/bed management
-   Email/in-app notifications
-   Reports and analytics

### Later / Optional

-   Google login
-   Online payment gateway
-   Refund
-   Advanced analytics
-   Real-time notifications
-   Multi-branch hospital
-   Advanced audit/compliance features

------------------------------------------------------------------------

# 18. Security Checklist

-   [ ] Password hash; plain password কখনো save নয়।
-   [ ] JWT secret strong এবং environment variable-এ।
-   [ ] Backend role/permission check।
-   [ ] Patient data ownership check (IDOR prevention)।
-   [ ] Zod/Mongoose validation।
-   [ ] Helmet/security headers।
-   [ ] Rate limiting।
-   [ ] CORS allowlist।
-   [ ] Secure cookie/token storage strategy।
-   [ ] File type/size validation।
-   [ ] Private medical file access control।
-   [ ] Payment webhook signature verification।
-   [ ] Audit log for sensitive operations।
-   [ ] Secrets GitHub-এ নেই।
-   [ ] Production logs-এ password/token/medical details নেই।
-   [ ] Database backup ও recovery plan।

------------------------------------------------------------------------

# 19. Testing Checklist

-   [ ] Register/login/logout
-   [ ] Wrong password handling
-   [ ] Forgot/reset password
-   [ ] Role-based route/API access
-   [ ] Doctor CRUD
-   [ ] Patient CRUD
-   [ ] Search/filter/pagination
-   [ ] Appointment slot conflict
-   [ ] Cancellation/rescheduling
-   [ ] Prescription ownership
-   [ ] Lab report permissions
-   [ ] Invoice calculation
-   [ ] Payment webhook duplicate handling
-   [ ] Pharmacy stock accuracy
-   [ ] Bed double-allocation prevention
-   [ ] Notification recipient correctness
-   [ ] Mobile/tablet responsiveness
-   [ ] Error/empty/loading states

------------------------------------------------------------------------

# 20. Development Rules

1.  আগে UI plan, তারপর component, তারপর API integration।
2.  প্রতিটি feature-এর frontend, backend, database ও permission একসঙ্গে
    design করবে।
3.  Server Components default; প্রয়োজন হলে Client Components।
4.  Shared/reusable components ব্যবহার করবে।
5.  Business logic controller-এ জমা না রেখে service layer-এ রাখবে।
6.  Frontend validation-এর পাশাপাশি backend validation বাধ্যতামূলক।
7.  Frontend-এর role-based menu security হিসেবে গণ্য হবে না।
8.  Medical/financial data minimum necessary access principle অনুসরণ
    করবে।
9.  Real patient data দিয়ে development test করবে না; dummy data ব্যবহার
    করবে।
10. প্রতিটি phase শেষে test, commit এবং README update করবে।
11. Unnecessary library install করবে না।
12. Payment, clinical record, stock ও admission workflow-এ edge case
    test করবে।

------------------------------------------------------------------------

# 21. Suggested Git Commit Format

``` bash
git add .
git commit -m "feat: build responsive public homepage"
git commit -m "feat: add admin dashboard layout"
git commit -m "feat: implement patient registration API"
git commit -m "fix: prevent duplicate appointment slots"
```

------------------------------------------------------------------------

# 22. Final Completion Definition

SmartCare complete বলা যাবে যখন:

-   Public website সব responsive page সহ কাজ করে।
-   সব role-এর authentication ও backend authorization কার্যকর।
-   Doctor/patient/staff management কাজ করে।
-   Appointment booking ও scheduling conflict-safe।
-   Prescription ও medical records permission-protected।
-   Billing/payment verification সঠিক।
-   Pharmacy stock ও laboratory workflow কাজ করে।
-   Admission/discharge ও bed allocation সঠিক।
-   Notifications, reports ও audit logs কাজ করে।
-   Security, testing, backup ও deployment সম্পন্ন।

**Recommended starting point:** Phase 0 শেষ করে Phase 1-এর Public
Website + Shared Dashboard Layout তৈরি করো। Phase 1-এ static/mock data
ব্যবহার করো; Phase 2 থেকে real authentication ও API integration শুরু করো।
