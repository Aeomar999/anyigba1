# ANYIGBA: Detailed Seller & Buyer Role Requirements & Flows
## Comprehensive Role Management & User Journey Documentation

**Version:** 2.0  
**Date:** December 15, 2025  
**Purpose:** Define detailed requirements and flows for seller and buyer roles

---

## Table of Contents
1. [Overview & Architecture](#overview--architecture)
2. [Buyer Role - Complete Requirements](#buyer-role---complete-requirements)
3. [Seller Role - Complete Requirements](#seller-role---complete-requirements)
4. [Role Transition Flows](#role-transition-flows)
5. [Database Schema](#database-schema)
6. [API Specifications](#api-specifications)
7. [User Journeys](#user-journeys)

---

## Overview & Architecture

### Role Management System

**Core Principle:**
Users start as **BUYER** (mandatory baseline role).
Users can optionally upgrade to **SELLER** while maintaining BUYER role.
Users cannot downgrade from SELLER without preserving BUYER.
Users cannot delete BUYER role.

**Role Hierarchy:**
```
┌─────────────────────────────────────┐
│         USER ACCOUNT                 │
├─────────────────────────────────────┤
│                                      │
│  ROLE 1: BUYER (Mandatory)          │
│  ├─ Can search properties           │
│  ├─ Can save properties              │
│  ├─ Can make inquiries              │
│  └─ Can manage saved searches       │
│                                      │
│  ROLE 2: SELLER (Optional)          │
│  ├─ Can list properties             │
│  ├─ Can upload documents            │
│  ├─ Can manage listings             │
│  └─ Can view other seller listings  │
│                                      │
│  ROLE 3: SURVEYOR (Admin-Only)      │
│  ├─ Can complete surveys            │
│  └─ Can verify properties           │
│                                      │
└─────────────────────────────────────┘
```

---

## BUYER ROLE - COMPLETE REQUIREMENTS

### Buyer Overview

**Definition:**
A buyer is a user searching for land or property to purchase. All users start as buyers.

**Primary Goal:**
Find, evaluate, and make inquiries about properties for purchase.

---

### Buyer Registration Flow

```
START
  ↓
[STEP 1] Create Account
├─ Full Name (required)
├─ Email Address (required)
├─ Phone Number (required)
├─ Password (required)
├─ Country (required)
└─ Terms & Conditions (required)
  ↓
[Email Verification]
├─ Send OTP to email
├─ Verify 6-digit code
└─ Mark email_verified = true
  ↓
[STEP 2] Profile Personalization (Optional)
├─ Preferred Locations (max 5)
├─ Property Type Interests
├─ Budget Range
├─ Investment Timeline
├─ Newsletter Subscription
└─ Marketing Preferences
  ↓
[Account Created Successfully]
├─ Role: BUYER
├─ Status: ACTIVE
└─ Dashboard Access: YES
  ↓
END
```

#### Buyer Registration Data Model

```json
{
  "user_id": "BUY_001",
  "role": ["buyer"],
  "profile": {
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone": "+233 50 123 4567",
    "country": "Ghana",
    "profile_image": null,
    "bio": ""
  },
  "verification": {
    "email_verified": true,
    "email_verified_at": "2025-12-15T10:00:00Z",
    "phone_verified": false,
    "phone_verified_at": null
  },
  "preferences": {
    "preferred_locations": ["Accra", "Tema"],
    "property_types": ["Residential", "Commercial"],
    "budget_range": "$100-200K",
    "investment_timeline": "6-12 months",
    "newsletter_subscribed": true,
    "marketing_emails_opted_in": false
  },
  "account_status": "active",
  "created_at": "2025-12-15T09:55:00Z",
  "updated_at": "2025-12-15T09:55:00Z"
}
```

---

### Buyer Core Features

#### 1. Property Search & Discovery

**Features:**
- Browse all active, verified, and published properties
- Filter by: location, property type, price range, size
- Save properties to personal collection
- Create saved searches with automatic alerts
- View property details: images, description, price, location, verification status

**Permissions:**
- ✅ View active listings
- ✅ View verified status of properties
- ✅ Access property details
- ❌ View seller information until making inquiry
- ❌ Access seller dashboard
- ❌ List properties

**Data Access:**
```sql
-- Buyer can see
SELECT * FROM property 
WHERE status = 'active' 
AND verification_status = 'verified'
AND deleted_at IS NULL

-- Buyer cannot see
- Seller dashboard
- Seller unpublished properties
- Other buyers' saved searches or inquiries
- Admin-only data
```

---

#### 2. Saved Properties Management

**Features:**
- Save properties for later review
- Organize saved properties (notes, ratings)
- View all saved properties with filters
- Remove properties from saved list
- Track property price changes
- Get notifications for price updates

**Data Model:**
```json
{
  "saved_property": {
    "id": "SAVED_001",
    "buyer_id": "BUY_001",
    "property_id": "PROP_001",
    "saved_at": "2025-12-15T10:30:00Z",
    "notes": "Great location, potential for development",
    "rating": 4,
    "price_at_save": 150000,
    "current_price": 150000,
    "price_changed": false,
    "alerts_enabled": true,
    "deleted_at": null
  }
}
```

---

#### 3. Saved Searches

**Features:**
- Create custom searches with multiple filters
- Save search queries for repeated use
- Receive daily/weekly alerts for new matches
- Modify saved search criteria anytime
- Delete saved searches

**Data Model:**
```json
{
  "saved_search": {
    "id": "SEARCH_001",
    "buyer_id": "BUY_001",
    "name": "Accra Residential $100-200K",
    "filters": {
      "locations": ["Accra"],
      "property_types": ["Residential"],
      "price_range": {
        "min": 100000,
        "max": 200000
      },
      "size_range": {
        "min": 0.5,
        "max": 10
      }
    },
    "alert_frequency": "daily",
    "active": true,
    "created_at": "2025-12-01T14:00:00Z",
    "last_alert_sent_at": "2025-12-15T08:00:00Z"
  }
}
```

---

#### 4. Property Inquiries

**Features:**
- Send inquiries/offers to property sellers
- Track inquiry status (pending, accepted, rejected)
- Receive responses from sellers
- Message back and forth with sellers
- Schedule property viewings

**Data Model:**
```json
{
  "buyer_inquiry": {
    "id": "INQ_001",
    "buyer_id": "BUY_001",
    "property_id": "PROP_001",
    "seller_id": "SEL_001",
    "inquiry_type": "general_inquiry", // or "offer"
    "message": "Interested in this property. Can you provide more details?",
    "status": "pending", // pending, accepted, rejected, closed
    "offered_price": null,
    "created_at": "2025-12-15T11:00:00Z",
    "updated_at": "2025-12-15T11:00:00Z"
  }
}
```

---

#### 5. Buyer Dashboard

**Features:**
- Overview of saved properties
- Recent property views and inquiries
- Saved search performance
- Budget tracking
- Personalized recommendations
- Market insights and trends

**Dashboard Metrics:**
- Properties saved (by location, type, budget)
- Active inquiries count
- Saved searches count
- Alert notifications
- Trending properties
- Market price trends
- Portfolio analysis

---

### Buyer Permissions Matrix

| Feature                    |Permission| Notes                           |
|----------------------------|----------|------------------------------------|
| Browse Active Properties   | ✅ Yes | All verified & published properties |
| Save Properties            | ✅ Yes |Personal saved list                  |
| Create Saved Searches      | ✅ Yes | Up to unlimited                     |
| Make Inquiries             | ✅ Yes | Contact sellers                     |
| View Seller Listings       | ✅ Yes | Only active/verified                |
| Access Buyer Dashboard     | ✅ Yes | View own data                       |
| Upload Documents           | ❌ No  | Not applicable                      |
| List Properties            | ❌ No  | Must upgrade to seller              |
| Access Seller Dashboard    | ❌ No  | Must upgrade to seller              |
| View Other Buyer Data      | ❌ No  | Privacy protected                   |
| Delete Other Properties    | ❌ No  | Cannot moderate                     |
| Approve Verifications      | ❌ No  | Admin-only                          |

---

## SELLER ROLE - COMPLETE REQUIREMENTS

### Seller Overview

**Definition:**
A seller is a user who owns or represents property and wants to list it for sale. Sellers always have buyer role active in parallel.

**Primary Goal:**
List properties, manage inquiries from buyers, and facilitate sales.

**Seller Types:**
1. **Direct Owner** - Owns the property directly
2. **Delegate/Agent** - Represents owner (requires delegation form)

---

### Seller Onboarding Flow

```
START (User is already BUYER)
  ↓
[User Initiates Seller Signup]
├─ Click "Become a Seller" button
├─ Show seller benefits & requirements
└─ Proceed to Step 1
  ↓
[STEP 1] Basic Seller Information
├─ Confirm full name
├─ Confirm email & phone
├─ Business/Individual selection
├─ Business name (if applicable)
├─ Country & Region
└─ Next Step
  ↓
[STEP 2] Identity Verification
├─ National ID/Passport (front + back)
├─ ID number & expiry date
├─ Address proof document
├─ Tax ID (if business)
├─ Business license (if business)
└─ Document upload & verification
  ↓
[STEP 3] Seller Type Classification
├─ Are you the direct owner? (YES/NO)
├─ If NO → Show delegation form
│   ├─ Owner's name & contact
│   ├─ Proof of delegation
│   └─ Power of attorney document
└─ If YES → Confirm ownership
  ↓
[STEP 4] Email Verification
├─ Send OTP to registered email
├─ Verify 6-digit code
└─ Mark seller email verified
  ↓
[STEP 5] Terms & Conditions
├─ Seller agreement (required)
├─ Privacy policy (required)
├─ Listing standards (required)
└─ All must be checked
  ↓
[Admin Review Period]
├─ Documents submitted to admin queue
├─ Admin reviews identity & documents
├─ Status: "Pending Approval"
├─ Timeline: 24-48 hours
└─ Notification sent to seller
  ↓
[Seller Account Created]
├─ Role: BUYER + SELLER
├─ Status: "ACTIVE (Pending Admin Approval)"
├─ Dashboard access: YES (preview mode)
├─ Can list properties: NO (until approved)
└─ Notification: "Waiting for approval"
  ↓
[Admin Approves → Seller Status: APPROVED]
├─ Email notification to seller
├─ Full seller dashboard access granted
└─ Can now list properties
  ↓
END
```

#### Seller Registration Data Model

```json
{
  "user_id": "SEL_001",
  "roles": ["buyer", "seller"],
  "profile": {
    "full_name": "Kofi Mensah",
    "email": "kofi@example.com",
    "phone": "+233 50 234 5678",
    "country": "Ghana",
    "region": "Greater Accra",
    "profile_image": null,
    "business_name": null,
    "entity_type": "individual" // or "business"
  },
  "identity": {
    "id_number": "GHA-12345678",
    "id_type": "national_id", // or "passport"
    "id_expiry": "2030-06-15",
    "id_document_front": "s3://bucket/id_front.pdf",
    "id_document_back": "s3://bucket/id_back.pdf",
    "tax_id": null,
    "tax_id_document": null,
    "address_proof": "s3://bucket/address.pdf",
    "verification_status": "pending" // pending, verified, rejected
  },
  "seller_info": {
    "seller_type": "owner", // owner or delegate
    "delegate_info": null, // populated if delegate
    "business_license": null
  },
  "verification": {
    "email_verified": true,
    "email_verified_at": "2025-12-15T13:00:00Z",
    "documents_verified": false,
    "documents_verified_at": null,
    "verified_by_admin": null
  },
  "seller_status": "pending_approval", // pending_approval, approved, suspended, rejected
  "can_list_properties": false,
  "account_status": "active",
  "created_at": "2025-12-15T12:00:00Z",
  "updated_at": "2025-12-15T12:00:00Z"
}
```

---

### Seller Core Features

#### 1. Property Management

**Features:**
- Create new property listings
- Upload property documents (land deeds, surveys, etc.)
- Define property details (location, size, price, features)
- Choose property type (Residential, Commercial, Mixed-Use, etc.)
- Manage property status (draft, pending, active, sold, delisted)
- Edit property information anytime
- Publish/unpublish properties

**Property Status Lifecycle:**
```
[DRAFT]
  ↓ (Submit for verification)
[PENDING VERIFICATION]
  ├─ Documents checked by admin
  ├─ Survey requested (if needed)
  └─ Timeline: 24-48 hours
  ↓ (All verified & approved)
[ACTIVE]
  ├─ Listed on marketplace
  ├─ Buyers can view & inquire
  └─ Can unpublish anytime
  ↓ (Seller marks as sold)
[SOLD]
  ├─ Removed from active listings
  └─ Archived for record-keeping
  ↓
[DELISTED]
  ├─ Removed by seller
  └─ Can be republished
```

**Property Data Model:**
```json
{
  "property": {
    "id": "PROP_001",
    "seller_id": "SEL_001",
    "property_type": "Residential Land", // enum
    "location": "Cantonments, Accra",
    "region": "Greater Accra",
    "address": "Plot 123, Cantonments Road",
    "latitude": 5.603,
    "longitude": -0.187,
    "size_acres": 2.5,
    "price": 250000,
    "description": "Beautiful 2.5-acre residential plot in prime Accra location",
    "features": [
      "Corner plot",
      "Good access road",
      "Gated community"
    ],
    "images": [
      "s3://bucket/image1.jpg",
      "s3://bucket/image2.jpg"
    ],
    "status": "active", // draft, pending, active, sold, delisted
    "verification_status": "verified", // pending, verified, rejected
    "documents": [
      {
        "type": "land_deed",
        "file_url": "s3://bucket/deed.pdf",
        "verified": true,
        "verified_at": "2025-12-14T10:00:00Z"
      }
    ],
    "survey_status": "completed", // pending, scheduled, completed
    "survey_id": "SUR_001",
    "survey_completion_date": "2025-12-10T14:00:00Z",
    "published_at": "2025-12-15T09:00:00Z",
    "views": 342,
    "inquiries": 8,
    "created_at": "2025-12-01T08:00:00Z",
    "updated_at": "2025-12-15T11:30:00Z",
    "deleted_at": null
  }
}
```

---

#### 2. Document Management

**Features:**
- Upload required property documents
- Track document verification status
- Resubmit rejected documents
- View required documents checklist
- Receive verification notifications

**Required Documents Per Property:**
```
LAND PROPERTY DOCUMENTS:
├─ Land Deed/Title (required)
├─ Survey Report (required)
├─ Location Map (required)
└─ Boundary Marks Proof (optional)

IMPROVED PROPERTY DOCUMENTS:
├─ Building Documents (required)
├─ Land Deed/Title (required)
├─ Building Plan Approval (required)
├─ Occupation Certificate (required)
├─ Survey Report (required)
└─ Building Insurance (optional)

BUSINESS DOCUMENTS (Seller):
├─ National ID or Passport (required)
├─ Tax Identification Number (optional)
├─ Business Registration (if applicable)
└─ Power of Attorney (if delegate)
```

**Document Status Tracking:**
```
Upload Document
  ↓
[PENDING VERIFICATION]
├─ Admin reviews
├─ Checks completeness
├─ Verifies authenticity
└─ Timeline: 24 hours
  ↓
[VERIFIED] or [REJECTED]
├─ If VERIFIED → Property can proceed
├─ If REJECTED → Seller gets notification
│   ├─ Reason for rejection
│   └─ Resubmit corrected version
└─ Timeline for resubmit: 48 hours
```

---

#### 3. Survey Request Management

**Features:**
- Request survey for property
- Schedule survey date/time
- Track survey status
- View completed survey report
- Survey must be completed before property goes active

**Survey Request Workflow:**
```
[Seller Lists Property]
  ↓
[Submit Survey Request]
├─ Property ID
├─ Preferred dates
└─ Contact information
  ↓
[Survey Assigned to Surveyor]
├─ Admin selects qualified surveyor
├─ Surveyor assigned
└─ Schedule confirmed
  ↓
[Survey Scheduled]
├─ Surveyor & seller confirm date
├─ Surveyor conducts field work
└─ Timeline: 3-7 days
  ↓
[Survey Completed]
├─ Surveyor submits report
├─ Report verified by admin
└─ Property status updated
  ↓
[Property Can Be Published]
├─ All documents verified
├─ Survey completed
└─ Property goes ACTIVE
```

---

#### 4. Inquiry Management

**Features:**
- View all inquiries received on properties
- Respond to buyer inquiries
- Track inquiry status
- Accept/reject offers
- Message with interested buyers
- Schedule viewings

**Inquiry Response Workflow:**
```
[Buyer Sends Inquiry]
  ↓
[Seller Receives Notification]
├─ Email notification
├─ Dashboard alert
└─ Inquiry appears in list
  ↓
[Seller Reviews]
├─ Buyer details
├─ Inquiry message/offer
└─ Interested? Yes/No
  ↓
[Seller Responds]
├─ Send message
├─ Accept/reject offer (if applicable)
├─ Propose viewing
└─ Request additional info
  ↓
[Ongoing Communication]
├─ Buyer responds
├─ Negotiate terms
├─ Schedule viewing
└─ Move toward transaction
  ↓
[Close Transaction]
├─ Mark as sold
├─ Property delisted
└─ Archive conversation
```

---

#### 5. Seller Dashboard

**Features:**
- Portfolio overview (active, pending, sold listings)
- Listing performance analytics
- Inquiry tracking and management
- Document verification status
- Revenue/sales tracking
- Buyer engagement metrics
- Market insights and benchmarks

**Dashboard Sections:**
1. **Quick Stats** - Active listings, inquiries, views, conversions
2. **Listing Performance** - Top performers, underperformers
3. **Engagement Timeline** - Views & inquiries over time
4. **Inquiry Management** - Pending inquiries, responses needed
5. **Document Status** - Verification progress per property
6. **Market Insights** - Pricing analysis, location performance
7. **Sales Pipeline** - Properties by stage (draft → sold)

---

### Seller Permissions Matrix

| Feature | Permission | Notes |
|---------|-----------|-------|
| Browse Properties (as buyer) | ✅ Yes | Same as buyer features |
| Create Listings | ✅ Yes | After approval |
| Upload Documents | ✅ Yes | Per property |
| Request Survey | ✅ Yes | Property-level request |
| Manage Listings | ✅ Yes | Edit, publish, unpublish |
| View Inquiries | ✅ Yes | All inquiries received |
| Respond to Inquiries | ✅ Yes | Message with buyers |
| Access Seller Dashboard | ✅ Yes | Full analytics & insights |
| View Other Seller Listings | ✅ Yes | Competitive intelligence |
| Delete Own Properties | ✅ Yes | Mark as delisted |
| Edit Property Details | ✅ Yes | Until verified |
| Approve Verifications | ❌ No | Admin-only |
| Verify Documents | ❌ No | Admin-only |
| Access Admin Panel | ❌ No | Unless admin role |
| View Other Sellers' Data | ❌ No | Privacy protected |
| Downgrade Role | ✅ Yes | Removes seller, keeps buyer |

---

## ROLE TRANSITION FLOWS

### Flow 1: Buyer to Seller Upgrade

```
User (BUYER) Views Account Settings
  ↓
[Sidebar] Select "Become a Seller"
  ↓
[Modal/Page] Show Benefits & Requirements
├─ Benefits:
│  ├─ Reach millions of buyers
│  ├─ Transparent analytics
│  ├─ Secure transactions
│  └─ Expert support
│
├─ Requirements:
│  ├─ Verified identity documents
│  ├─ Business registration (if applicable)
│  └─ 48-72 hour admin review
└─ [Start Process] button
  ↓
[Seller Onboarding Steps 1-5] (See above)
  ↓
[Confirmation Page]
├─ "Your seller application is under review"
├─ Timeline: 24-48 hours
└─ Notification: Email when approved
  ↓
[Admin Reviews & Approves]
  ↓
[Email to User]
├─ "Congratulations! You're now a seller"
├─ "Start listing your first property"
└─ [Go to Seller Dashboard] link
  ↓
[User Now Has Roles: BUYER + SELLER]
```

**Database Changes:**
```sql
UPDATE user_role
SET roles = ARRAY['buyer', 'seller']
WHERE user_id = 'BUY_001'
AND roles = ARRAY['buyer'];

INSERT INTO seller (user_id, ...)
VALUES ('BUY_001', ...);
```

---

### Flow 2: Seller Downgrade to Buyer Only

```
User (BUYER + SELLER) Views Account Settings
  ↓
[Roles Section] Shows "SELLER (Active)"
  ↓
[Manage Seller Role]
├─ [View Seller Profile]
├─ [Edit Seller Info]
└─ [Remove Seller Role] ⚠️
  ↓
[Warning Modal]
├─ "Remove Seller Role?"
├─ Warning:
│  ├─ "You will no longer be able to:"
│  ├─ "  - List new properties"
│  ├─ "  - Manage existing listings"
│  ├─ "  - Receive buyer inquiries"
│  └─ "  - Access seller dashboard"
├─ "Your properties will be:"
│  └─ "  - Unpublished (not deleted)"
├─ "You can upgrade back anytime"
└─ [Confirm] or [Cancel]
  ↓
[User Confirms Removal]
  ↓
[Seller Role Removal Process]
├─ Unpublish all active properties
├─ Archive all buyer inquiries
├─ Remove seller dashboard access
├─ Notify buyers of delisted properties
└─ Send confirmation email
  ↓
[User Now Has Role: BUYER ONLY]
├─ Buyer features still active
├─ Saved properties preserved
├─ Saved searches preserved
└─ Search/inquiry history kept
  ↓
[Confirmation Page]
├─ "Seller role removed successfully"
├─ "You still have your buyer account"
├─ "Upgrade back to seller anytime"
└─ Redirect to buyer dashboard
```

**Database Changes:**
```sql
UPDATE user_role
SET roles = ARRAY['buyer']
WHERE user_id = 'SEL_001'
AND roles = ARRAY['buyer', 'seller'];

UPDATE property
SET status = 'delisted', published_at = NULL
WHERE seller_id = 'SEL_001'
AND status = 'active';
```

---

### Flow 3: Seller Account Rejection

```
[Admin Reviews Seller Application]
  ↓
[Documents Don't Meet Requirements]
  ↓
[Admin Marks as REJECTED]
├─ Reason: "National ID image too blurry"
├─ Rejection details provided
└─ Time: 2025-12-15 14:00:00
  ↓
[Email Sent to Seller]
├─ Subject: "Seller Application - Action Required"
├─ "Your seller application was not approved"
├─ Reason: "National ID image too blurry"
├─ Action: "Resubmit corrected documents"
└─ Link: [Resubmit Documents]
  ↓
[Seller Status: PENDING_APPROVAL]
├─ Can still use buyer features
├─ Cannot list properties
├─ Can see "Resubmit Application" button
└─ 30-day window to resubmit
  ↓
[Seller Clicks Resubmit]
  ↓
[Returns to Identity Verification Step]
├─ Re-upload clearer ID image
├─ Update other documents if needed
└─ Submit again
  ↓
[Back to Admin Review Queue]
  ↓
[Admin Reviews Again & Approves]
  ↓
[Seller Account APPROVED]
└─ Full seller features unlocked
```

---

### Flow 4: Prevent Buyer Role Deletion

```
User Tries to Delete Account
  ↓
[Account Deletion Modal]
├─ "Delete your ANYIGBA account?"
├─ Warning: "This action cannot be undone"
└─ [Delete] or [Cancel]
  ↓
[System Validation]
├─ Check: roles array
├─ If roles CONTAINS 'buyer' ONLY
│  └─ Proceed with deletion
├─ If roles CONTAINS 'buyer' + 'seller'
│  └─ Block with message:
│     "You must remove seller role first"
│     "Seller role: [Remove Seller] button"
│
└─ If other roles present
   └─ Contact support
  ↓
[If Only BUYER Role]
  ↓
[Final Confirmation]
├─ "Delete all data including:"
├─ "  - Saved properties"
├─ "  - Saved searches"
├─ "  - Inquiry history"
├─ Type: "DELETE" to confirm
└─ [Delete Account]
  ↓
[Account Deleted from System]
├─ User cannot log in
├─ Email cannot be reused for 90 days
└─ Data archived for compliance
```

---

## DATABASE SCHEMA

### User & Role Tables

```sql
-- Core user table
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  profile_image_url TEXT,
  country VARCHAR(100),
  account_status VARCHAR(50) DEFAULT 'active', -- active, suspended, deleted
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);

-- User roles mapping
CREATE TABLE user_roles (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  role VARCHAR(50) NOT NULL, -- buyer, seller, surveyor, admin
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  removed_at TIMESTAMP,
  UNIQUE(user_id, role),
  CHECK (removed_at IS NULL OR removed_at > assigned_at)
);

-- Buyer profile
CREATE TABLE buyer (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
  preferred_locations TEXT[], -- array of location strings
  property_type_interests TEXT[], -- array of property types
  budget_range VARCHAR(50),
  investment_timeline VARCHAR(50),
  newsletter_subscribed BOOLEAN DEFAULT false,
  marketing_emails_opted_in BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seller profile
CREATE TABLE seller (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
  entity_type VARCHAR(50) NOT NULL, -- 'individual' or 'business'
  business_name VARCHAR(255),
  region VARCHAR(100),
  seller_type VARCHAR(50) NOT NULL, -- 'owner' or 'delegate'
  seller_status VARCHAR(50) DEFAULT 'pending_approval', 
  -- pending_approval, approved, suspended, rejected
  can_list_properties BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seller identity verification
CREATE TABLE seller_identity (
  id BIGSERIAL PRIMARY KEY,
  seller_id BIGINT NOT NULL UNIQUE REFERENCES seller(id),
  id_type VARCHAR(50) NOT NULL, -- 'national_id', 'passport'
  id_number VARCHAR(50) NOT NULL,
  id_expiry_date DATE NOT NULL,
  id_document_front_url TEXT NOT NULL,
  id_document_back_url TEXT NOT NULL,
  tax_id VARCHAR(50),
  tax_id_document_url TEXT,
  address_proof_url TEXT NOT NULL,
  verification_status VARCHAR(50) DEFAULT 'pending',
  -- pending, verified, rejected
  verification_date TIMESTAMP,
  verified_by_admin_id BIGINT REFERENCES users(id),
  rejection_reason TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seller delegation (if delegate)
CREATE TABLE seller_delegation (
  id BIGSERIAL PRIMARY KEY,
  seller_id BIGINT NOT NULL UNIQUE REFERENCES seller(id),
  owner_name VARCHAR(255) NOT NULL,
  owner_email VARCHAR(255),
  owner_phone VARCHAR(20),
  owner_contact_address TEXT,
  delegation_document_url TEXT NOT NULL,
  power_of_attorney_url TEXT NOT NULL,
  delegation_verified BOOLEAN DEFAULT false,
  verification_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### Saved Property & Search Tables

```sql
-- Buyer saved properties
CREATE TABLE saved_property (
  id BIGSERIAL PRIMARY KEY,
  buyer_id BIGINT NOT NULL REFERENCES buyer(id),
  property_id BIGINT NOT NULL REFERENCES property(id),
  notes TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  price_at_save DECIMAL(15,2),
  alerts_enabled BOOLEAN DEFAULT true,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP,
  UNIQUE(buyer_id, property_id)
);

-- Buyer saved searches
CREATE TABLE saved_search (
  id BIGSERIAL PRIMARY KEY,
  buyer_id BIGINT NOT NULL REFERENCES buyer(id),
  name VARCHAR(255) NOT NULL,
  filters JSONB NOT NULL, -- stores search criteria
  alert_frequency VARCHAR(50) DEFAULT 'daily', -- daily, weekly, never
  active BOOLEAN DEFAULT true,
  last_alert_sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);
```

---

### Property Tables

```sql
-- Property listings
CREATE TABLE property (
  id BIGSERIAL PRIMARY KEY,
  seller_id BIGINT NOT NULL REFERENCES seller(id),
  property_type VARCHAR(50) NOT NULL,
  location VARCHAR(100) NOT NULL,
  region VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  size_acres DECIMAL(10, 3) NOT NULL,
  price DECIMAL(15, 2) NOT NULL,
  description TEXT,
  features TEXT[],
  image_urls TEXT[],
  status VARCHAR(50) DEFAULT 'draft',
  -- draft, pending_verification, active, sold, delisted
  verification_status VARCHAR(50) DEFAULT 'pending',
  -- pending, verified, rejected
  survey_status VARCHAR(50) DEFAULT 'pending',
  -- pending, scheduled, completed
  survey_id BIGINT REFERENCES survey(id),
  published_at TIMESTAMP,
  views_count INTEGER DEFAULT 0,
  inquiries_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);

-- Property documents
CREATE TABLE property_document (
  id BIGSERIAL PRIMARY KEY,
  property_id BIGINT NOT NULL REFERENCES property(id),
  document_type VARCHAR(50) NOT NULL,
  -- land_deed, survey, building_plan, etc.
  file_url TEXT NOT NULL,
  file_name VARCHAR(255),
  file_size_bytes BIGINT,
  verification_status VARCHAR(50) DEFAULT 'pending',
  -- pending, verified, rejected
  verified_at TIMESTAMP,
  verified_by_admin_id BIGINT REFERENCES users(id),
  rejection_reason TEXT,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Property views tracking
CREATE TABLE property_view (
  id BIGSERIAL PRIMARY KEY,
  property_id BIGINT NOT NULL REFERENCES property(id),
  buyer_id BIGINT REFERENCES buyer(id),
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Buyer inquiries
CREATE TABLE buyer_inquiry (
  id BIGSERIAL PRIMARY KEY,
  buyer_id BIGINT NOT NULL REFERENCES buyer(id),
  property_id BIGINT NOT NULL REFERENCES property(id),
  seller_id BIGINT NOT NULL REFERENCES seller(id),
  inquiry_type VARCHAR(50) NOT NULL,
  -- general_inquiry, viewing_request, offer
  message TEXT,
  offered_price DECIMAL(15, 2),
  status VARCHAR(50) DEFAULT 'pending',
  -- pending, accepted, rejected, closed
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API SPECIFICATIONS

### Authentication Endpoints

```
POST /api/auth/register
- Register new user (always as BUYER)
- Request: email, password, full_name, phone, country
- Response: user_id, token, role='buyer'

POST /api/auth/login
- Login user
- Request: email, password
- Response: user_id, token, roles=['buyer'] or ['buyer', 'seller']

GET /api/auth/user
- Get current user profile
- Response: user data + all roles
```

---

### Buyer Endpoints

```
GET /api/buyer/properties
- List all active properties
- Query params: location, type, price_min, price_max, page, limit
- Response: property array with seller info hidden

POST /api/buyer/saved-properties
- Save property
- Request: property_id, notes, rating
- Response: saved_property

GET /api/buyer/saved-properties
- Get buyer's saved properties
- Query params: sort_by, filter
- Response: saved property array

POST /api/buyer/saved-searches
- Create saved search
- Request: name, filters, alert_frequency
- Response: saved_search

GET /api/buyer/saved-searches
- Get buyer's saved searches
- Response: saved search array

POST /api/buyer/inquiries
- Create inquiry/offer
- Request: property_id, inquiry_type, message, offered_price
- Response: buyer_inquiry

GET /api/buyer/inquiries
- Get buyer's inquiries
- Response: inquiry array with status

GET /api/buyer/dashboard
- Get buyer dashboard data
- Response: summary stats, charts data

GET /api/buyer/profile
- Get buyer profile
- Response: buyer profile + preferences
```

---

### Seller Endpoints

```
POST /api/seller/register
- Initiate seller upgrade
- Request: entity_type, business_name, region, seller_type
- Triggers onboarding flow

POST /api/seller/identity
- Submit identity documents
- Request: id_type, id_number, id_expiry, id_documents, tax_id, address_proof
- Response: submission confirmation

POST /api/seller/properties
- Create new property listing
- Request: property_type, location, address, size, price, description, images
- Response: property with status='draft'

PUT /api/seller/properties/{property_id}
- Update property details
- Request: (same as create, but property_id required)
- Response: updated property

POST /api/seller/properties/{property_id}/documents
- Upload property documents
- Request: document_type, file
- Response: property_document

GET /api/seller/properties
- Get seller's properties
- Query params: status, verification_status, page, limit
- Response: property array

POST /api/seller/properties/{property_id}/submit-verification
- Submit property for verification
- Request: property_id
- Response: verification status

POST /api/seller/properties/{property_id}/request-survey
- Request survey for property
- Request: property_id, preferred_dates
- Response: survey_request

GET /api/seller/inquiries
- Get inquiries for seller's properties
- Query params: property_id, status, page, limit
- Response: inquiry array

POST /api/seller/inquiries/{inquiry_id}/respond
- Respond to inquiry
- Request: message, status (accept/reject)
- Response: updated inquiry

GET /api/seller/dashboard
- Get seller dashboard data
- Response: summary stats, performance charts, inquiries

POST /api/seller/role/downgrade
- Remove seller role (downgrade to buyer)
- Request: confirmation
- Response: success, user now has role='buyer' only

GET /api/seller/profile
- Get seller profile
- Response: seller profile + identity info
```

---

## USER JOURNEYS

### Journey 1: New User → Buyer

```
┌─────────────────────────────────────┐
│ Landing Page                        │
│ [Sign Up] [Log In]                  │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Registration Page (3 Steps)         │
│                                      │
│ Step 1: Create Account              │
│ ├─ Email                            │
│ ├─ Password                         │
│ ├─ Full Name                        │
│ ├─ Phone                            │
│ └─ Country                          │
│                                      │
│ Step 2: Verify Email (OTP)          │
│ ├─ Send code to email               │
│ └─ Enter 6-digit code               │
│                                      │
│ Step 3: Preferences (Optional)      │
│ ├─ Preferred locations              │
│ ├─ Property types                   │
│ ├─ Budget range                     │
│ └─ Newsletter opt-in                │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Account Created!                    │
│ Role: BUYER                         │
│ [Go to Dashboard] [Browse Properties]
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Buyer Dashboard                     │
│                                      │
│ ├─ Browse Properties                │
│ ├─ Save Properties                  │
│ ├─ Create Saved Searches            │
│ ├─ Make Inquiries                   │
│ ├─ View Dashboard Stats             │
│ └─ Profile Settings                 │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Find Properties → Save → Inquire    │
└─────────────────────────────────────┘
```

---

### Journey 2: Buyer → Becomes Seller

```
┌─────────────────────────────────────┐
│ Buyer Dashboard                     │
│                                      │
│ [Profile] → [Account Settings]      │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Account Settings                    │
│                                      │
│ Roles:                              │
│ ├─ BUYER (Current) ✓               │
│ └─ [+ Become a Seller]              │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Seller Benefits Modal               │
│                                      │
│ "List Your Properties & Reach       │
│  Millions of Buyers"                │
│                                      │
│ ✓ Transparent Analytics             │
│ ✓ Secure Transactions               │
│ ✓ Expert Support                    │
│ ✓ Trusted Verification              │
│                                      │
│ [Start Selling] button              │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Seller Onboarding (5 Steps)         │
│                                      │
│ Step 1: Basic Info                  │
│ ├─ Confirm name                     │
│ ├─ Business/Individual              │
│ └─ Region                           │
│                                      │
│ Step 2: Identity Verification       │
│ ├─ National ID/Passport             │
│ ├─ Address Proof                    │
│ └─ Tax ID (if business)             │
│                                      │
│ Step 3: Seller Type                 │
│ ├─ Are you the owner?               │
│ └─ If no → Delegation form          │
│                                      │
│ Step 4: Email Verification          │
│ └─ OTP verification                 │
│                                      │
│ Step 5: Terms & Conditions          │
│ ├─ Seller agreement ✓               │
│ ├─ Privacy policy ✓                 │
│ └─ Listing standards ✓              │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Application Submitted               │
│                                      │
│ "Your seller application is under   │
│ review. We'll email you within      │
│ 24-48 hours."                       │
│                                      │
│ Status: PENDING_APPROVAL            │
│ Dashboard: Limited (preview mode)   │
│ Can List Properties: NO             │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ [Admin Review] (24-48 hours)        │
│                                      │
│ Documents checked                   │
│ Identity verified                   │
│ Status: APPROVED ✓                  │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Email: Seller Approved!             │
│                                      │
│ "Welcome to ANYIGBA Seller!         │
│ Start listing your first property"  │
│                                      │
│ [Go to Seller Dashboard]            │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Seller Dashboard                    │
│                                      │
│ Roles: BUYER + SELLER ✓             │
│                                      │
│ ├─ Create Property Listings         │
│ ├─ Upload Documents                 │
│ ├─ Request Surveys                  │
│ ├─ Manage Inquiries                 │
│ ├─ View Performance Analytics       │
│ └─ [List New Property] button       │
└─────────────────────────────────────┘
```

---

### Journey 3: Seller Downgrades to Buyer

```
┌─────────────────────────────────────┐
│ Seller Dashboard                    │
│                                      │
│ Roles:                              │
│ ├─ BUYER ✓                          │
│ └─ SELLER ✓ [Manage] [Remove]       │
│                                      │
│ [Remove Seller Role]                │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Confirmation Modal                  │
│                                      │
│ ⚠️ "Remove Seller Role?"            │
│                                      │
│ You will no longer be able to:      │
│ ├─ List properties                  │
│ ├─ Receive buyer inquiries          │
│ └─ Access seller dashboard          │
│                                      │
│ Your properties will be             │
│ unpublished but not deleted.        │
│                                      │
│ [Cancel] [Confirm Removal]          │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Processing...                       │
│                                      │
│ ├─ Unpublishing properties          │
│ ├─ Notifying interested buyers      │
│ ├─ Archiving inquiries              │
│ └─ Removing dashboard access        │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Seller Role Removed!                │
│                                      │
│ Role: BUYER ONLY                    │
│                                      │
│ Your buyer account is still active: │
│ ├─ Saved properties                 │
│ ├─ Saved searches                   │
│ └─ Inquiry history                  │
│                                      │
│ You can upgrade back to seller      │
│ anytime from Account Settings.      │
│                                      │
│ [Go to Buyer Dashboard]             │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ Buyer Dashboard (Normal View)       │
│                                      │
│ Roles: BUYER ✓                      │
│                                      │
│ ├─ Browse Properties                │
│ ├─ Saved Properties (intact)        │
│ ├─ Saved Searches (intact)          │
│ ├─ Make Inquiries                   │
│ └─ [Become a Seller] (available)    │
└─────────────────────────────────────┘
```

---

## SUMMARY

### Key Differences

| Aspect | Buyer | Seller |
|--------|-------|--------|
| **Default Role** | ✅ Yes (mandatory) | ❌ Optional upgrade |
| **Registration Steps** | 3 steps (quick) | 5 steps + admin approval |
| **Can Delete Role** | ❌ No (protected) | ✅ Yes (becomes buyer) |
| **Documents Required** | None | Identity + delegation (if applicable) |
| **Admin Approval** | Immediate | 24-48 hours |
| **Can List Properties** | ❌ No | ✅ Yes (after approval) |
| **Can Make Inquiries** | ✅ Yes | ✅ Yes (as buyer simultaneously) |
| **Dashboard Access** | Immediate | Limited → Full (after approval) |
| **Permissions Scope** | Search, save, inquire | List, manage, respond, upload |

### Implementation Priority

1. **Phase 1 (MVP):** Buyer registration + Seller upgrade + Basic permissions
2. **Phase 2:** Role downgrade + Document verification + Dashboard access control
3. **Phase 3:** Delegation forms + Advanced role features + Analytics

---

**Document Version:** 2.0  
**Last Updated:** December 15, 2025  
**Status:** Ready for Development
