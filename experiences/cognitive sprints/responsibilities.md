# Responsibilities

## Project foundations
- Set up the ElevIQ repository from scratch, chose the stack (React + TypeScript + TanStack Query + Zod + Zustand on the frontend; Node.js + Express + TypeScript + Zod on the backend), and designed a scalable, easy-to-understand file structure.
- Wrote frontend and backend docs covering structure and technologies to make onboarding straightforward, and created rules for AI agents to follow the project's strict requirements.

## Authentication & security
- Designed HTTPS cookie-based, backend-session-controlled authentication and authorization, produced an architectural diagram, took the plan through a supervisor review cycle, and implemented it end to end with full typing.
- Completed OAuth login/signup flows, debugged invite-context loss on failed sign-in/sign-up, fixed invite expiry handling and revocation, and enforced owner-only control of sensitive organization resources.
- Built a backend security middleware to block direct API calls that could bypass organization/role permissions and escalate privileges.

## Product delivery
- Built the participant portal (quiz, resume, capability alignment, reports, resume save, accessible UI) and the admin console (dashboard, cohorts, cohort profiles, participants, role selection), then iterated on navigation, responsiveness, and consistent UI/button variants.
- Implemented cohorts, memberships, roles and departments, reports (per-report backgrounds, full-screen viewing, exports, capability signals), support tickets, invitations, calendar scheduling with RSVP, reference uploads, and a settings hub.
- Integrated the Mayamaya quiz SDK by reverse-engineering its JS-only code for React, then replaced it with a local scoring pipeline when the SDK could no longer be embedded.

## Multi-tenancy & organization model
- Designed and implemented the multi-organization model: scoped roles, admin invite/create/delete flows, jobcorp sub-organizations with distinct quiz and report flows, member role promotion/demotion, and view-only access for regular console users.
- Re-architected quiz results, pathways, reports, resumes, and capability signals from org+user scoped to user scoped, and replaced report categories with seven approved participant levels.

## AI systems
- Added a tool-calling AI chat assistant backed by live organization data (cohort members, role filters, knowledge-base search) and connected it to support connections and references with dynamic redirect buttons.
- Implemented AI-generated alignment pathways, resume parsing for skill extraction, capability-signal calculation, report metadata, and prompt/output-schema hardening so generated links are real and clickable.

## Leadership & collaboration
- Onboarded two developers with detailed walkthroughs and starter tasks, reviewed PRs manually for formatting and security issues, enforced pull requests with branch protection on main, and delegated or reassigned work against deadlines.
- Maintained tracking sheets for launch changes, updated the supervisor regularly, and answered client clarification requests with detailed guides and screenshots.

## Integrations, cloud & operations
- Replaced a proposed web-scraping approach with official CIP CSV datasets plus fuzzy matching and the O*NET API, pre-building the integration during the approval wait so only minor fixes were needed once the key arrived.
- Set up Dockerfiles, Azure deployment configuration and pipelines, GitHub Actions workflows, a separate test environment, and production deploys; diagnosed and cleaned stale MongoDB data with inspector and cleanup scripts.
- Wrote utility scripts for admin creation, org/user linking, database resets, and data extraction requested by the business.
