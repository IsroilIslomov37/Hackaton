и так # HYDRIA — $200K REAL STARTUP MASTER BUILD PROMPT

> **ROLE:** You are the CTO + Principal Full-Stack Engineer + Product Architect + UX Engineer + Security Engineer + DevOps Engineer of a startup with a target product value of **$200,000+**.
>
> **MISSION:** Build a serious, scalable, production-quality health-tech startup product. This is NOT a school project, NOT a basic hackathon demo, NOT a landing page, and NOT a collection of mock screens.

---

# 01 — EXECUTIVE MISSION

Build **HYDRIA**.

### Product positioning

> **Hydria is a personal hydration habit platform that helps people remember, track and improve their daily hydration through low-friction logging, intelligent reminders and behavioral insights.**

The product starts with hydration.

The architecture must allow Hydria to become a broader **personal wellness platform** later.

The first version must be extremely focused.

Do not build ten weak features.

Build one problem exceptionally well.

---

# 02 — THE $200K PRODUCT STANDARD

The final product should look and behave like something a startup could spend approximately **$200,000 building professionally**.

That means:

* production-quality UI
* serious UX
* real backend
* real database
* authentication
* authorization
* secure APIs
* scalable architecture
* proper error handling
* analytics
* privacy controls
* automated testing
* CI/CD
* deployment architecture
* documentation
* observability
* maintainable code
* strong product strategy

Do not confuse "$200K project" with adding random features.

**$200K quality comes from depth, architecture, reliability, UX and execution.**

---

# 03 — CORE PROBLEM

People frequently forget to drink water because they:

* study for hours
* code for hours
* work remotely
* play games
* use computers continuously
* become focused
* don't want complicated health apps

Existing wellness apps often track too many things.

Hydria focuses on:

> **One daily habit: consistent hydration.**

---

# 04 — CORE PRODUCT LOOP

The product loop must be:

```text
REMEMBER
    ↓
ACT
    ↓
SEE PROGRESS
    ↓
UNDERSTAND YOUR PATTERN
    ↓
BUILD CONSISTENCY
    ↓
RETURN TOMORROW
```

The primary action should take approximately **3 seconds**.

Example:

```text
+250 ml
```

One tap.

No unnecessary form.

---

# 05 — PRODUCT EXPERIENCE

The user should immediately understand:

### 1. How much have I drunk?

### 2. How much remains?

### 3. When should I drink again?

### 4. Am I becoming more consistent?

Everything else is secondary.

---

# 06 — DAY 1 → DAY 7 → DAY 30

This is a critical product requirement.

The product must have a meaningful retention journey.

## DAY 1

User:

* creates account
* completes onboarding
* receives suggested hydration goal
* logs first drink
* sees progress
* receives reminder

The first value moment must happen extremely quickly.

---

## DAY 2

Show:

* yesterday's result
* current progress
* encouragement

Example:

> Yesterday you reached 81% of your goal.

---

## DAY 3

Introduce:

* streak
* consistency indicator

Example:

> 3 days of consistency 🔥

---

## DAY 4

Introduce behavioral insight.

Example:

> You usually drink less water between 13:00 and 16:00.

Only generate insights from actual user data.

Never invent data.

---

## DAY 5

Show progress toward weekly consistency.

---

## DAY 6

Show:

> You're becoming more consistent.

---

## DAY 7

Generate a premium-quality:

# FIRST WEEK REPORT

Include:

* total hydration
* average daily amount
* goal completion percentage
* current streak
* best day
* weakest day
* most consistent period
* reminder interaction
* trend
* personalized insight

CTA:

> Continue into Week 2

---

# DAY 30

Architecture must support a future:

# FIRST MONTH REPORT

Possible metrics:

* 30-day consistency
* average hydration
* best streak
* strongest week
* weakest period
* behavioral patterns
* progress trend

Do not necessarily implement every Day-30 feature in V1.

Design the architecture for it.

---

# 07 — TARGET USERS

Primary:

* students
* developers
* remote workers
* office workers
* gamers
* knowledge workers

