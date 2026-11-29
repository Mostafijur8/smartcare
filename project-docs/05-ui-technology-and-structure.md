# UI/UX, Technology & Project Structure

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

---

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

---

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
