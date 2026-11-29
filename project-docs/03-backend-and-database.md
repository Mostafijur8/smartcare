# Backend & Database Requirements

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

---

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