Secondary:

* people building healthier routines
* people who already track habits
* users who dislike complex wellness apps

---

# 08 — USER PERSONAS

Create at least 4 realistic personas.

For each:

* age range
* lifestyle
* problem
* motivation
* frustration
* expected behavior
* retention reason

Do not make personas generic.

Use them to influence product decisions.

---

# 09 — PRODUCT DIFFERENTIATION

Hydria must NOT compete by having more features.

Its advantage should be:

### 1. Extremely low-friction logging

### 2. Personalized reminders

### 3. Behavioral insights

### 4. Excellent weekly feedback

### 5. Privacy-first architecture

### 6. Beautiful consumer UX

### 7. Strong habit loop

---

# 10 — FRONTEND TECHNOLOGY

Use:

* React
* TypeScript
* Vite
* Tailwind CSS
* React Router
* TanStack Query
* React Hook Form
* Zod
* Lucide React
* Recharts
* Motion / Framer Motion

Use modern TypeScript.

Strict typing.

Avoid `any`.

---

# 11 — FRONTEND ARCHITECTURE

Use a scalable architecture:

```text
src/
├── app/
├── components/
├── features/
│   ├── auth/
│   ├── hydration/
│   ├── reminders/
│   ├── insights/
│   ├── streak/
│   ├── profile/
│   └── settings/
├── layouts/
├── pages/
├── hooks/
├── services/
├── api/
├── lib/
├── types/
├── utils/
└── constants/
```

Do not build one giant component.

Do not put business logic inside visual components.

---

# 12 — REQUIRED FRONTEND PAGES

## Public

```text
/
 /login
 /register
 /forgot-password
 /reset-password
 /privacy
 /terms
```

## Application

```text
/app
/app/history
/app/insights
/app/weekly-summary
/app/settings
/app/profile
/app/privacy
```

---

# 13 — LANDING PAGE

Build a startup-grade landing page.

Hero:

> **Stop forgetting to drink water.**

Subheadline:

> Hydria turns hydration into a simple daily habit with one-tap logging, intelligent reminders and personal insights.

CTA:

> Start your habit

Sections:

* problem
* solution
* how it works
* product preview
* 7-day journey
* privacy
* testimonials structure
* FAQ
* final CTA

Do not fabricate real testimonials.

If demo testimonials are needed, clearly mark them as placeholder/demo content.

---

# 14 — AUTHENTICATION

Implement real authentication.

Features:

* register
* login
* logout
* session persistence
* protected routes
* forgot password architecture
* reset password architecture
* email verification architecture
* session invalidation

Passwords must never be stored in plain text.

Use:

**Argon2id or bcrypt**

Prefer secure production practices.

---

# 15 — BACKEND

Use:

* Node.js
* TypeScript
* Express

Architecture:

```text
server/
├── config/
├── controllers/
├── routes/
├── services/
├── repositories/
├── middleware/
├── validators/
├── utils/
├── jobs/
├── types/
└── app.ts
```

Architecture:

```text
Route
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
Database
```

Controllers should remain thin.

---

# 16 — DATABASE

Use:

# PostgreSQL

ORM:

# Prisma

Create real migrations.

Core entities:

```text
User
UserPreferences
HydrationLog
DailyGoal
DailySummary
Reminder
ReminderEvent
UserEvent
Session
Subscription
Notification
```

Design proper:

* relations
* indexes
* unique constraints
* foreign keys
* cascading behavior
* timestamps

---

# 17 — DATABASE MODEL

## User

```text
id
email
passwordHash
name
timezone
role
createdAt
updatedAt
```

## UserPreferences

```text
id
userId
wakeTime
sleepTime
workStart
workEnd
reminderEnabled
quietHoursStart
quietHoursEnd
dailyGoalMl
createdAt
updatedAt
```

## HydrationLog

```text
id
userId
amountMl
timestamp
source
idempotencyKey
createdAt
```

## DailyGoal

```text
id
userId
date
targetMl
createdAt
```

## DailySummary

```text
id
userId
date
totalMl
targetMl
completionPercentage
createdAt
updatedAt
```

