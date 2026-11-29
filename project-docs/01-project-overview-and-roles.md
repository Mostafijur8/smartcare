# Project Overview & User Roles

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

---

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
