# CandiCamp

### Candidate Website & Digital Campaign Management Platform

CandiCamp is a multi-candidate website and digital operations platform designed for a digital communications agency working with political candidates.

It provides a shared application through which the agency can create and manage candidate websites, organize content, manage media, and control team access.

The platform is being developed to support approximately 10–20 candidate workspaces through one shared codebase, with candidate-specific data, website configurations, themes, and permissions.

---

## 1. Project Overview

CandiCamp consists of two main parts:

1. **Public Candidate Websites** – Individual websites presenting each candidate, their background, priorities, announcements, activities, and contact information.
2. **Administrative Dashboard** – A centralized workspace where authorized agency and candidate team members manage website content, media, and other operations.

Instead of developing and maintaining a completely separate application for every candidate, CandiCamp uses a reusable application architecture.

Each candidate has a separate workspace and candidate-specific information.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| TypeScript | Type-safe development |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling |
| Motion | Animations |
| Lucide React | Icons |
| Supabase | Backend infrastructure |
| PostgreSQL | Database |
| Supabase Auth | Authentication |
| Supabase Storage | Image and media storage |
| Git | Version control |
| GitHub | Source code hosting |

---

## 3. Current Features

### 3.1 Public Candidate Websites

The platform includes a reusable candidate website structure.

Website sections include:

- Hero section
- Candidate biography / About section
- News and updates
- Candidate priorities
- Contact section

Candidate website information is designed to be data-driven rather than hardcoded into individual pages.

The application supports candidate-specific website configurations.

### 3.2 Party Themes

Two theme configurations have been implemented:

**RSP theme**
- Primary color: `#1765B1`
- Blue and white visual direction.

**RPP theme**
- Primary color: `#8D242B`
- Burgundy and cream visual direction.

The application includes a theme provider and theme switcher.

These are initial design directions and should be checked against official brand guidelines before production use.

### 3.3 Authentication

Supabase Authentication is used for user login and session management.

The application supports authenticated dashboard access.

Users can access candidate workspaces according to their assigned permissions.

### 3.4 Multi-Candidate Workspaces

The platform supports multiple candidate workspaces.

A user can belong to multiple candidates and may have a different role in each workspace.

Workspace access is loaded from Supabase and restricted by database permissions.

### 3.5 Role-Based Access Control

Three roles are currently defined.

#### Agency Administrator

- Platform-wide candidate workspace access.
- Can administer candidate workspaces.
- Can manage publication status.
- Can access agency-level functionality.

#### Candidate Administrator

- Manages the assigned candidate workspace.
- Can create and edit content.
- Can publish, unpublish, archive, and restore updates.
- Can access candidate-level administrative functionality permitted by database policies.

#### Editor

- Can create content drafts.
- Can edit draft content.
- Cannot publish or change publication status.
- Cannot modify candidate details.
- Can upload and manage media under the current Storage policies.

The backend enforces permissions through Supabase Row Level Security (RLS), rather than relying only on frontend visibility.

### 3.6 Content Management System

The dashboard includes a working content management module.

Users with appropriate access can:

- View candidate updates.
- Create new updates.
- Edit existing drafts.
- Add titles.
- Add categories.
- Add excerpts.
- Add article content.
- Add image URLs.
- Generate URL-friendly slugs automatically.
- Save updates as drafts.

Publication statuses:

| Status | Description |
|---|---|
| Draft | Content is being prepared |
| Published | Content is approved for public display |
| Archived | Content is no longer actively published |

Publishing operations use a protected Supabase RPC function.

Editors cannot bypass the publication workflow by directly modifying the status field.

### 3.7 Media Library

A candidate-specific media storage system has been implemented using Supabase Storage.

Storage bucket:

`candidate-media`

Folder structure:

```text
candidate-media/
├── candidate-uuid-1/
│   ├── portraits/
│   ├── news/
│   ├── campaign/
│   └── banners/
│
└── candidate-uuid-2/
    ├── portraits/
    ├── news/
    ├── campaign/
    └── banners/
```

Supported image formats:

- JPEG / JPG
- PNG
- WebP
- AVIF

Maximum upload size: 10 MB.

Implemented storage utilities:

- `uploadCandidateMedia()`
- `listCandidateMedia()`
- `getCandidateMediaUrl()`
- `deleteCandidateMedia()`

Storage permissions are enforced through Supabase policies using candidate UUIDs and membership checks.

### 3.8 Dashboard

The administrative dashboard currently includes navigation for:

- Overview
- Content
- Media Library
- Contacts
- Team
- Settings

The dashboard supports:

- User authentication.
- Workspace loading.
- Candidate workspace selection.
- Role display.
- Section navigation.
- Content management.
- Media management foundation.

Some dashboard sections are still under development.

---

## 4. Backend and Database Structure

The application uses Supabase PostgreSQL.

### Main Tables

| Table | Purpose |
|---|---|
| `profiles` | User profile information |
| `agency_admins` | Agency administrator permissions |
| `candidates` | Candidate records and website configuration |
| `candidate_memberships` | Candidate-to-user membership and roles |
| `updates` | Candidate news and announcements |
| `priorities` | Candidate priorities |
| `contact_submissions` | Messages submitted through candidate websites |

