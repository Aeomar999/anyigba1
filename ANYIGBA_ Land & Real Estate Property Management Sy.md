
# ANYIGBA: Land \& Real Estate Property Management System

## Comprehensive Requirements Documentation (Non-Blockchain Version)

**Version:** 2.0
**Date:** November 28, 2025
**Status:** Final (Blockchain Removed)

***

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Overview](#system-overview)
3. [Stakeholder Profiles](#stakeholder-profiles)
4. [Core Functional Requirements](#core-functional-requirements)
5. [Document Management System](#document-management-system)
6. [User Authentication \& Authorization](#user-authentication--authorization)
7. [Feature Requirements by Stakeholder](#feature-requirements-by-stakeholder)
8. [Non-Functional Requirements](#non-functional-requirements)
9. [System Architecture](#system-architecture)

***

## Executive Summary

ANYIGBA is a multi-stakeholder land and real estate property management platform designed to streamline property transactions, document management, and stakeholder collaboration in the real estate industry. The system serves four primary user types (Admins, Buyers, Sellers, Surveyors) with role-specific functionality while maintaining a unified ecosystem for secure, transparent property management.

### Key Objectives

- Provide secure document management and verification workflows
- Enable seamless collaboration between all real estate stakeholders
- Streamline property transactions and legal processes
- Ensure regulatory compliance and comprehensive audit trails
- Deliver intuitive user experiences for all stakeholders

***

## System Overview

### Platform Vision

ANYIGBA creates a trusted ecosystem where all property-related information—documents, titles, contracts, and transaction history—is stored securely with comprehensive audit trails, eliminating fraud risks and building confidence in real estate transactions.

### Core Value Propositions

1. **Document Management**: Secure storage with version control and audit trails
2. **Multi-Stakeholder Collaboration**: Unified platform for all real estate professionals
3. **Security \& Trust**: End-to-end encryption and comprehensive logging
4. **Transparency**: Complete transaction audit trails with admin oversight
5. **Efficiency**: Reduced transaction times and paperwork through automation

***

## Stakeholder Profiles

### 1. Admins

**Description:** System administrators managing users, properties, and workflows
**Primary Goals:**

- Manage user accounts and approvals
- Assign survey tasks to surveyors
- Monitor system analytics and activities
- Approve survey requests and property listings


### 2. Property Buyers

**Description:** Individuals browsing and requesting land purchases
**Primary Goals:**

- Browse verified land listings
- Filter and search properties
- Submit purchase requests (post-verification)
- View property details and documents


### 3. Property Sellers

**Description:** Individuals listing land for sale
**Primary Goals:**

- Get account verified by admin
- Manage land listings
- Request land surveys
- Track buyer interest and requests


### 4. Surveyors

**Description:** Professionals conducting land surveys
**Primary Goals:**

- Receive and complete survey assignments
- Upload survey reports, images, and plans
- Track task history and completion status
- Manage professional profile

***

## Core Functional Requirements

### F1: Secure User Registration \& Authentication

#### F1.1 Multi-Stakeholder Registration

- **Requirement:** System must support registration for four distinct stakeholder types
- **Specifications:**
    - Unique registration workflows per stakeholder type
    - Email verification with OTP (One-Time Password)
    - Admin approval required for Sellers and Surveyors
    - Required documentation upload based on stakeholder type
    - Self-service for Buyers (pre-verification browsing)


#### F1.2 Professional Credential Verification

- **Requirement:** Manual admin validation for professional users
- **Specifications:**
    - Document upload for license verification
    - Admin approval workflow with rejection reasons
    - Document expiration tracking
    - Verified professional badges


#### F1.3 Enhanced Authentication

- **Requirement:** Multi-factor authentication support
- **Specifications:**
    - Email OTP mandatory for registration
    - Future: Phone OTP support
    - Session timeout (15 minutes inactivity)
    - Device tracking for security


#### F1.4 Role-Based Access Control (RBAC)

- **Requirement:** Granular permission management
- **Specifications:**
    - Four distinct role types with unique permissions
    - Admin full access, others role-restricted
    - Audit logs for permission changes


### F2: Property Listing \& Management

#### F2.1 Property Information Management

- **Requirement:** Comprehensive property data storage
- **Specifications:**
    - Property types: Land, Residential, Commercial
    - Core attributes: Location, Size, Property ID, Address
    - Ownership history tracking
    - Property status: Draft, Pending Survey, Verified, Active, Sold
    - Media uploads: Photos (up to 20), Documents


#### F2.2 Property Search \& Filtering

- **Requirement:** Advanced search for buyers
- **Specifications:**
    - Multi-criteria search (location, size, price, status)
    - Pre-verification browsing available
    - Saved searches and alerts
    - Filter by verified status only


#### F2.3 Property Documentation

- **Requirement:** Centralized document repository
- **Specifications:**
    - Document types: ID proof, Survey reports, Site plans, Settlement plans
    - Version control and admin approval
    - Download restrictions by role
    - Organized by property and document type


### F3: Document Management System

#### F3.1 Document Upload \& Storage

- **Requirement:** Secure document handling
- **Specifications:**
    - Supported formats: PDF, JPEG, PNG (max 25MB)
    - Automatic virus scanning
    - Metadata capture (uploader, timestamp, type)
    - Admin approval workflow for critical documents


#### F3.2 Document Verification Workflow

- **Requirement:** Admin-managed document approval
- **Specifications:**
    - Pending/Approved/Rejected statuses
    - Admin review queue with priority sorting
    - Rejection reasons required
    - Email notifications to submitters
    - Document history and version tracking


#### F3.3 Document Access Control

- **Requirement:** Role-based document visibility
- **Specifications:**
    - Buyers: View approved documents only
    - Sellers: Manage own documents
    - Surveyors: Upload survey documents
    - Admins: Full access and management
    - Download audit trails


#### F3.4 Document Audit Trail

- **Requirement:** Complete document activity tracking
- **Specifications:**
    - View/download timestamps
    - User attribution for all actions
    - Exportable audit reports
    - Admin-only access to full logs


### F4: Task \& Workflow Management

#### F4.1 Survey Task Assignment

- **Requirement:** Admin assigns survey tasks to surveyors
- **Specifications:**
    - Task creation from seller survey requests
    - Surveyor assignment (single or multiple)
    - Task status: Assigned, In Progress, Completed, Archived
    - Due date tracking and notifications


#### F4.2 Multi-Step Survey Forms

- **Requirement:** Structured surveyor data entry
- **Specifications:**
    - 4-step wizard: Property Info → Measurements → Documents → Review
    - Auto-save progress
    - Required field validation
    - Image upload (3-10 photos minimum)


#### F4.3 Notifications System

- **Requirement:** Real-time stakeholder communication
- **Specifications:**
    - Email and in-app notifications
    - Task assignment alerts
    - Approval status updates
    - Custom notification preferences


### F5: Communication \& Reporting

#### F5.1 In-Platform Messaging

- **Requirement:** Secure stakeholder communication
- **Specifications:**
    - Direct messaging between roles
    - Threaded conversations
    - File attachment support
    - Message read receipts


#### F5.2 Admin Analytics Dashboard

- **Requirement:** System monitoring and reporting
- **Specifications:**
    - User growth metrics
    - Property listing statistics
    - Task completion rates
    - Pending approval queues

***

## User Authentication \& Authorization

### Registration Process by Stakeholder

#### Admin Registration

- Predefined credentials (admin@anyigba.com)
- No self-registration
- Full system access upon login


#### Buyer Registration

- Self-service signup
- Email verification only
- Pre-verification browsing access
- Post-verification full access


#### Seller Registration

- Self-service signup
- Email verification
- Admin approval required (24-48 hours)
- Document upload mandatory


#### Surveyor Registration

- Admin creates account
- Email verification link sent
- Admin credential verification
- Task access upon approval


### Session Management

- 12-hour maximum session
- 15-minute inactivity timeout
- 3-device simultaneous login limit
- Geographic login alerts

***

## Feature Requirements by Stakeholder

### Admin-Specific Features (A-SF)

| Req ID | Feature | Description |
| :-- | :-- | :-- |
| A-SF-1 | User Management | View, approve, reject user accounts |
| A-SF-2 | Seller Approval | Review seller applications and documents |
| A-SF-3 | Surveyor Management | Create surveyor accounts and verify credentials |
| A-SF-4 | Task Assignment | Assign survey tasks to available surveyors |
| A-SF-5 | Document Review | Approve/reject uploaded documents |
| A-SF-6 | Analytics Dashboard | Monitor system usage and activities |
| A-SF-7 | Property Oversight | Review all property listings |
| A-SF-8 | Notification Center | View all system notifications |

### Buyer-Specific Features (B-SF)

| Req ID | Feature | Description |
| :-- | :-- | :-- |
| B-SF-1 | Property Search | Filter listings by location, size, price |
| B-SF-2 | Pre-Verification Browse | View verified properties without account |
| B-SF-3 | Property Details | View photos, documents, verification status |
| B-SF-4 | Saved Searches | Store search preferences and alerts |
| B-SF-5 | Newsletter Signup | Subscribe for new listing notifications |
| B-SF-6 | Purchase Request | Submit interest (post-verification) |

### Seller-Specific Features (S-SF)

| Req ID | Feature | Description |
| :-- | :-- | :-- |
| S-SF-1 | Account Verification | Submit documents for admin approval |
| S-SF-2 | Land Listing Management | Create, edit, archive property listings |
| S-SF-3 | Survey Request | Request land survey from admin |
| S-SF-4 | Document Upload | Upload property documents for approval |
| S-SF-5 | Dashboard Analytics | View listing performance |
| S-SF-6 | Buyer Notifications | Receive purchase interest alerts |

### Surveyor-Specific Features (Su-SF)

| Req ID | Feature | Description |
| :-- | :-- | :-- |
| Su-SF-1 | Task Notifications | Receive new survey assignments |
| Su-SF-2 | Multi-Step Survey Form | Complete structured survey process |
| Su-SF-3 | Document Upload | Upload images, site plans, settlement plans |
| Su-SF-4 | Task Archive | View completed task history |
| Su-SF-5 | Profile Management | Update professional information |


***

## Non-Functional Requirements

### NFR1: Performance

- Response time: < 2 seconds (95th percentile)
- Concurrent users: 5,000+
- File upload: < 30 seconds for 25MB files


### NFR2: Security

- Data encryption: AES-256 at rest, TLS 1.3 in transit
- OWASP Top 10 compliance
- Regular security audits
- GDPR/CCPA compliance


### NFR3: Availability

- Uptime: 99.9%
- RTO: 4 hours, RPO: 1 hour
- Multi-region database replication


### NFR4: Usability

- Mobile-responsive design
- WCAG 2.1 AA accessibility
- Multi-language support (English primary)

***

## System Architecture

```
┌─────────────────────┐    ┌─────────────────────┐
│   CLIENT LAYER      │    │    API LAYER        │
│ ┌─────────────────┐ │    │ ┌─────────────────┐ │
│ │ Web App (React) │ │    │ │ API Gateway      │ │
│ │ Mobile (React   │ │    │ │ (Auth, Rate Limit)│ │
│ │ Native/PWA)     │ │    │ └─────────────────┘ │
│ └─────────────────┘ │    └─────────────────────┘
                                  │
                                  │
                       ┌─────────────────────┐
                       │ BUSINESS LOGIC      │
                       │ ┌─────────────────┐ │
                       │ │ Services Layer  │ │
                       │ │ (Users, Props,  │ │
                       │ │  Tasks, Docs)   │ │
                       │ └─────────────────┘ │
                       └─────────────────────┘
                                  │
                       ┌─────────────────────┐
                       │    DATA LAYER       │
                       │ ┌─────────────────┐ │
                       │ │ PostgreSQL      │ │
                       │ │ ┌─────────────┐ │ │
                       │ │ │ Redis Cache │ │ │
                       │ │ └─────────────┘ │ │
                       │ │ AWS S3 (Docs)  │ │
                       │ └─────────────────┘ │
                       └─────────────────────┘
```


### Technology Stack

| Layer | Technology |
| :-- | :-- |
| Frontend | React 18+, Tailwind CSS |
| Backend | Node.js/Express or Python/FastAPI |
| Database | PostgreSQL 15+ |
| Cache | Redis 7+ |
| Storage | AWS S3 |
| Auth | JWT + Email OTP |
| DevOps | Docker, Kubernetes |


***

## Implementation Roadmap

### Phase 1: MVP (0-3 Weeks) - **Target: Dec 30, 2025**

- Admin authentication and dashboard
- Buyer pre-verification browsing
- Seller registration and approval workflow
- Basic surveyor task system
- Property listing and search


### Phase 2: Core Features (3-6 Weeks)

- Multi-step survey forms
- Document management and approval
- Notifications system
- Analytics dashboard

***

## Success Metrics

### Year 1 Targets

- 50,000 registered users
- 5,000 verified properties
- 2,000 completed surveys
- 99.9% uptime
- <2s average response time

***

**Document Status:** Complete and Ready for Development
**Next Steps:** Technical architecture refinement, development sprint planning
**Key Change:** All blockchain features replaced with admin-managed document workflows[^1][^2]

<div align="center">⁂</div>

[^1]: mvp_anyigba-v1.pdf

[^2]: Print.pdf
