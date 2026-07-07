# Business Requirements Document (BRD)

## Project: Alumniverse

**Version:** 1.0  
**Date:** July 6, 2026  
**Stack:** MERN (MongoDB, Express, React, Node.js)

---

## 1. Executive Summary

**Alumniverse** is an alumni connect platform that helps students and alumni from the same college stay connected, communicate, and discover career opportunities.

Users sign up with email and password, complete onboarding (profile + college selection), and are then shown other students and alumni from their college. They can chat with each other. Alumni can post internships and job opportunities for students to view and apply.

---

## 2. Project Goals

| Goal | Description |
|------|-------------|
| Connect alumni & students | Build a college-based network for mentorship and guidance |
| Easy onboarding | Collect user details and college in a simple flow |
| Real-time communication | Allow users to chat within the platform |
| Opportunity sharing | Let alumni post internships and openings for students |
| College-first experience | Show relevant people based on selected college |

---

## 3. User Roles

| Role | Description |
|------|-------------|
| **Student** | Current or recent student; can view alumni, chat, and apply to opportunities |
| **Alumni** | Graduated user; can connect with students, chat, and post internships/opportunities |
| **Guest** | Unauthenticated visitor; can only view the landing page |

---

## 4. Scope

### In Scope (Phase 1)

- Landing page
- Email & password authentication (sign up, login, logout)
- Onboarding flow (profile + college + preferences)
- College-based directory (students & alumni list)
- User profiles
- One-to-one chat
- Alumni opportunity posts (internship / job / other)
- Opportunity listing and detail view for students

### Out of Scope (Future)

- Admin dashboard
- Video calls
- Payments
- Mobile apps (iOS/Android)
- Multi-college networking (cross-college discovery)
- AI matching / recommendations

---

## 5. User Flows

### 5.1 New User Flow

```
Landing Page → Sign Up → Onboarding → College Directory → Profile / Chat / Opportunities
```

1. User visits landing page
2. Clicks **Sign Up**
3. Creates account with email & password
4. Completes onboarding (name, role, college, course, graduation year, bio, skills, etc.)
5. Lands on college home — sees students & alumni from same college
6. Can open profiles, start chat, or browse opportunities

### 5.2 Returning User Flow

```
Landing Page → Login → College Directory (skip onboarding if completed)
```

### 5.3 Alumni Opportunity Flow

```
Login → Create Opportunity → Students view & apply/contact
```

1. Alumni logs in
2. Goes to **Post Opportunity**
3. Fills title, type, company, description, location, deadline, etc.
4. Opportunity appears in college feed for students

### 5.4 Chat Flow

```
College Directory → Select User → Open Chat → Send Messages
```

---

## 6. Pages & Screens

| # | Page | Description | Access |
|---|------|-------------|--------|
| 1 | **Landing Page** | Hero, features, CTA (Sign Up / Login) | Public |
| 2 | **Sign Up** | Email, password, confirm password | Public |
| 3 | **Login** | Email, password | Public |
| 4 | **Onboarding** | Multi-step form for profile & college | Authenticated (first time) |
| 5 | **College Home / Directory** | List of students & alumni from same college | Authenticated |
| 6 | **User Profile** | View another user’s or own profile | Authenticated |
| 7 | **Edit Profile** | Update profile details | Authenticated (own) |
| 8 | **Chat List** | All conversations | Authenticated |
| 9 | **Chat Room** | One-to-one messaging | Authenticated |
| 10 | **Opportunities Feed** | List of internships/jobs from alumni | Authenticated |
| 11 | **Opportunity Detail** | Full opportunity info + apply/contact | Authenticated |
| 12 | **Post Opportunity** | Form for alumni to create opportunity | Alumni only |
| 13 | **My Opportunities** | Alumni’s posted opportunities | Alumni only |

---

## 7. Functional Requirements

### 7.1 Landing Page

| ID | Requirement |
|----|-------------|
| FR-01 | Show platform name, tagline, and value proposition |
| FR-02 | Display key features (connect, chat, opportunities) |
| FR-03 | Provide **Sign Up** and **Login** buttons |
| FR-04 | Responsive design (mobile, tablet, desktop) |

### 7.2 Authentication

| ID | Requirement |
|----|-------------|
| FR-05 | User can register with email and password |
| FR-06 | User can log in with email and password |
| FR-07 | User can log out |
| FR-08 | Password must be hashed before storing |
| FR-09 | Validate email format and password strength |
| FR-10 | Show error messages for invalid login or duplicate email |
| FR-11 | Redirect to onboarding if profile is incomplete |
| FR-12 | Redirect to college directory if onboarding is complete |

### 7.3 Onboarding

| ID | Requirement |
|----|-------------|
| FR-13 | Collect full name |
| FR-14 | Select role: **Student** or **Alumni** |
| FR-15 | Select college from list (or search) |
| FR-16 | Enter course / branch (e.g. B.Tech CSE) |
| FR-17 | Enter graduation year |
| FR-18 | Upload profile photo (optional) |
| FR-19 | Enter short bio |
| FR-20 | Add skills / interests (optional) |
| FR-21 | Add LinkedIn or portfolio link (optional) |
| FR-22 | Mark onboarding as complete after submission |
| FR-23 | User cannot access main app until onboarding is done |

