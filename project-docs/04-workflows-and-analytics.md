# Workflows & Analytics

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

---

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

---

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

---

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

---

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

---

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

---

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
