# Responsibilities

## Frontend foundations
- Created the frontend repo, integrated white-label Medicoed code, added `BASE_URL`, and connected signup/login endpoints so authentication worked end to end.
- Refactored the frontend file architecture for scalability, integrated and restyled the dashboard, pricing, case studies, community, terms, and privacy pages, and made layouts responsive.
- Standardized typography, spacing, and UI behavior across the site (title weight/size, profile icon after login, collapsible chat history, consistent dropdowns and tooltips).

## Authentication & user flows
- Built login/signup modals with automatic prompts on protected routes, implemented logout, added organization code at signup, and completed Google OAuth sign-in.
- Designed OTP generation with a 10-minute expiry, stored and cleared OTP records after sending, and set up an SMTP server plus reusable email-sending functions.
- Fixed the login API flaw that trusted client-side local storage, hardened dashboard API responses, and cleaned stale state on logout.

## Prasha
- Fixed mentor visibility of verified applicants and enforced enrollment only when payment and mentor acceptance conditions were both met.
- Rebuilt the course completion and certificate flow, including university logos and IDs, a redesigned certificate template, and invoices/plan gating.
- Reimplemented the research room chat and file-sharing system from scratch, added real-time updates, file upload/view/download/search, and LiveKit video with screen sharing.
- Delivered the waitlist feature with organization-controlled publication, document uploads, enrollment emails, org invites with many-to-many relationships, and cohort/program deletion.

## Medicoed OPD simulation
- Built the full case-study flow — country selection, history taking, physical examination, laboratory tests, investigations, final/differential diagnosis, prescriptions, handover/follow-up, and summary — with step status tracking and resume support.
- Added metadata tagging of every user action (time taken, action type, sequence number) as the basis for capability signals and scoring.
- Replaced keyword-heuristic scoring with semantic similarity and LLM evaluation, built the report backend that combines scores, steps, and metadata into a stored JSON report, and displayed it in a readable frontend.
- Created the interactive tutorial with directional tooltips, tracked seen tutorials in local storage, added recent cases and attempt history, and made the flow responsive across laptop, tablet, and phone.

## AI & RAG
- Planned DBMCI's Intelligent Revision Engine, researched specialized-model decomposition over pure LLM calls, and built a RAG pipeline parsing 100+ page PDFs into markdown with semantic chunking and typed metadata.
- Implemented the end-to-end AI chat with session storage, tool calling, LLM reranking, RAG retrieval, and source citations.
- Added content-hash deduplication, DOM/markdown parsing safeguards, and parallelized OCR processing.
- Solved AI case convergence by sampling random diagnoses from the available options, and switched models when the original medical model became restricted during deployment.

## Payments & monetization
- Integrated Stripe, then replaced it with a full PayU implementation including checkout and payment pages built to verification requirements.
- Built an encrypted coupon system with plan expiries, influencer attribution, an admin panel, plan-based content gating, and utility scripts for granting elite access.
- Sent payment success/failure emails and diagnosed spam delivery by setting up DKIM.

## Cloud & DevOps
- Gained GCP access, wrote optimized Dockerfiles (~24MB) for Prasha frontend/backend, and deployed both products with separated frontend/backend services.
- Implemented GitHub Actions CI/CD with least-privilege GCP service accounts and secrets, separated test and production environments, and cleaned the artifact registry to reduce cost.
- Fixed production incidents including CORS failures, service-unavailable errors, email-sending bugs, and a mistaken colleague push, using git and targeted debugging.

## Mobile & leadership
- Researched mobile approaches and documented pros/cons before Capacitor was chosen, then ported both products and fixed viewport, iPhone notch, and iPad landscape issues.
- Guided a new teammate through code reviews, git recovery, and task assignment, restructured repos as a single source of truth, and wrote technical/feature documentation and growth ideas for the startup.