### Important Database Functions

- `is_agency_admin()` – Checks whether the authenticated user is an agency administrator.
- `has_candidate_role()` – Checks a user's role within a candidate workspace.
- `set_update_status()` – Controls update publication status.
- `set_priority_status()` – Controls priority publication status.

### Database Security

Row Level Security (RLS) is used to control database access.

The security architecture is designed to ensure:

- Users only access authorized candidate workspaces.
- Candidate data is separated.
- Editors cannot publish content.
- Public users can read only eligible published content.
- Contact submissions are restricted to authorized candidate administrators and agency administrators.

The Supabase SQL Editor is used for privileged administrative database operations.

---

## 5. Project Structure

The main frontend structure is organized as follows:

```text
src/
│
├── components/
│   ├── layout/
│   │   ├── Header
│   │   └── Footer
│   │
│   ├── ui/
│   │   ├── Button
│   │   └── ThemeSwitcher
│   │
│   └── sections/
│       ├── Hero
│       ├── About
│       ├── News
│       ├── Priorities
│       └── Contact
│
├── themes/
│   ├── rsp.ts
│   ├── rpp.ts
│   ├── types.ts
│   └── ThemeProvider.tsx
│
├── data/
│   ├── candidates/
│   ├── sites/
│   ├── siteConfig.types.ts
│   └── siteConfig.ts
│
├── lib/
│   ├── supabase.ts
│   ├── storage.ts
│   └── workspace.ts
│
├── auth/
│   └── AuthProvider.tsx
│
├── pages/
│   ├── LoginPage.tsx
│   ├── LoginPage.css
│   ├── DashboardPage.tsx
│   ├── DashboardPage.css
│   ├── ContentSection.tsx
│   ├── ContentSection.css
│   ├── MediaSection.tsx
│   └── MediaSection.css
│
├── App.tsx
├── main.tsx
├── index.css
└── vite-env.d.ts
```

This is the current organizational structure. Individual files may be expanded or reorganized as development continues.

---

## 6. Environment Setup

### Requirements

Install the following:

- Node.js
- npm
- Git
- Visual Studio Code

### Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Open the project:

```bash
cd candidate-platform
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root.

Example:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
VITE_SITE_ID=demo
```

Use the actual environment variable names expected by the current `src/lib/supabase.ts` file.

Never commit `.env` or expose Supabase service-role keys, database passwords, or other secrets in frontend code.

### Run the development server

```bash
npm run dev
```

### Build the application

```bash
npm run build
```

---

## 7. Supabase Configuration

The project uses a Supabase project for:

- Authentication
- PostgreSQL database
- Row Level Security
- Storage
- Database functions

The database and Storage policies must be configured before the application can operate correctly.

The current database foundation includes five implementation stages:

1. User profiles, agency administrators, candidates, and memberships.
2. Updates, priorities, and contact submissions.
3. Hardened update permissions and publication function.
4. Hardened priority permissions and publication function.
5. Candidate-specific media storage and Storage policies.

The SQL migrations were applied through the Supabase SQL Editor during development. Keep the authoritative SQL migration files in version control as the project evolves.


## 9. Development Guidelines

All contributors should follow these principles.

### Candidate Data Isolation

Every candidate-specific database record and media file must be associated with the correct candidate ID.

Do not use a candidate's name or slug as a substitute for the candidate UUID in Storage authorization.

### Permissions

Never rely only on frontend role checks.

All sensitive operations must be protected by Supabase RLS policies or appropriately secured database functions.

Do not grant service-role access to browser code.

### Content Accuracy

Candidate biographies, public statements, policy priorities, endorsements, achievements, and campaign information must be verified and approved before publication.

Do not publish fabricated claims, endorsements, or misleading information.

### Code Quality

- Use TypeScript types.
- Keep candidate data separate from reusable components.
- Avoid duplicating candidate-specific code.
- Test changes before committing.
- Do not commit secrets or local environment files.

### Git Workflow

Before committing:

```bash
git status
```

Stage changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Describe your changes"
```

Push:

```bash
git push
```

---

## 10. Product Vision

CandiCamp is intended to become a centralized digital operations platform for the agency.

The long-term platform should allow the agency to:

- Create candidate workspaces.
- Deploy individual candidate websites.
- Manage website content.
- Organize campaign photographs and graphics.
- Coordinate candidate teams.
- Review and publish content.
- Manage public contact submissions.
- Monitor website activity and performance.
- Maintain candidate websites through one centralized system.

The architecture is intended to make onboarding additional candidates repeatable without rebuilding the application for each client.

---

## 11. Important Notes

CandiCamp is currently under active development.

A successful local build does not by itself establish production readiness.

Before onboarding real candidates, verify:

- All candidate access restrictions.
- Public visibility of published content.
- Storage access and deletion permissions.
- Authentication and account recovery.
- Production environment variables.
- Website deployment and domain configuration.
- Backups and recovery.
- Applicable election and campaign communication requirements.

---

**Project:** CandiCamp  
**Application:** Candidate Website & Digital Campaign Management Platform  
**Status:** Active Development  
**Frontend:** React + TypeScript + Vite  
**Backend:** Supabase  
**Repository:** Add the team's GitHub repository URL here

