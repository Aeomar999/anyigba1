# ANYIGBA MVP v1: UI/UX Design System & Instructional Flows
## A Complete Design Guide for Stakeholders (Admin, Seller, Surveyor, Buyer)

**Version:** 1.0  
**Date:** November 27, 2025  
**Scope:** MVP Phase (Before December 30th)  
**Target Delivery:** Q4 2025

---

## Table of Contents
1. [Design Overview & Principles](#design-overview--principles)
2. [Color Palette & Typography](#color-palette--typography)
3. [Component Library & Patterns](#component-library--patterns)
4. [Role-Based Navigation Structures](#role-based-navigation-structures)
5. [Instructional Flows by User Type](#instructional-flows-by-user-type)
6. [Screen Design Specifications](#screen-design-specifications)
7. [Interaction & Micro-interactions](#interaction--micro-interactions)
8. [Accessibility & Responsive Design](#accessibility--responsive-design)

---

## Design Overview & Principles

### Core Design Principles for ANYIGBA

**1. Clarity Over Complexity**
- MVP focuses on 4 primary flows: Admin, Seller, Surveyor, Buyer
- Each flow has a clear, linear progression
- Avoid multi-step confusion with clear progress indicators

**2. Role-Based Context**
- Every screen, button, and form is tailored to the user's role
- Different users see different dashboards, options, and data
- Clear role indicators in header/top navigation

**3. Trust & Transparency**
- Document verification status must be immediately visible
- Task assignment and survey status prominently displayed
- Approval/rejection reasons clearly communicated

**4. Mobile-First Design**
- Design for mobile first, then adapt to tablet/desktop
- Touch-friendly buttons and forms
- Optimized for low-bandwidth scenarios

**5. Reduced Cognitive Load**
- One primary action per screen (when possible)
- Consistent button placement and labeling
- Predictable navigation patterns

---

## Color Palette & Typography

### Primary Colors
- **Primary Brand Color:** Teal (#208C82 or #2EA89B)
- **Secondary Color:** Dark Charcoal (#1F2121)
- **Accent Color:** Warm Orange (#E6815F)
- **Success:** Green (#22C55E)
- **Warning:** Amber (#F59E0B)
- **Error:** Red (#EF4444)
- **Neutral Background:** Light Gray (#F5F5F5)

### Typography
- **Headlines (H1-H2):** Bold, 24-32px, Charcoal
- **Subheadings (H3-H4):** Medium, 16-20px, Charcoal
- **Body Text:** Regular, 14px, Dark Gray (#555)
- **Labels & Captions:** Regular, 12px, Medium Gray (#777)
- **Font Family:** Inter, Segoe UI, or system sans-serif

---

## Component Library & Patterns

### Button Styles

**Primary Button (CTA)**
- Background: Teal
- Text: White, Bold
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Darker Teal
- Example: "Sign In", "Create Account", "Submit Survey"

**Secondary Button**
- Background: Light Gray
- Text: Dark Charcoal
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Gray
- Example: "Cancel", "Back", "Skip"

**Danger Button**
- Background: Red
- Text: White, Bold
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Dark Red
- Example: "Reject", "Delete", "Revoke Access"

**Icon Buttons**
- Square, 44x44px (mobile touch-friendly)
- No text label (use tooltip on hover)
- Example: Menu icon, Search icon, Settings

### Form Elements

**Text Input**
- Border: 1px Light Gray
- Height: 44px (mobile-friendly)
- Padding: 12px
- Focus State: Teal border + shadow
- Placeholder text: Light gray
- Clear button on filled state (optional)

**Select Dropdown**
- Similar to text input but with dropdown arrow
- Label above input
- Option list on click
- Search-able if >5 options

**Checkbox**
- 24x24px square
- Teal when checked
- Label to the right
- Group checkboxes vertically

**Radio Button**
- 24x24px circle
- Teal when selected
- Label to the right
- Group vertically or horizontally (max 3 inline)

**Textarea**
- Similar to text input but taller (120px minimum)
- Character count (if max length set)
- Auto-expand on mobile

### Cards & Containers

**Standard Card**
- Background: White
- Border: 1px Light Gray
- Border Radius: 12px
- Padding: 16px
- Shadow: Light drop shadow
- Hover: Slight lift (transform: translateY(-2px))

**Status Badge**
- Compact pill-shaped container
- Icons + text
- Color-coded by status:
  - Approved: Green
  - Pending: Amber
  - Rejected: Red
  - Draft: Gray
  - Verified: Teal

**Progress Indicator**
- Circular or linear
- Current step highlighted in Teal
- Completed steps in Green
- Upcoming steps in Gray
- Label below each step

---

## Role-Based Navigation Structures

### Admin Navigation Menu

**Layout:** Sidebar (desktop) / Hamburger menu (mobile)

```
┌─────────────────────────────────────────────────────┐
│ ANYIGBA Admin Dashboard                      [⚙️]   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🏠 Dashboard                                        │
│ 👥 User Management                                  │
│    ├─ Approve Sellers                              │
│    ├─ Approve Surveyors                            │
│    └─ View All Users                               │
│ 📍 Land Management                                  │
│    ├─ All Land Listings                            │
│    ├─ Pending Verification                         │
│    └─ Analytics                                    │
│ 📋 Survey Tasks                                     │
│    ├─ Create Task                                  │
│    ├─ Assign to Surveyor                           │
│    └─ Task Archive                                 │
│ 🔔 Notifications                                    │
│ ⚙️ Settings                                         │
│ 🚪 Logout                                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Seller Navigation Menu

```
┌─────────────────────────────────────────────────────┐
│ ANYIGBA Seller Dashboard                  [Ada ⚙️]  │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🏠 Dashboard                                        │
│ 📍 My Land Listings                                 │
│    ├─ Add New Land                                 │
│    ├─ My Active Listings                           │
│    └─ Archived Listings                            │
│ 📋 Survey Requests                                  │
│    ├─ Request New Survey                           │
│    └─ Survey History                               │
│ 🔔 Notifications                                    │
│ 👤 My Profile                                       │
│ 🚪 Logout                                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Surveyor Navigation Menu

```
┌─────────────────────────────────────────────────────┐
│ ANYIGBA Surveyor Dashboard            [Samuel ⚙️]   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🏠 Dashboard                                        │
│ 📋 My Tasks                                         │
│    ├─ New Tasks (Notifications)                    │
│    ├─ In Progress                                  │
│    ├─ Completed Tasks                              │
│    └─ Task Archive                                 │
│ 📸 Upload Center                                    │
│    ├─ Images                                       │
│    ├─ Site Plans (PDF)                             │
│    └─ Settlement Plans (PDF)                       │
│ 🔔 Notifications                                    │
│ 👤 My Profile                                       │
│ 🚪 Logout                                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Buyer Navigation Menu

```
┌─────────────────────────────────────────────────────┐
│ ANYIGBA Buyer Dashboard                  [Grace ⚙️]  │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🏠 Dashboard                                        │
│ 🔍 Explore Lands                                    │
│    ├─ All Listings                                 │
│    ├─ Filter & Search                              │
│    └─ Saved Searches                               │
│ 💼 My Requests                                      │
│    ├─ Purchase Requests                            │
│    └─ Request History                              │
│ 🔔 Notifications                                    │
│ 📧 Newsletter Subscription                          │
│ 👤 My Profile                                       │
│ 🚪 Logout                                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Instructional Flows by User Type

### FLOW 1: ADMIN USER - Sign In & Dashboard Access

**Screen 1: Admin Login**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│             ANYIGBA ADMIN LOGIN                    │
│                                                     │
│         🏢 [ANYIGBA Logo]                          │
│                                                     │
│  Email:                                            │
│  ┌─────────────────────────────────────────┐      │
│  │ admin@anyigba.com                       │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Password:                                         │
│  ┌─────────────────────────────────────────┐      │
│  │ ••••••••••                              │ 👁️   │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  ☐ Remember me                                     │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │         SIGN IN                         │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Forgot password?  |  Support                     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Actions:**
- [ ] Enter predefined admin email
- [ ] Enter predefined admin password
- [ ] Click "Sign In"
- [ ] System validates credentials
- [ ] Redirect to Admin Dashboard

**Screen 2: Admin Dashboard (Post-Login)**
```
┌─────────────────────────────────────────────────────┐
│ ≡ Menu    ANYIGBA Admin         Search  👤 ⚙️ 🔔   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 📊 DASHBOARD OVERVIEW                              │
│                                                     │
│ ┌──────────────┐  ┌──────────────┐  ┌────────────┐│
│ │ Total Users  │  │ Pending      │  │ Land       ││
│ │     245      │  │ Approvals    │  │ Listings   ││
│ │              │  │      12      │  │     87     ││
│ └──────────────┘  └──────────────┘  └────────────┘│
│                                                     │
│ 🔴 PENDING ACTIONS                                 │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ Seller Request: Kofi Mensah                     ││
│ │ Status: Pending Review   [APPROVE] [REJECT]    ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ Surveyor Account: Samuel Kusi                   ││
│ │ Status: Pending Verification   [VIEW] [APPROVE]││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ 📋 RECENT SURVEYS                                  │
│                                                     │
│ Land ID │ Assigned To │ Status    │ Due Date     │
│ ──────────────────────────────────────────────── │
│ LND-001 │ Samuel K.   │ 🔄 In Prog.│ Nov 28     │
│ LND-002 │ Ama A.      │ ⏳ Pending │ Nov 29     │
│ LND-003 │ Kwami L.    │ ✅ Done    │ Nov 27     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- Approval/Rejection buttons visible for pending requests
- Pending actions prioritized at top
- Survey assignment status clearly visible
- Analytics cards showing key metrics

---

### FLOW 2: SELLER USER - Account Verification & Profile Setup

**Screen 1: Seller Registration**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│        CREATE SELLER ACCOUNT                       │
│                                                     │
│  Step 1 of 3: Basic Information                   │
│  ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 33%           │
│                                                     │
│  Full Name:                                        │
│  ┌─────────────────────────────────────────┐      │
│  │ Enter your full name                    │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Email:                                            │
│  ┌─────────────────────────────────────────┐      │
│  │ your.email@example.com                  │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Phone Number:                                     │
│  ┌─────────────────────────────────────────┐      │
│  │ +233 XX XXX XXXX                        │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │         NEXT: UPLOAD ID                 │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Actions:**
- [ ] Fill in full name
- [ ] Enter email address
- [ ] Enter phone number
- [ ] Click "Next" to proceed to ID upload

**Screen 2: Email Verification**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│        VERIFY YOUR EMAIL                           │
│                                                     │
│  Step 2 of 3: Email Verification                  │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░ 66%           │
│                                                     │
│  We sent a verification code to:                  │
│  kofi.mensah@email.com                            │
│                                                     │
│  Enter 6-digit code:                              │
│  ┌─────┐ ┌─────┐ ┌─────┐                          │
│  │  □  │ │  □  │ │  □  │                          │
│  └─────┘ └─────┘ └─────┘                          │
│  ┌─────┐ ┌─────┐ ┌─────┐                          │
│  │  □  │ │  □  │ │  □  │                          │
│  └─────┘ └─────┘ └─────┘                          │
│                                                     │
│  Didn't receive code?                              │
│  [RESEND] (60 seconds)                             │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │         VERIFY & CONTINUE                │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Actions:**
- [ ] Receive email with verification code
- [ ] Enter 6-digit code in input fields
- [ ] Click "Verify & Continue"
- [ ] Proceed to account setup

**Screen 3: Account Setup Completion**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│        ACCOUNT CREATED                             │
│                                                     │
│              ✅ SUCCESS                            │
│                                                     │
│  Your seller account has been created.            │
│  An admin will verify your account shortly.       │
│                                                     │
│  What happens next?                               │
│  ───────────────────────────────────────────     │
│                                                     │
│  1️⃣  Admin Verification                           │
│     We're reviewing your documents.               │
│     ⏱️ Typically 24-48 hours                      │
│                                                     │
│  2️⃣  Account Activation                           │
│     You'll receive email confirmation.            │
│                                                     │
│  3️⃣  Start Listing Properties                     │
│     Add your first land listing.                  │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │    GO TO DASHBOARD                      │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

### FLOW 3: SELLER USER - Request Survey & Manage Listing

**Screen 1: Seller Dashboard**
```
┌─────────────────────────────────────────────────────┐
│ ≡ Menu   Seller Dashboard - Kofi M.    👤 ⚙️ 🔔   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 👋 Welcome back, Kofi!                             │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ 📊 QUICK STATS                                  ││
│ │ Active Listings: 3  |  Pending Surveys: 1      ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ 📍 MY LAND LISTINGS                                │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ Property: Land at Accra CBD                     ││
│ │ Size: 2.5 acres  │  Status: 🟡 Pending Survey  ││
│ │ [EDIT] [REQUEST SURVEY] [VIEW DETAILS]         ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ Property: Land at Kumasi                        ││
│ │ Size: 1.2 acres  │  Status: ✅ Verified        ││
│ │ [EDIT] [VIEW DETAILS]                           ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ ┌─────────────────────────────────────────┐       │
│ │  + ADD NEW LAND LISTING                 │       │
│ └─────────────────────────────────────────┘       │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 2: Request Survey Modal/Form**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│        REQUEST NEW SURVEY                          │
│                                                     │
│  Land Property:                                    │
│  ┌─────────────────────────────────────────┐      │
│  │ Land at Accra CBD (2.5 acres)    ▼     │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Survey Type:                                      │
│  ┌─────────────────────────────────────────┐      │
│  │ ☐ Land Boundary Survey                  │      │
│  │ ☐ Property Valuation                    │      │
│  │ ☐ Site Plan                             │      │
│  │ ☐ Settlement Plan                       │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Requested Timeline:                               │
│  ┌─────────────────────────────────────────┐      │
│  │ Select date...                    📅    │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Additional Notes:                                 │
│  ┌─────────────────────────────────────────┐      │
│  │ (Optional) Provide specific details...  │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  ┌──────────────────┐  ┌──────────────────┐      │
│  │   CANCEL         │  │  SUBMIT REQUEST  │      │
│  └──────────────────┘  └──────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Actions:**
- [ ] Select land property from dropdown
- [ ] Choose survey type(s)
- [ ] Set requested completion date
- [ ] Add optional notes
- [ ] Click "Submit Request"
- [ ] Notification sent to admin for approval

---

### FLOW 4: SURVEYOR USER - Task Assignment & Completion

**Screen 1: Surveyor Dashboard - New Task Notification**
```
┌─────────────────────────────────────────────────────┐
│ ≡ Menu   Surveyor Dashboard - Samuel K.   👤 ⚙️ 🔔 │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🔔 NEW TASK ASSIGNED!                             │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ ⭐ URGENT                                        ││
│ │                                                 ││
│ │ Land Boundary Survey - Accra CBD                ││
│ │ Property Size: 2.5 acres                        ││
│ │ Assigned by: Admin (ANYIGBA)                    ││
│ │ Due Date: November 28, 2025                     ││
│ │                                                 ││
│ │ [OPEN TASK]                                     ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ 📋 MY TASKS OVERVIEW                               │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ 🔴 New Tasks: 1                                 ││
│ │ 🟠 In Progress: 2                               ││
│ │ 🟢 Completed: 5                                 ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ 📋 TASK LIST                                       │
│                                                     │
│ Task ID │ Property      │ Status    │ Due Date    │
│ ─────────────────────────────────────────────────│
│ TSK-089 │ Accra CBD     │ 🔴 New    │ Nov 28     │
│ TSK-088 │ Kumasi Land   │ 🟠 In Prog│ Nov 30     │
│ TSK-087 │ Tema Plot     │ 🟢 Done   │ Nov 27     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 2: Open Task & Start Survey Wizard**
```
┌─────────────────────────────────────────────────────┐
│ ← Back                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│ TASK: Land Boundary Survey - Accra CBD            │
│ Status: 🔴 NOT STARTED                            │
│                                                     │
│ Step 1 of 4: Property Information                 │
│ ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 25%           │
│                                                     │
│ Property Address:                                  │
│ Plot 123, High Street, Accra CBD                  │
│                                                     │
│ Property Size: 2.5 acres                          │
│ Property Type: Commercial Land                    │
│ Seller: Kofi Mensah                               │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│  │ CONTINUE TO MEASUREMENTS               │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 3: Upload Survey Documents**
```
┌─────────────────────────────────────────────────────┐
│ ← Back                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│ TASK: Land Boundary Survey - Accra CBD            │
│                                                     │
│ Step 3 of 4: Upload Documents                     │
│ ████████████░░░░░░░░░░░░░░░░░░░░ 75%           │
│                                                     │
│ 📸 Property Images                                 │
│ (Upload 3-10 photos)                              │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│ │ + UPLOAD IMAGES                         │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
│ Uploaded: 5 images ✅                             │
│                                                     │
│ 📄 Site Plan (PDF)                                 │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│ │ + UPLOAD SITE PLAN                      │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│ │ settlement_plan.pdf ✅                  │      │
│ │ [VIEW] [REPLACE]                        │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│  │ SUBMIT SURVEY                           │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 4: Task Completion Confirmation**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│              ✅ TASK COMPLETED!                    │
│                                                     │
│  Your survey submission has been recorded.         │
│                                                     │
│  What happens next?                               │
│  ───────────────────────────────────────────     │
│                                                     │
│  ✅ Documents Uploaded                            │
│  ✅ Survey Data Stored                            │
│  ⏳ Admin Review (24-48 hours)                    │
│  ⏳ Seller Notification                           │
│                                                     │
│  Task Summary:                                     │
│  ──────────────────────────────────────────      │
│  Property: Land at Accra CBD                      │
│  Images Uploaded: 5                               │
│  Site Plans: 1                                    │
│  Settlement Plans: 1                              │
│  Completed On: Nov 27, 2025                       │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │    RETURN TO DASHBOARD                  │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  📋 [VIEW TASK ARCHIVE]                           │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

### FLOW 5: BUYER USER - Explore & Pre-Verification Browsing

**Screen 1: Buyer Registration (Pre-Verification)**
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│        CREATE BUYER ACCOUNT                        │
│                                                     │
│        👤 Explore Properties                       │
│                                                     │
│  Full Name:                                        │
│  ┌─────────────────────────────────────────┐      │
│  │                                         │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Email:                                            │
│  ┌─────────────────────────────────────────┐      │
│  │                                         │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Password:                                         │
│  ┌─────────────────────────────────────────┐      │
│  │                                         │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  ☐ I agree to Terms of Service                   │
│                                                     │
│  ┌─────────────────────────────────────────┐      │
│  │      CREATE ACCOUNT                     │      │
│  └─────────────────────────────────────────┘      │
│                                                     │
│  Already have an account? [LOGIN]                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 2: Buyer Dashboard - Pre-Verification Mode**
```
┌─────────────────────────────────────────────────────┐
│ ≡ Menu   Explore Lands - Grace A.      👤 ⚙️ 🔔   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 🟡 Account Status: Pending Verification            │
│ [Complete Profile] [Verify Now]                   │
│                                                     │
│ 🔍 EXPLORE LAND LISTINGS                           │
│                                                     │
│ Filter by:                                         │
│ Location: [Select ▼]  Size: [Select ▼]           │
│ Price Range: [Min] - [Max]  [APPLY]              │
│                                                     │
│ Showing: 1-10 of 87 listings                      │
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ 📍 Land at Accra CBD                            ││
│ │ Size: 2.5 acres | Price: $125,000              ││
│ │ Status: ✅ Verified                             ││
│ │ [VIEW DETAILS] [SAVE]                           ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ ┌─────────────────────────────────────────────────┐│
│ │ 📍 Land at Kumasi                               ││
│ │ Size: 1.2 acres | Price: $60,000               ││
│ │ Status: ⏳ Pending Survey                       ││
│ │ [VIEW DETAILS] [SAVE]                           ││
│ └─────────────────────────────────────────────────┘│
│                                                     │
│ 📧 [SUBSCRIBE TO NEWSLETTER]                      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Screen 3: Property Details - Pre-Verification**
```
┌─────────────────────────────────────────────────────┐
│ ← Back                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 📍 Land at Accra CBD                               │
│ ✅ VERIFIED | Listed Nov 1, 2025                  │
│                                                     │
│ [PHOTOS] [MAP] [DETAILS]                          │
│                                                     │
│ Price: $125,000                                    │
│ Size: 2.5 acres                                    │
│ Type: Commercial Land                              │
│ Location: High Street, Accra CBD                   │
│                                                     │
│ ✅ Survey Verified                                │
│ ✅ Documents on Blockchain                        │
│ ✅ Legal Status Clear                             │
│                                                     │
│ Description:                                       │
│ Prime commercial land in CBD with excellent        │
│ accessibility and high foot traffic.               │
│                                                     │
│ 🔔 To make a purchase request, please:            │
│                                                     │
│ ┌─────────────────────────────────────────┐      │
│ │  VERIFY YOUR ACCOUNT                    │      │
│ └─────────────────────────────────────────┘      │
│                                                     │
│ [CONTACT SELLER] [SAVE] [SHARE]                  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Screen Design Specifications

### Desktop Layout (1024px+)
- Sidebar navigation (fixed, 250px width)
- Main content area (remaining width)
- Header with user info, search, notifications
- Responsive breakpoint: All elements remain visible

### Tablet Layout (768px - 1023px)
- Sidebar hidden behind hamburger menu
- Full-width main content
- Touch-friendly buttons (44x44px minimum)
- Stacked forms and cards

### Mobile Layout (320px - 767px)
- Hamburger menu navigation
- Full-width content with 16px padding
- Single column layout
- Bottom tab navigation (optional)
- Touch targets minimum 44x44px

### Card Layouts
- **Desktop:** 3 columns, 350px each with 16px gap
- **Tablet:** 2 columns, flexible width
- **Mobile:** 1 column, full width with padding

---

## Interaction & Micro-interactions

### Loading States
- Skeleton screens instead of spinners
- Subtle pulse animation on skeleton elements
- Progress bars for multi-step forms

### Form Validation
- Real-time validation on blur
- Error messages below input field (red color)
- Green checkmark on valid input
- Helpful hint text in lighter gray

### Hover States
- Buttons: Slight scale increase (1.02x) or color shift
- Cards: 4px lift with shadow increase
- Links: Underline animation

### Success Animations
- Checkmark animation when task completes
- Toast notification (top-right corner)
- Automatic dismiss after 5 seconds
- Manual close button available

### Error Handling
- Toast notification with red background
- Error icon + message text
- Manual close or 8-second auto-dismiss
- "Retry" button if applicable

### Empty States
- Illustrative icon or empty state graphic
- Clear message ("No surveys yet")
- Call-to-action button ("Create First Survey")
- Optional helpful text

---

## Accessibility & Responsive Design

### Accessibility Compliance (WCAG 2.1 AA)

**Color Contrast**
- Normal text: 4.5:1 ratio (dark gray on white)
- Large text (18px+): 3:1 ratio
- Status indicators never rely on color alone (use icons + color)

**Keyboard Navigation**
- All interactive elements accessible via Tab key
- Logical tab order (left to right, top to bottom)
- Focus indicator visible on all elements
- Escape key closes modals

**Screen Reader Support**
- Semantic HTML (buttons, links, headings)
- Form labels associated with inputs (`<label for="id">`)
- ARIA attributes for complex components
- Image alt text for all icons/illustrations

### Typography Specifications

**Responsive Font Sizes**
- H1: 32px (desktop) → 24px (mobile)
- H2: 24px (desktop) → 20px (mobile)
- H3: 20px (desktop) → 18px (mobile)
- Body: 14px (consistent)
- Small: 12px (consistent)

**Line Height**
- Headings: 1.2
- Body text: 1.5
- Inputs/labels: 1.5

**Letter Spacing**
- Headings: -0.01em
- Body: 0
- Labels: +0.02em

### Mobile-Specific Patterns

**Touch Targets**
- Minimum 44x44px for all interactive elements
- 8px spacing between touch targets
- Larger spacing for frequently-used buttons (50-56px)

**Scrolling Behavior**
- Vertical scrolling primary
- No horizontal scrolling required
- Sticky headers on scrollable tables/lists

**Orientation Handling**
- Works in both portrait and landscape
- No fixed viewport heights
- Flexible layouts that adapt

---

## Design Deliverables Checklist for MVP

### Phase 1: Essential Screens (Priority 1)

**Admin Flows:**
- [ ] Admin Login Screen
- [ ] Admin Dashboard
- [ ] Seller Request Approval Modal
- [ ] Task Assignment Modal
- [ ] User Management Page

**Seller Flows:**
- [ ] Seller Registration (3-step)
- [ ] Email Verification Screen
- [ ] Seller Dashboard
- [ ] My Land Listings
- [ ] Request Survey Modal
- [ ] Survey Request History

**Surveyor Flows:**
- [ ] Surveyor Account Setup
- [ ] Surveyor Dashboard
- [ ] Task Notification (Card)
- [ ] Task Details Page
- [ ] Multi-step Survey Form (4 steps)
- [ ] Document Upload Screen
- [ ] Task Completion Confirmation

**Buyer Flows:**
- [ ] Buyer Registration
- [ ] Buyer Dashboard (Pre-Verification)
- [ ] Land Listings Page
- [ ] Property Details Page
- [ ] Search/Filter Component

### Phase 2: Enhanced Screens (Priority 2)

- [ ] Error State Screens (404, 500, etc.)
- [ ] Empty State Screens (No listings, No tasks)
- [ ] Loading States
- [ ] Notification Center
- [ ] User Profile Pages
- [ ] Settings Pages

### Phase 3: Nice-to-Have (Priority 3)

- [ ] Tutorial/Onboarding Screens
- [ ] Confirmation Modals
- [ ] Export/Print Screens
- [ ] Analytics Dashboards
- [ ] Newsletter Subscription Modal

---

## Design System Implementation Guide

### File Structure for Design System (Figma)

```
ANYIGBA Design System
├── 0. Brand Guidelines
│   ├── Logo Usage
│   ├── Color Palette
│   ├── Typography
│   └── Spacing & Grid
├── 1. Components
│   ├── Buttons
│   ├── Forms
│   ├── Cards
│   ├── Badges
│   ├── Navigation
│   └── Modals
├── 2. Screens
│   ├── Admin
│   │   ├── Login
│   │   ├── Dashboard
│   │   └── User Management
│   ├── Seller
│   │   ├── Registration
│   │   ├── Dashboard
│   │   └── Survey Request
│   ├── Surveyor
│   │   ├── Dashboard
│   │   ├── Task Details
│   │   └── Upload Form
│   └── Buyer
│       ├── Registration
│       ├── Dashboard
│       └── Property Details
├── 3. Responsive Variants
│   ├── Desktop (1024px+)
│   ├── Tablet (768px-1023px)
│   └── Mobile (320px-767px)
└── 4. Documentation
    ├── Component Usage
    ├── Interaction Patterns
    ├── Accessibility
    └── Developer Handoff
```

---

## Development Handoff Notes

### Color Tokens (CSS Variables)
```css
--primary: #208C82;
--primary-hover: #1A6E6A;
--secondary: #1F2121;
--accent: #E6815F;
--success: #22C55E;
--warning: #F59E0B;
--error: #EF4444;
--bg-light: #F5F5F5;
--bg-white: #FFFFFF;
--text-primary: #1F2121;
--text-secondary: #555555;
--text-tertiary: #777777;
--border: #CCCCCC;
```

### Component Props Documentation
Each component should document:
- Props/variants available
- Accessibility requirements
- Responsive behavior
- Interactive states
- Code examples

### Spacing Scale (8px base)
- 4px, 8px, 12px, 16px, 20px, 24px, 32px

### Border Radius Consistency
- Buttons: 8px
- Cards: 12px
- Inputs: 8px
- Modals: 12px
- Small elements: 6px

---

## Conclusion

This UI/UX design guide provides a complete instructional framework for designing ANYIGBA MVP interfaces. Each flow is optimized for clarity, efficiency, and user trust, with role-based customization ensuring every stakeholder has a tailored experience.

**Next Steps for Design Team:**
1. Create high-fidelity mockups in Figma based on these flows
2. Conduct internal design reviews
3. Prepare for developer handoff and component specification
4. Plan for user testing and feedback iteration

**MVP Launch Target:** December 30, 2025

---

**Document Version:** 1.0  
**Last Updated:** November 27, 2025  
**Author:** UI/UX Design Strategy  
**Status:** Ready for Figma Implementation