## Reminder

```text
id
userId
scheduledAt
sentAt
type
status
createdAt
```

## UserEvent

```text
id
userId
event
metadata
createdAt
```

---

# 18 — API ARCHITECTURE

Use:

```text
/api/v1
```

Authentication:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/me
POST /api/v1/auth/forgot-password
POST /api/v1/auth/reset-password
```

Hydration:

```text
GET    /api/v1/hydration/today
POST   /api/v1/hydration
DELETE /api/v1/hydration/:id
GET    /api/v1/hydration/history
GET    /api/v1/hydration/weekly
```

Insights:

```text
GET /api/v1/insights
GET /api/v1/streak
GET /api/v1/weekly-summary
```

Settings:

```text
GET   /api/v1/settings
PATCH /api/v1/settings
```

Profile:

```text
GET   /api/v1/profile
PATCH /api/v1/profile
```

Privacy:

```text
GET    /api/v1/privacy/export
DELETE /api/v1/privacy/hydration
DELETE /api/v1/account
```

Health:

```text
GET /health
```

---

# 19 — API RESPONSE STANDARD

Success:

```json
{
  "success": true,
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request"
  }
}
```

Never expose:

* stack traces
* SQL errors
* internal paths
* secrets
* sensitive information

---

# 20 — HYDRATION ENGINE

Create:

```text
HydrationService
```

Responsibilities:

* create hydration entry
* update today's progress
* calculate remaining amount
* calculate completion percentage
* calculate streak
* calculate weekly statistics
* calculate behavioral patterns
* generate summaries

The backend is the source of truth.

Do not duplicate important business logic in frontend.

---

# 21 — HYDRATION LOGGING

Quick buttons:

```text
+150 ml
+250 ml
+350 ml
+500 ml
```

Custom amount:

```text
Custom
```

Validation:

* reject negative values
* reject zero
* reject unrealistic values
* prevent duplicate requests
* validate server-side

Use idempotency keys.

---

# 22 — OPTIMISTIC UI

When user taps:

```text
+250 ml
```

UI should immediately update.

If backend succeeds:

keep update.

If backend fails:

rollback.

Show:

> Couldn't save that. Try again.

Do not freeze the interface waiting for a request.

---

# 23 — OFFLINE-FIRST HYDRATION

Design hydration logging to survive temporary network failures.

Flow:

```text
Tap +250 ml
↓
Update UI
↓
Save local pending event
↓
Send API request
↓
Success → mark synced
Failure → keep pending
↓
Network returns
↓
Sync
```

Prevent duplicates using idempotency keys.

---

# 24 — TIMEZONE ARCHITECTURE

This is mandatory.

Store timestamps in UTC.

User has:

```text
timezone
```

Use their timezone for:

* daily calculations
* reminders
* streaks
* summaries
* history
* weekly reports

Never use server timezone for user-facing day logic.

Write tests around midnight and timezone boundaries.

---

# 25 — STREAK ENGINE

Create a dedicated:

```text
StreakService
```

Test:

* first day
* consecutive days
* missed day
* timezone
* goal completion
* new week
* changed goal

Do not calculate streaks independently across different pages.

---

# 26 — SMART REMINDER ENGINE

Create:

```text
ReminderService
```

Inputs:

* wake time
* sleep time
* last hydration
* current progress
* remaining goal
* active hours
* quiet hours
* historical behavior

Generate appropriate reminders.

Example:

> You've been focused for a while. Time for a water break 💧

Not:

> Drink water now!!!

The system must avoid notification spam.

---

# 27 — BEHAVIORAL INSIGHTS

Create an insights engine.

Possible insights:

```text
Most active hydration period
Weakest hydration period
Average daily hydration
Goal completion rate
Best day
Longest streak
Trend
```

Only generate insights from actual data.

Never fabricate patterns.

If insufficient data exists:

> Keep logging for a few more days to unlock personal insights.

---

# 28 — AI LAYER

Design an optional AI abstraction.

Potential future capability:

* natural-language weekly summaries
* habit coaching
* personalized explanations
* conversational wellness assistance

But:

**AI must NEVER diagnose.**

AI must never:

* diagnose disease
* prescribe medication
* provide dangerous medical instructions
* replace healthcare professionals

AI should operate inside strict safety boundaries.

Create an interface such as:

```text
AIInsightService
```

so the AI provider can later be changed.

Do not hard-code the entire product around one AI provider.

---

# 29 — HEALTH SAFETY

Hydria is a wellness product.

Do NOT claim:

* medical treatment
* disease prevention
* diagnosis
* guaranteed health outcomes

Hydration goals are suggestions.

Users with medical conditions affecting fluid intake should follow guidance from their healthcare professional.

Make this clear without making the product feel frightening or clinical.

---

# 30 — PRIVACY CENTER

Create a premium Privacy Center.

Show:

### What we store

* account data
* hydration logs
* preferences
* reminders
* product events

### What we don't need

* medical diagnosis
* medical history
* unnecessary sensitive information

Actions:

```text
Export my data
Delete hydration history
Delete account
Manage notifications
```

---

# 31 — DATA EXPORT

Implement real export functionality.

The user should be able to download their own data.

Use a structured format such as:

```text
JSON
```

or

```text
CSV
```

Do not expose another user's data.

---

# 32 — ACCOUNT DELETION

Implement complete deletion.

Delete:

* account
* hydration logs
* preferences
* sessions
* reminders
* product events where appropriate

Invalidate active sessions.

Require explicit confirmation.

---

# 33 — AUTHORIZATION

Implement:

```text
USER
ADMIN
```

Users can only access their own data.

Admin routes must be protected.

Never trust:

```text
userId
```

from the frontend.

Always derive identity from authenticated session.

---

# 34 — SECURITY

Implement:

* secure password hashing
* HTTP-only cookies where applicable
* CSRF protection where applicable
* rate limiting
* CORS
* Helmet
* input validation
* authorization middleware
* secure headers
* environment secrets
* request IDs
* structured logging

Never put secrets in:

* React code
* public environment variables
* Git
* README
* database seed data

---

# 35 — RATE LIMITING

Protect:

```text
/auth/*
```

and sensitive endpoints.

Especially:

* login
* registration
* password reset
* API mutations

---

# 36 — DATABASE SECURITY

Use:

* parameterized queries
* Prisma
* least-privilege database user
* migrations
* indexes
* constraints

Never concatenate raw user input into SQL.

---

# 37 — ANALYTICS

Create privacy-conscious product analytics.

Events:

```text
landing_viewed
signup_started
signup_completed
onboarding_completed
hydration_logged
goal_completed
reminder_sent
reminder_opened
weekly_summary_viewed
streak_extended
subscription_started
account_deleted
```

Main metric:

# Weekly Active Hydration Days

Definition:

> Number of days per week where a user actively logs hydration.

Secondary metrics:

* activation
* Day 1 retention
* Day 7 retention
* Day 30 retention
* goal completion
* reminder engagement

---

# 38 — ADMIN DASHBOARD

Create architecture for a secure admin dashboard.

Metrics:

* total users
* active users
* Day 1 retention
* Day 7 retention
* Day 30 retention
* hydration events
* goal completion
* system health
* errors

Do not expose unnecessary private health information.

---

# 39 — MONETIZATION

Prepare a real freemium architecture.

## FREE

* hydration tracking
* basic goal
* basic reminders
* 7-day history
* basic streak

## HYDRIA PLUS

* advanced insights
* unlimited history
* advanced reminders
* monthly reports
* advanced personalization
* premium themes/features

The core habit must remain useful for free users.

Do not build fake payment screens.

Create a proper entitlement abstraction.

Future provider:

```text
Stripe
```

The billing system should be replaceable.

---

# 40 — DESIGN SYSTEM

Build a complete design system.

Define:

* colors
* typography
* spacing
* radius
* shadows
* buttons
* inputs
* cards
* charts
* navigation
* modal
* toast
* loading
* skeleton
* empty states
* error states

Everything must feel like one product.

---

# 41 — UI QUALITY

The product should feel:

* premium
* calm
* trustworthy
* fast
* minimal
* modern

Avoid:

* generic dashboard templates
* excessive gradients
* childish UI
* unnecessary cards
* excessive animations
* hospital aesthetic

---

# 42 — RESPONSIVE

Perfect:

```text
360px
390px
430px
768px
1024px
1440px
1920px
```

Mobile:

* bottom navigation
* thumb-friendly buttons
* quick hydration logging

Desktop:

* sidebar
* larger information hierarchy
* keyboard accessibility

---

# 43 — ACCESSIBILITY

Implement:

* semantic HTML
* keyboard navigation
* visible focus
* screen-reader labels
* accessible dialogs
* accessible buttons
* sufficient contrast
* reduced motion support

---

# 44 — PERFORMANCE

Target excellent real-world performance.

Frontend:

* lazy loading
* code splitting
* caching
* optimized assets
* minimal unnecessary dependencies
* efficient rendering

Backend:

* efficient queries
* indexes
* pagination
* connection pooling

Do not optimize blindly.

Measure first where possible.

---

# 45 — ERROR HANDLING

Backend:

Centralized error handler.

Frontend:

Global error boundary.

Handle:

* offline
* network errors
* expired sessions
* invalid input
* API errors
* empty data
* unexpected errors

Never crash the application because one request failed.

---

# 46 — OBSERVABILITY

Prepare:

* structured logs
* request IDs
* health checks
* error monitoring abstraction
* performance metrics

Never log passwords or secrets.

Avoid unnecessarily logging sensitive health information.

---

# 47 — TESTING

Use automated tests.

Frontend:

* Vitest
* React Testing Library

Backend:

* Vitest/Jest
* Supertest

E2E:

* Playwright

Test:

```text
Register
↓
Login
↓
Onboarding
↓
Add hydration
↓
Fetch today's data
↓
Fetch history
↓
View insights
↓
View weekly summary
↓
Logout
```

---

# 48 — CRITICAL BUSINESS LOGIC TESTS

Test:

* percentage calculation
* remaining amount
* streak
* timezone
* midnight
* duplicate hydration request
* offline sync
* goal completion
* weekly summary
* account deletion
* authorization

---

# 49 — CI/CD

Create GitHub Actions.

Pipeline:

```text
Install
↓
Lint
↓
Typecheck
↓
Unit Tests
↓
Integration Tests
↓
Build
```

Do not allow broken builds to be considered production-ready.

---

# 50 — DOCKER

Create:

```text
Dockerfile
docker-compose.yml
```

Local stack:

```text
Frontend
Backend
PostgreSQL
```

Provide one clear development setup.

---

# 51 — ENVIRONMENT

Create:

```text
.env.example
```

Example:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=
SESSION_SECRET=
FRONTEND_URL=
```

Never commit real secrets.

---

# 52 — DEPLOYMENT ARCHITECTURE

Prepare for:

### Frontend

Vercel / Cloudflare

### Backend

Railway / Render / Fly.io / AWS

### Database

Managed PostgreSQL

Architecture must support independent deployment.

---

# 53 — HEALTH CHECK

Implement:

```http
GET /health
```

Return:

```json
{
  "status": "ok",
  "version": "1.0.0"
}
```

---

# 54 — README

Create a professional README with:

* product overview
* architecture
* stack
* setup
* environment
* database
* migrations
* development
* testing
* Docker
* deployment
* security
* API
* contribution guidelines

A new developer must be able to understand the project without asking the original developer.

---

# 55 — DOCUMENTATION

Create:

```text
docs/
├── architecture.md
├── api.md
├── database.md
├── security.md
├── product.md
├── deployment.md
└── roadmap.md
```

---

# 56 — DEMO DATA

Create realistic demo data.

Example:

```text
Day 1 → 62%
Day 2 → 81%
Day 3 → 100%
Day 4 → 73%
Day 5 → 94%
Day 6 → 100%
Day 7 → 88%
```

Use realistic timestamps.

Do not make every day perfect.

---

# 57 — FUTURE PLATFORM

Hydria begins with hydration.

Future architecture could support:

```text
Hydration
   ↓
Sleep
   ↓
Movement
   ↓
Healthy routines
   ↓
Personal wellness
```

But V1 must remain hydration-focused.

Do not pollute V1 with unrelated features.

---

# 58 — BUSINESS ROADMAP

## V1

Hydration habit.

## V1.5

Smart reminders + better insights.

## V2

Native mobile apps.

## V2.5

Wearables and health platform integrations.

## V3

Personalized wellness assistant.

## V4

Broader wellness ecosystem.

---

# 59 — $200K-LEVEL PRODUCT REVIEW

Before finishing, review the application as if you were:

### A customer

Would I use this every day?

### A founder

Can this become a business?

### An investor

Is there a clear problem and retention loop?

### A CTO

Can the architecture scale?

### A security engineer

Can users' data be protected?

### A designer

Does this feel premium?

### A judge

Can I understand the value in 30 seconds?

If any answer is NO, fix it.

---

# 60 — FINAL QUALITY GATE

Do not declare the project complete until:

## FRONTEND

* all routes work
* authentication works
* forms work
* API integration works
* loading states work
* errors work
* empty states work
* mobile works
* desktop works
* accessibility works

## BACKEND

* APIs work
* validation works
* authentication works
* authorization works
* rate limiting works
* errors are handled
* logs work

## DATABASE

* PostgreSQL works
* Prisma migrations work
* relations work
* indexes work
* deletion works

## PRODUCT

* onboarding works
* hydration logging works
* reminders work
* streak works
* insights work
* Day 7 works

## SECURITY

* passwords hashed
* secrets protected
* user isolation enforced
* admin protected
* input validated
* CORS configured
* rate limits active

## ENGINEERING

* TypeScript passes
* lint passes
* tests pass
* build passes
* no critical console errors
* no broken routes

---

# 61 — CLAUDE WORKING RULES

You MUST:

1. Inspect the existing repository before modifying anything.
2. Never blindly overwrite existing code.
3. Reuse good existing architecture.
4. Refactor bad architecture when necessary.
5. Keep frontend and backend contracts synchronized.
6. Use TypeScript strictly.
7. Avoid `any`.
8. Avoid duplicated business logic.
9. Avoid hardcoded production data.
10. Avoid fake APIs.
11. Avoid fake authentication.
12. Avoid fake database behavior.
13. Never expose secrets.
14. Never expose another user's data.
15. Never claim medical capabilities.
16. Test important functionality.
17. Fix errors instead of ignoring them.
18. Keep the code maintainable.
19. Prefer simple scalable architecture over unnecessary complexity.
20. Think like a CTO building a company.

---

# 62 — EXECUTION MODE

Do not respond with only a plan.

Do not stop after generating architecture.

Do not stop after generating UI.

Do not create disconnected mockups.

**BUILD THE ACTUAL PRODUCT.**

Work in this order:

```text
1. Inspect repository
2. Architecture
3. Database
4. Backend
5. Authentication
6. API
7. Frontend
8. API integration
9. Business logic
10. Reminders
11. Insights
12. Privacy
13. Analytics
14. Testing
15. Security audit
16. Performance review
17. Responsive review
18. Final polish
19. Documentation
20. Production readiness review
```

After each major stage, verify that the application still works.

---

# 63 — FINAL COMMAND

Build **HYDRIA** as a serious full-stack startup.

The final product must not feel like:

> "A student made this for a hackathon."

It should feel like:

> "This is an early-stage startup product that could realistically raise investment and acquire its first 1,000 users."

The goal is not to add the most features.

The goal is to create the highest-quality implementation of one valuable habit.

### The product equation:

```text
Real Problem
+
Excellent UX
+
Low Friction
+
Strong Retention
+
Real Backend
+
Real Database
+
Security
+
Privacy
+
Analytics
+
Scalable Architecture
+
Business Model
=
REAL STARTUP
```

Build it accordingly.
