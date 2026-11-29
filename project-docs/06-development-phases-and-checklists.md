# Development Phases & Checklists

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

---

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

---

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

---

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

---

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

---

# 21. Suggested Git Commit Format

``` bash
git add .
git commit -m "feat: build responsive public homepage"
git commit -m "feat: add admin dashboard layout"
git commit -m "feat: implement patient registration API"
git commit -m "fix: prevent duplicate appointment slots"
```

------------------------------------------------------------------------

---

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