### 7.4 College Directory

| ID | Requirement |
|----|-------------|
| FR-24 | Show only users from the logged-in user’s college |
| FR-25 | Separate or filter views for **Students** and **Alumni** |
| FR-26 | Display name, photo, role, course, graduation year |
| FR-27 | Search users by name |
| FR-28 | Filter by role, course, or graduation year |
| FR-29 | Click user card to open profile |
| FR-30 | **Message** button to start chat |

### 7.5 User Profile

| ID | Requirement |
|----|-------------|
| FR-31 | View full profile details |
| FR-32 | Own profile: edit button |
| FR-33 | Other profiles: message button |
| FR-34 | Show college, role, bio, skills, links |

### 7.6 Chat

| ID | Requirement |
|----|-------------|
| FR-35 | Start one-to-one chat with any user from same college |
| FR-36 | View list of all conversations |
| FR-37 | Send and receive text messages |
| FR-38 | Show message timestamp |
| FR-39 | Show unread message indicator |
| FR-40 | Real-time or near real-time message delivery |

### 7.7 Opportunities (Internships / Jobs)

| ID | Requirement |
|----|-------------|
| FR-41 | Alumni can create opportunity posts |
| FR-42 | Opportunity fields: title, type, company, description, location, mode (remote/onsite), deadline, contact/link |
| FR-43 | Opportunity types: Internship, Job, Freelance, Other |
| FR-44 | Students can view all opportunities from alumni in their college |
| FR-45 | Students can open opportunity detail page |
| FR-46 | Students can apply via external link or in-app contact |
| FR-47 | Alumni can edit or delete their own posts |
| FR-48 | Show opportunity posted date and deadline |

---

## 8. Data Entities (High Level)

| Entity | Key Fields |
|--------|------------|
| **User** | email, password, role, name, college, course, graduationYear, bio, skills, photo, onboardingComplete |
| **College** | name, city, state, logo |
| **Message** | senderId, receiverId, content, timestamp, read |
| **Conversation** | participantIds, lastMessage, updatedAt |
| **Opportunity** | title, type, company, description, location, mode, deadline, postedBy, college, createdAt |

---

## 9. Onboarding Fields (Detail)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Full Name | Text | Yes | |
| Role | Select | Yes | Student / Alumni |
| College | Select/Search | Yes | Drives directory filtering |
| Course / Branch | Text | Yes | e.g. B.Tech, MBA |
| Graduation Year | Number | Yes | |
| Profile Photo | Image | No | |
| Bio | Textarea | Yes | Max 300 chars |
| Skills | Tags | No | e.g. React, Python |
| LinkedIn URL | URL | No | |
| Portfolio URL | URL | No | |

---

## 10. Opportunity Fields (Detail)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Title | Text | Yes | e.g. Frontend Intern |
| Type | Select | Yes | Internship / Job / Freelance / Other |
| Company | Text | Yes | |
| Description | Textarea | Yes | Role details, requirements |
| Location | Text | Yes | City or Remote |
| Mode | Select | Yes | Remote / Onsite / Hybrid |
| Application Link | URL | No | External apply URL |
| Contact Email | Email | No | If no external link |
| Deadline | Date | No | |
| Stipend / Salary | Text | No | Optional |

---

## 11. Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-01 | MERN stack only |
| NFR-02 | API response time under 2 seconds for normal requests |
| NFR-03 | Secure password storage (bcrypt) |
| NFR-04 | JWT-based authentication |
| NFR-05 | Mobile-responsive UI |
| NFR-06 | Data scoped by college (users see only their college network) |
| NFR-07 | Input validation on frontend and backend |

---

## 12. Success Metrics

| Metric | Target |
|--------|--------|
| User sign-up completion | 70%+ complete onboarding |
| Active chats per user | 2+ conversations per week |
| Opportunities posted | Alumni post at least 1 opportunity per month |
| User retention | 40%+ return within 7 days |

---

## 13. Development Phases

### Phase 1 — Foundation
- Landing page
- Auth (sign up, login, logout)
- Onboarding
- College directory
- User profiles

### Phase 2 — Communication
- Chat list
- One-to-one messaging
- Real-time updates (Socket.io)

### Phase 3 — Opportunities
- Post opportunity (alumni)
- Opportunities feed
- Opportunity detail & apply

### Phase 4 — Polish
- Search & filters
- Notifications
- UI/UX improvements
- Testing & deployment

---

## 14. Assumptions

- One user belongs to one college
- Email is unique per account
- Only alumni can post opportunities (students can only view/apply)
- Chat is text-only in Phase 1
- College list is pre-seeded or admin-managed later

---

## 15. Open Questions

| # | Question |
|---|----------|
| 1 | Should students apply inside the app or only via external link? |
| 2 | Do we need email verification on sign up? |
| 3 | Can a user change college after onboarding? |
| 4 | Should chat be limited to same college only? |
| 5 | Do we need forgot-password flow in Phase 1? |

---

## 16. Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Owner | | | |
| Developer | | | |

---

*This document defines the business requirements for Alumniverse. Technical design and implementation will follow this BRD.*
