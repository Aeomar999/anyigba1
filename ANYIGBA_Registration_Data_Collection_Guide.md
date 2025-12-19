# ANYIGBA: Multi-Step Registration Forms Data Collection Guide
## Detailed Field Categorization by Stakeholder

**Version:** 1.0  
**Date:** November 30, 2025  
**Purpose:** Define all data to collect from each stakeholder during registration

---

## Table of Contents
1. [Overview & Strategy](#overview--strategy)
2. [Buyer Registration (3-Step)](#buyer-registration-3-step)
3. [Seller Registration (4-Step)](#seller-registration-4-step)
4. [Surveyor Registration (4-Step)](#surveyor-registration-4-step)
5. [Field Validation Rules](#field-validation-rules)
6. [Data Storage & Privacy](#data-storage--privacy)
7. [Progressive Enhancement](#progressive-enhancement)

---

## Overview & Strategy

### Registration Philosophy
- **Minimum Viable Information:** Collect only essential data in MVP
- **Progressive Profiling:** Additional details collected post-registration
- **User Experience:** Keep each step under 5 fields (cognitive load)
- **Clear Value:** Explain why each piece of data is needed
- **Mobile-Optimized:** All forms responsive and touch-friendly

### Registration Timeline
- **Buyer:** 3 steps, 5-7 minutes
- **Seller:** 4 steps, 10-15 minutes (includes document uploads)
- **Surveyor:** 4 steps, 10-15 minutes (admin creates, surveyor verifies)

---

## BUYER REGISTRATION (3-Step)

### Buyer Registration Flow
**Total Steps:** 3  
**Estimated Time:** 5-7 minutes  
**Access After:** Pre-verification browsing (step 1), Full access (post-verification)

---

### STEP 1: Basic Information (Account Creation)

**Purpose:** Create login credentials and verify email  
**Progress:** 33%

#### Fields to Collect

| Field Name | Type | Required | Validation | Placeholder |
|-----------|------|----------|-----------|-------------|
| Full Name | Text | ✅ Yes | 2-100 characters, letters & spaces | John Doe |
| Email Address | Email | ✅ Yes | Valid email, unique in system | your.email@example.com |
| Phone Number | Tel | ✅ Yes | Valid format (+233 XXX XXX XXXX) | +233 XX XXX XXXX |
| Password | Password | ✅ Yes | Min 12 chars, mixed case, numbers, special chars | ••••••••••• |
| Confirm Password | Password | ✅ Yes | Must match password field | ••••••••••• |
| Country | Select | ✅ Yes | Dropdown list | Ghana |
| Terms & Conditions | Checkbox | ✅ Yes | Must be checked | ☐ I agree to Terms |

#### Data Categorization
```
ACCOUNT CREDENTIALS:
├─ Full Name
├─ Email Address
├─ Phone Number
├─ Password
└─ Confirm Password

LOCATION:
└─ Country

LEGAL:
└─ Terms & Conditions (Agreement)
```

#### UI/UX Notes
- Show password strength meter below password field
- Email validation real-time (check availability on blur)
- Phone field with country code pre-filled
- Clear error messages for password requirements
- Terms link opens in new tab

#### Next Action
- [ ] Click "Next: Email Verification"
- [ ] Email sent to provided address
- [ ] Progress bar updates to 66%

---

### STEP 2: Email Verification (OTP Verification)

**Purpose:** Verify email ownership and enable notifications  
**Progress:** 66%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| OTP Code | Text (6-digit) | ✅ Yes | Exactly 6 digits | 6 input fields (auto-tab) |
| Resend Email | Link | Optional | Auto-disables for 60 seconds | "Resend Code" |

#### Data Categorization
```
VERIFICATION:
├─ OTP Code (one-time password)
├─ OTP Timestamp (auto-captured)
├─ Verification Status (auto-set)
└─ Email Verified (true/false)

SYSTEM:
└─ Attempt Count (anti-brute force)
```

#### UI/UX Notes
- 6 separate input fields (auto-advance between fields)
- Paste functionality supported (auto-splits digits)
- 60-second countdown timer for resend
- Clear error: "Invalid code. Please try again."
- Success animation before proceeding

#### What Happens Next
- [ ] OTP verified successfully
- [ ] Account marked as "Email Verified"
- [ ] Progress bar updates to 100%
- [ ] Automatic redirect to Step 3

---

### STEP 3: Profile Completion (Preferences & Interests)

**Purpose:** Collect buyer preferences and opt-in settings  
**Progress:** 100%

#### Fields to Collect

| Field Name | Type | Required | Validation | Options/Notes |
|-----------|------|----------|-----------|-------------|
| Preferred Location(s) | Multi-Select | ❌ Optional | Max 5 selections | Dropdown: Accra, Kumasi, Tema, Sekondi, etc. |
| Property Type Interest | Checkboxes | ❌ Optional | Max 3 selections | Residential Land, Commercial Land, Mixed-use |
| Budget Range | Select | ❌ Optional | Single selection | $0-50K, $50-100K, $100-200K, $200-500K, $500K+ |
| Investment Timeline | Radio | ❌ Optional | Single selection | 0-3 months, 3-6 months, 6-12 months, 12+ months |
| Newsletter Subscription | Toggle | ❌ Optional | On/Off | Default: On |
| Marketing Emails | Toggle | ❌ Optional | On/Off | Default: Off |

#### Data Categorization
```
PREFERENCES:
├─ Preferred Locations (array)
├─ Property Type Interests (array)
├─ Budget Range
└─ Investment Timeline

COMMUNICATIONS:
├─ Newsletter Subscribed (boolean)
└─ Marketing Emails Opted-In (boolean)

PROFILE STATUS:
├─ Profile Completion (%)
├─ Registration Date (timestamp)
└─ Account Status ("Email Verified")
```

#### UI/UX Notes
- All fields clearly marked as "Optional - Helps us personalize your experience"
- Pre-select: "Send me new listing alerts" is checked by default
- Show preview: "You'll receive emails about properties matching your preferences"
- Skip button available but encourages completion
- Success screen shows what's next

#### Success Screen (Post-Registration)
```
✅ ACCOUNT CREATED SUCCESSFULLY

Your buyer account is ready!

What happens next?
━━━━━━━━━━━━━━━━━━━━━━━
✅ Email verified
✅ Profile completed
🎯 Ready to explore properties

Quick actions:
[Browse Listings] [View Saved Searches] [Go to Dashboard]

Not a buyer yet? [Become a Seller]
```

#### Data Stored in Database
```json
{
  "user_id": "BUY_001",
  "role": "buyer",
  "profile": {
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone": "+233 50 123 4567",
    "country": "Ghana"
  },
  "verification": {
    "email_verified": true,
    "email_verified_at": "2025-11-30T14:30:00Z"
  },
  "preferences": {
    "locations": ["Accra", "Tema"],
    "property_types": ["Residential", "Commercial"],
    "budget_range": "100-200k",
    "timeline": "6-12 months"
  },
  "communications": {
    "newsletter": true,
    "marketing_emails": false
  },
  "account_status": "active",
  "created_at": "2025-11-30T14:20:00Z"
}
```

---

## SELLER REGISTRATION (4-Step)

### Seller Registration Flow
**Total Steps:** 4  
**Estimated Time:** 10-15 minutes  
**Access After:** Email verification (limited), Admin approval (full)

---

### STEP 1: Basic Information

**Purpose:** Create login and collect identity info  
**Progress:** 25%

#### Fields to Collect

| Field Name | Type | Required | Validation | Example |
|-----------|------|----------|-----------|---------|
| Full Name | Text | ✅ Yes | 2-100 characters | Kofi Mensah |
| Email Address | Email | ✅ Yes | Valid email, unique | kofi@example.com |
| Phone Number | Tel | ✅ Yes | Valid format with country code | +233 50 123 4567 |
| Password | Password | ✅ Yes | Min 12 chars, mixed case, numbers, special | ••••••••• |
| Confirm Password | Password | ✅ Yes | Must match password | ••••••••• |
| Business/Individual | Radio | ✅ Yes | Business OR Individual | ◉ Individual  ○ Business |
| Country | Select | ✅ Yes | Dropdown | Ghana |
| Region/Region | Text | ✅ Yes | Autocomplete | Greater Accra Region |

#### Data Categorization
```
ACCOUNT CREDENTIALS:
├─ Full Name
├─ Email Address
├─ Phone Number
├─ Password
└─ Confirm Password

ENTITY TYPE:
└─ Business or Individual

LOCATION:
├─ Country
└─ Region/Region

SYSTEM:
└─ Registration Initiated (timestamp)
```

#### Conditional Fields
- If "Business" selected → Show: "Company Name", "Tax ID"
- If "Individual" selected → Show: "National ID Number"

#### UI/UX Notes
- Password strength meter with real-time feedback
- Phone field: Country code auto-filled based on country selection
- "Business or Individual?" toggle for clarity
- Show business tax info requirements upfront

#### Validation Rules
- Phone: Must be valid format for selected country
- Email: Unique in system, normalized to lowercase
- Password: Must include uppercase, lowercase, number, special character

#### Next Action
- [ ] Click "Next: Identity Verification"
- [ ] Progress bar updates to 50%

---

### STEP 2: Identity & Legal Documents

**Purpose:** Verify identity and business legitimacy  
**Progress:** 50%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| National ID / Passport | File Upload | ✅ Yes | PDF, JPG, PNG, max 15MB | Front + back (2 uploads) |
| ID Number | Text | ✅ Yes | 8-15 characters | Ghana ID format |
| ID Expiry Date | Date | ✅ Yes | Future date | YYYY-MM-DD |
| Tax ID (for business) | Text | ❌ Optional | 8-12 characters | If business entity |
| Business License (for business) | File Upload | ❌ Optional | PDF, JPG, PNG, max 15MB | If business entity |
| Address Proof | File Upload | ✅ Yes | Utility bill or lease document | Recent (< 3 months) |

#### Data Categorization
```
IDENTITY VERIFICATION:
├─ National ID / Passport (file references)
├─ ID Number
├─ ID Expiry Date
├─ ID Verification Status (pending/verified/rejected)
└─ ID Verification Date (timestamp)

BUSINESS DOCUMENTS (conditional):
├─ Tax ID
├─ Business License (file reference)
├─ Business Verification Status
└─ Business Verification Date

ADDRESS VERIFICATION:
├─ Address Proof Document (file reference)
├─ Address Verification Status
└─ Address Verification Date

SYSTEM:
└─ Documents Uploaded (count)
```

#### File Upload Requirements
- **Formats:** PDF, JPG, PNG, TIFF
- **Max Size:** 15MB per file
- **Min Resolution:** 800x600px for images
- **Quality:** Clear, legible, full document visible
- **Storage:** AWS S3 with virus scanning

#### UI/UX Notes
- Drag-and-drop file upload
- Preview uploaded files
- Inline validation: "File too large" or "Invalid format"
- Show file size and format requirements clearly
- Progress indicator for each document

#### Validation Rules
- ID number format validates against country patterns
- Expiry date must be in future
- At least one address proof document required
- All images must pass quality checks (clarity, lighting)

#### Next Action
- [ ] Documents uploaded successfully
- [ ] Click "Next: Email Verification"
- [ ] Progress bar updates to 75%

---

### STEP 3: Email & Admin Verification

**Purpose:** Verify email and trigger admin review  
**Progress:** 75%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| OTP Code | Text (6-digit) | ✅ Yes | Exactly 6 digits | Auto-sent to email |

#### What Happens Behind the Scenes
- Email sent automatically to verified address
- Admin notification: "New seller application received"
- Admin review queue priority: Documents fully uploaded
- Seller account status: "Pending Admin Review"

#### Data Categorization
```
VERIFICATION:
├─ Email OTP Code (verified)
├─ OTP Verification Time (timestamp)
└─ Email Verified (true)

ADMIN WORKFLOW:
├─ Submitted to Admin Queue (timestamp)
├─ Admin Status: "Pending Review"
├─ Admin Notes (empty initially)
└─ Expected Review Time: 24-48 hours
```

#### UI/UX Notes
- Show countdown timer (60 seconds for resend)
- Display message: "Seller team will review your documents within 24-48 hours"
- Offer email/SMS status updates option
- Show "What happens next?" timeline

#### Timeline Displayed to Seller
```
Current: ✅ Email Verified
Next: ⏳ Admin Review (24-48 hours)
Then: ⏳ Account Approval
Finally: ✅ Start Listing Properties
```

#### Next Action
- [ ] OTP verified
- [ ] Click "View Submission Status"
- [ ] Progress bar updates to 100%

---

### STEP 4: Seller Agreement & Dashboard Access

**Purpose:** Accept terms and launch dashboard  
**Progress:** 100%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| Seller Agreement | Checkbox | ✅ Yes | Must be checked | Terms & conditions specific to sellers |
| Privacy Policy | Checkbox | ✅ Yes | Must be checked | Data usage agreement |
| Listing Standards | Checkbox | ✅ Yes | Must be checked | Content policy agreement |

#### Data Categorization
```
LEGAL AGREEMENTS:
├─ Seller Agreement Accepted (true/date)
├─ Privacy Policy Accepted (true/date)
├─ Listing Standards Accepted (true/date)
└─ Agreement Version (1.0)

ACCOUNT STATUS:
├─ Registration Complete: true
├─ Status: "Pending Admin Approval"
├─ Can List Properties: false (until approved)
└─ Seller Dashboard Access: true (preview mode)
```

#### Conditional Access
- Before Admin Approval:
  - ✅ View dashboard (read-only)
  - ✅ View survey requests
  - ❌ Create listings
  - ❌ Access survey request
  
- After Admin Approval:
  - ✅ Full dashboard access
  - ✅ Create listings
  - ✅ Request surveys

#### UI/UX Notes
- Each checkbox links to full document text
- Documents open in modal (not new tab)
- Clear all 3 must be checked to proceed
- After acceptance, show "Welcome" screen with next steps

#### Success Screen
```
✅ SELLER ACCOUNT SETUP COMPLETE

Welcome to ANYIGBA, Kofi!

Your seller application is pending review.

What to do now?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Admin Review Timeline: 24-48 hours
📧 We'll email you when approved
📍 Check your dashboard for status

Quick tips:
• Prepare property information
• Gather documents for listings
• Verify your contact information

[Go to Dashboard] [Learn About Listings]

In the meantime:
• Browse the platform
• Read seller guidelines
• Explore property categories
```

#### Stored Data in Database
```json
{
  "user_id": "SEL_001",
  "role": "seller",
  "profile": {
    "full_name": "Kofi Mensah",
    "email": "kofi@example.com",
    "phone": "+233 50 123 4567",
    "country": "Ghana",
    "region": "Greater Accra",
    "entity_type": "individual"
  },
  "identity": {
    "id_number": "GHA-12345678",
    "id_expiry": "2030-06-15",
    "id_document": "s3://bucket/sel_001/id_front.pdf",
    "address_proof": "s3://bucket/sel_001/address.pdf",
    "verification_status": "pending",
    "verified_at": null
  },
  "verification": {
    "email_verified": true,
    "email_verified_at": "2025-11-30T14:35:00Z"
  },
  "legal": {
    "seller_agreement_accepted": true,
    "privacy_accepted": true,
    "standards_accepted": true,
    "agreement_date": "2025-11-30T14:40:00Z"
  },
  "admin_review": {
    "status": "pending",
    "submitted_at": "2025-11-30T14:40:00Z",
    "reviewed_at": null,
    "approved_by": null
  },
  "account_status": "active",
  "seller_status": "pending_approval",
  "can_list_properties": false,
  "created_at": "2025-11-30T14:20:00Z"
}
```

---

## SURVEYOR REGISTRATION (4-Step)

### Surveyor Registration Flow
**Total Steps:** 4  
**Estimated Time:** 10-15 minutes  
**Created By:** Admin only (not self-signup)  
**Access After:** Email verification + credential verification

---

### STEP 1: Admin Creates Account (Admin-Facing)

**Purpose:** Admin sets up surveyor account  
**Progress:** (Admin side - not visible to surveyor)

#### Fields Admin Fills

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| First Name | Text | ✅ Yes | 2-50 characters | Samuel |
| Last Name | Text | ✅ Yes | 2-50 characters | Kusi |
| Email Address | Email | ✅ Yes | Valid, unique | samuel.kusi@example.com |
| Phone Number | Tel | ✅ Yes | Valid format | +233 50 234 5678 |
| License Number | Text | ✅ Yes | Unique identifier | SRV-2025-001 |
| License Type | Select | ✅ Yes | Dropdown selection | Professional Surveyor, Certified Surveyor |
| Professional Body | Select | ✅ Yes | Dropdown | Ghana Institution of Surveyors (GIS) |
| Region(s) of Service | Multi-Select | ✅ Yes | Max 5 regions | Accra, Kumasi, Tema, etc. |
| Years of Experience | Number | ❌ Optional | 0-60 years | 8 |

#### Admin Validation
- License number must be unique
- Email must not exist in system
- Professional body membership can be verified

#### Next: Admin Sends Invitation
- ✅ Email sent to surveyor with: "Complete Your Profile" link
- ✅ Unique setup token (24-hour expiration)
- ✅ Surveyor Status: "Awaiting Setup"

---

### STEP 1: Surveyor Receives Invitation Email

**Surveyor Experience - STEP 1: Set Password & Verify Email**

**Purpose:** Surveyor completes profile setup  
**Progress:** 33%

#### Fields Surveyor Fills

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| Pre-filled Full Name | Text (Display) | Read-only | N/A | Samuel Kusi |
| Pre-filled Email | Email (Display) | Read-only | N/A | samuel.kusi@example.com |
| Password | Password | ✅ Yes | Min 12 chars, mixed case, numbers, special | ••••••••• |
| Confirm Password | Password | ✅ Yes | Must match password | ••••••••• |
| Phone Number | Tel | ✅ Yes | Pre-filled, can edit | +233 50 234 5678 |

#### Data Categorization
```
ACCOUNT CREDENTIALS:
├─ Full Name (pre-filled by admin, read-only)
├─ Email (pre-filled by admin, read-only)
├─ Phone (pre-filled by admin, editable)
└─ Password (surveyor sets)

INVITATION:
├─ Invitation Token (already used)
└─ Setup Status: "Password Set"
```

#### UI/UX Notes
- Show greyed-out name and email (admin-provided)
- Allow phone number edit (in case admin entered wrong)
- Password strength meter required
- Clear instructions: "Set a secure password for your account"

#### Next Action
- [ ] Click "Next: Email Verification"
- [ ] Email sent with OTP
- [ ] Progress bar updates to 66%

---

### STEP 2: Email Verification (OTP)

**Purpose:** Verify email ownership  
**Progress:** 66%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| OTP Code | Text (6-digit) | ✅ Yes | Exactly 6 digits | Sent to samuel.kusi@example.com |

#### Data Categorization
```
VERIFICATION:
├─ Email Verified (true)
├─ Email Verified Date (timestamp)
└─ Verification Status: "Email Confirmed"
```

#### UI/UX Notes
- 6 separate input fields (auto-advance)
- 60-second countdown for resend
- Success message: "Email verified!"

#### Next Action
- [ ] OTP verified
- [ ] Click "Next: Professional Details"
- [ ] Progress bar updates to 100%

---

### STEP 3: Professional Details & Credentials

**Purpose:** Confirm and complete professional profile  
**Progress:** 100%

#### Fields to Collect

| Field Name | Type | Required | Validation | Notes |
|-----------|------|----------|-----------|-------|
| License Number | Text (Display) | Read-only | N/A | Pre-filled: SRV-2025-001 |
| License Type | Select (Display) | Read-only | N/A | Pre-filled: Professional Surveyor |
| Professional Body | Select (Display) | Read-only | N/A | Pre-filled: Ghana Institution of Surveyors |
| License Expiry Date | Date | ✅ Yes | Future date | 2027-06-30 |
| Professional Certificate | File Upload | ✅ Yes | PDF, JPG, max 15MB | Certificate copy |
| Years of Experience | Number | ✅ Yes | 1-60 | 8 |
| Specializations | Checkboxes | ❌ Optional | Max 5 | Land Surveying, Boundary Surveys, Site Plans, Settlement Plans |
| Service Regions | Multi-Select (Display) | Read-only | N/A | Pre-filled: Accra, Kumasi, Tema |
| Professional Bio | Textarea | ❌ Optional | Max 500 characters | Brief background |

#### Data Categorization
```
PROFESSIONAL IDENTITY:
├─ License Number (pre-filled, read-only)
├─ License Type (pre-filled, read-only)
├─ License Expiry Date
├─ Professional Body (pre-filled, read-only)
└─ License Verified: pending

CREDENTIALS:
├─ Professional Certificate (file reference)
├─ Certificate Upload Date (timestamp)
└─ Certificate Verified: pending

EXPERTISE:
├─ Years of Experience
├─ Specializations (array)
└─ Professional Bio

SERVICE AREA:
├─ Service Regions (pre-filled array)
└─ Available for Tasks: pending
```

#### File Upload
- **Format:** PDF, JPG, PNG
- **Max Size:** 15MB
- **Storage:** AWS S3 with virus scanning
- **Verification:** Admin reviews before activation

#### UI/UX Notes
- Show all admin-provided info as greyed-out/read-only
- Editable fields highlighted clearly
- Certificate upload with drag-and-drop
- Bio textarea with character counter (500 max)
- Specializations shown as checkboxes (pre-select if mentioned by admin)

#### Validation Rules
- License expiry must be future date
- Certificate file must be clear and legible
- Years of experience: valid number
- Bio: optional but recommended

#### Next Action
- [ ] All fields completed
- [ ] Click "Complete Profile"
- [ ] Confirmation email sent
- [ ] Status updated to: "Awaiting Admin Verification"

#### Stored Data in Database
```json
{
  "user_id": "SUR_001",
  "role": "surveyor",
  "profile": {
    "full_name": "Samuel Kusi",
    "email": "samuel.kusi@example.com",
    "phone": "+233 50 234 5678",
    "country": "Ghana"
  },
  "professional": {
    "license_number": "SRV-2025-001",
    "license_type": "Professional Surveyor",
    "license_expiry": "2027-06-30",
    "professional_body": "Ghana Institution of Surveyors",
    "certificate_file": "s3://bucket/sur_001/certificate.pdf",
    "years_experience": 8,
    "specializations": ["Land Surveying", "Boundary Surveys", "Site Plans"],
    "bio": "Certified surveyor with 8 years of experience..."
  },
  "verification": {
    "email_verified": true,
    "email_verified_at": "2025-11-30T14:50:00Z",
    "credentials_verified": false,
    "credentials_verified_at": null,
    "verified_by_admin": null
  },
  "service": {
    "regions": ["Accra", "Kumasi", "Tema"],
    "available_for_tasks": false
  },
  "account_status": "active",
  "surveyor_status": "awaiting_verification",
  "created_at": "2025-11-30T14:20:00Z",
  "created_by_admin": true
}
```

---

### STEP 4: Account Setup Complete

**Purpose:** Confirmation and next steps  
**Progress:** 100%

#### Success Screen

```
✅ SURVEYOR PROFILE SETUP COMPLETE

Welcome to ANYIGBA, Samuel!

Your professional profile is pending verification.

What happens next?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Admin Verification: 24-48 hours
📧 We'll email you when approved
📍 Check your dashboard for task assignments

Account Status:
• Email: ✅ Verified
• Credentials: ⏳ Under Review
• Task Assignment: ⏳ Pending Approval

Quick actions:
[View Dashboard] [View My Tasks]

FAQ:
• How do I complete survey forms?
• What documents should I upload?
• How do I track task progress?
```

#### System Automatically
- ✅ Admin notification sent: "New surveyor pending verification"
- ✅ Surveyor added to verification queue
- ✅ Dashboard access granted (read-only until verified)
- ✅ Email confirmation sent to surveyor

---

## FIELD VALIDATION RULES

### Universal Validation

#### Email Validation
- **Format:** Must be valid email format (RFC 5322)
- **Uniqueness:** Must not exist in system
- **Normalization:** Converted to lowercase
- **Verification:** Must confirm via OTP

#### Phone Validation
- **Format:** Valid for selected country
- **Example (Ghana):** +233 XX XXX XXXX
- **Regex:** `^\+[1-9]\d{1,14}$`
- **Storage:** Stored with country code

#### Password Validation
- **Minimum:** 12 characters
- **Character Types:** Uppercase, lowercase, number, special character
- **Blacklist:** Cannot contain part of email or name
- **History:** Cannot reuse last 3 passwords

#### Name Validation
- **Length:** 2-100 characters
- **Characters:** Letters, spaces, hyphens, apostrophes only
- **Format:** Remove extra spaces, capitalize properly

#### Date Validation
- **Format:** YYYY-MM-DD (ISO 8601)
- **Future Dates:** For expiry dates, must be in future
- **Past Dates:** For ID issue dates, must be in past

#### File Upload Validation
- **Formats:** PDF, JPG, PNG, TIFF
- **Max Size:** 15MB per file
- **Resolution:** Min 800x600px for images
- **Quality:** Must pass lossless compression check
- **Virus Scan:** Automatic scan before storage

### Role-Specific Validation

#### Buyer Specific
- Location selections: Valid from predefined list
- Budget range: Valid numeric range
- Timeline: Valid from predefined options

#### Seller Specific
- National ID: Valid format for country
- ID Expiry: Must be future date
- Tax ID: Valid format if business entity
- Address proof: Recent (< 3 months)

#### Surveyor Specific
- License Number: Unique in system
- License Expiry: Future date
- Experience: Valid number 1-60
- Specializations: Valid from predefined list

---

## DATA STORAGE & PRIVACY

### Data Stored Immediately
```
BUYER:
✅ Full name, email, phone, country
✅ Password (hashed with bcrypt)
✅ Email verification status
✅ Preferences

SELLER:
✅ Full name, email, phone, country, region
✅ Password (hashed with bcrypt)
✅ Entity type (business/individual)
✅ Identity documents (file references)
✅ Legal agreement dates

SURVEYOR:
✅ Full name, email, phone
✅ Password (hashed with bcrypt)
✅ Professional credentials
✅ License information
✅ Service regions
```

### Data Not Stored Initially (Progressive)
```
BUYER:
⏳ Purchase history (after purchase)
⏳ Saved properties (after first save)
⏳ Communication history

SELLER:
⏳ Listing data (after property created)
⏳ Survey requests (after requested)
⏳ Transaction history

SURVEYOR:
⏳ Task assignments (after assigned)
⏳ Completed surveys (after submitted)
⏳ Work history
```

### GDPR Compliance
- ✅ Data minimization: Only required data collected
- ✅ Purpose limitation: Data used only as stated
- ✅ Right to access: Export data in GDPR format
- ✅ Right to deletion: Delete account and associated data
- ✅ Consent: All agree to privacy policy
- ✅ Retention: Data deleted after 2 years of inactivity

### Security Measures
- **Passwords:** Bcrypt hashing with salt
- **Emails:** Encrypted in transit (TLS 1.3)
- **Documents:** Encrypted at rest (AES-256)
- **API:** HTTPS only, no HTTP
- **Sessions:** Secure cookies, HttpOnly, SameSite=Strict

---

## PROGRESSIVE ENHANCEMENT

### Post-Registration Data Collection

#### Buyer - Post-First Login
- Collect: "Tell us more about your preferences"
- Goal: Improve property recommendations
- Fields: Investment goals, must-have features

#### Seller - Post-Account Approval
- Collect: First property listing information
- Guide: Multi-step property form
- Goal: Get first property verified quickly

#### Surveyor - Post-First Task
- Collect: Feedback on task process
- Survey: "How was your experience?"
- Goal: Improve task workflow

### Educational Content During Registration
- **Tooltips:** Explain why data is needed
- **Links:** Guide to help documentation
- **Examples:** Show format requirements
- **Progress:** Visual indication of completion

### Error Recovery
- **Auto-Save:** Save progress every field change
- **Resume:** Allow users to resume incomplete registration
- **Session:** 24-hour session timeout for in-progress forms

---

**Next Steps:**
1. Implement field validation rules in frontend
2. Create API endpoints for each registration step
3. Set up email verification service
4. Build admin account creation interface
5. Test multi-step forms on mobile

**Document Version:** 1.0  
**Last Updated:** November 30, 2025  
**Status:** Ready for Development
