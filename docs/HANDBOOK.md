# NOVARESEARCH AI — DEVELOPER HANDBOOK

## Goal

This handbook is the single source of truth for building NovaResearch AI.

The frontend/UI has already been completed and is frozen. No AI or developer should redesign or regenerate the interface. All future work must integrate with the existing UI.

The handbook is divided into implementation phases. Each phase includes:
* Objectives
* Architecture
* Workflows
* Algorithms
* Database requirements
* API design
* AI prompts for coding assistants
* Acceptance criteria

## Planned Chapters

1. Executive Summary
2. Product Vision
3. Functional Requirements
4. Non-Functional Requirements
5. System Architecture
6. Technology Stack
7. Folder Structure
8. Authentication
9. Database Design
10. Research Engine
11. Search Module
12. Website Queue
13. Crawler Architecture
14. AI Extraction Engine
15. Job Queue
16. Export System
17. Analytics
18. Admin Panel
19. Security
20. Deployment
21. Developer Rules
22. Future Roadmap

## Development Phases

### Phase 0 — Foundation
Objective: Prepare the backend without touching the frontend.
Deliverables:
* Backend project
* API server
* Environment configuration
* Firebase integration
* Authentication
* Project structure

### Phase 1 — Research Jobs
Objective: Allow users to create research jobs.
Workflow:
User enters research query → Create job → Save to Firestore → Return Job ID → Display job in dashboard

### Phase 2 — Search Module
Objective: Discover relevant websites from the user's query.
Workflow:
User Query → Search Provider → Website List → Queue

### Phase 3 — Crawler
Objective: Visit each discovered website.
Rules:
* Visit homepage.
* Try Contact.
* Try About.
* Try Team/Staff/Veterinarians pages.
* Do not crawl the entire site.
* Stop when relevant pages have been checked.

### Phase 4 — AI Extraction
Objective: Extract only:
* Company name
* Public email
* Doctor names
* Doctor roles

### Phase 5 — Results
Objective: Store and display structured data.
Features:
* Live updates
* Status indicators
* Progress
* Search
* Filters

### Phase 6 — Export
Deliver:
* CSV
* Excel
* JSON

### Phase 7 — Cloud Processing
Architecture:
Browser → Backend → Queue → Crawler → AI → Firestore
The crawler must continue running after the user closes the browser.

### Phase 8 — Admin Panel
Features:
* Job monitoring
* User management
* Logs
* Abuse detection
* System health
* Queue monitoring

## Core Algorithm
User submits query → Create job → Search for websites → Queue websites → Process one website → Extract page content → AI structures data → Save results → Update progress → Repeat until queue empty → Mark job complete

## Rule
The frontend is frozen.
No future prompt should regenerate, redesign, or replace the existing UI.
Every implementation prompt must instruct the AI to integrate functionality into the current codebase only.
