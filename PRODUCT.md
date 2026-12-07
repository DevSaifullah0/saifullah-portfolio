# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, all confirmed by the owner:

- Recruiters and hiring managers for React Native internships and junior Full Stack roles. They skim many candidates and need to see what Saifullah has built, how well, and how to reach him within a minute or two.
- Freelance clients looking for a developer to build a mobile app.
- Senior engineers and tech leads who want to judge project quality and technical depth.

## Product Purpose

The personal portfolio of Saifullah, a React Native Full Stack Developer and Computer Science student in Karachi, Pakistan. It exists to get him shortlisted, hired or commissioned. Success: a visitor understands what he builds end to end, opens a project, downloads an app or the resume, and contacts him.

## Positioning

He builds whole mobile apps end to end, app and backend, not isolated screens, and has worked on real products rather than tutorials. ESplit is an offline-first expense-sharing app he built solo as a full stack project (React Native, Supabase and PostgreSQL with Row Level Security and Edge Functions, SQLite sync, push notifications, 30 languages including right-to-left). ExCloth is a fashion e-commerce app with a customer side, an admin panel and a Supabase and PostgreSQL backend. PTCS is a bilingual (English and Urdu) transit app for Karachi's electric bus network.

## Operating Context

Visitors arrive from a CV, LinkedIn, an application or a client conversation, often on a phone, and decide quickly. The resume is a PDF that must be viewable in the browser and downloadable. Projects are proven through screenshots, feature lists, demo videos, GitHub links and downloadable APK builds where those exist.

## Capabilities and Constraints

- Stack in place: Next.js 16 (app router), React 19, Tailwind CSS v4, `motion`, Geist font via next/font. Deployed on Vercel.
- Pages: home, about, projects list, project detail (`/projects/[slug]`), resume, contact, 404. The PTCS case study (`PTCSCaseStudy.jsx`) is part of the redesign scope.
- Project data lives in `src/data/` (projects.js, ptcs.js, skills.js, site.js). Content is English.
- The owner's information must stay the same: every fact, title, project, skill, link and description keeps its meaning. The redesign changes how it looks and moves, not what it says.
- Contact facts: email saifullahshaikh634@gmail.com, GitHub DevSaifullah0, LinkedIn saifullah-507754372, Karachi, Pakistan. These must stay visible site-wide.
- Resume file is `public/resume/Saifullah-CV.pdf`; its filename must not change.
- Four projects in data: ESplit, PTCS, ExCloth, Villa. ESplit also has a downloadable APK.

## Brand Commitments

- The personal name "Saifullah" is the brand; there is no logo.
- Keep the existing portrait at `public/images/saifullah-hero.png`.
- Binding request from the owner: the portrait on the home page must be presented in a creative, memorable way, one that makes visitors want to praise it. It is a real photo of him; the treatment must not hide or distort him.
- Binding constraint from the owner: the UI must be custom and must not look AI-generated.
- Palette decision by the owner: the first palette (pitch green ground with ball red accents) was rejected. The chosen palette is midnight navy with amber, still dark.
- Rejected looks, all by the owner: neon cyan/violet gradients, glow, glassmorphism, corner brackets, gradient text and scan lines; and a clean light, conventional developer-portfolio look (rejected as too simple and boring, and the light theme was disliked). The owner wants more personality, and a dark presentation.

## Evidence on Hand

- ESplit: cover, 18 app screenshots, GitHub repository, APK download, in `public/projects/esplit`.
- ExCloth: cover and 30+ screenshots, GitHub, demo video, APK.
- Villa: cover and screenshots, GitHub, demo video, Expo build link.
- PTCS: cover, 25 screenshots, case-study data in `src/data/ptcs.js`; green, product-branded identity.
- Resume PDF and portrait photo.
- Absent, must not be invented: testimonials, client names, employers, metrics, download or user counts, awards, years of experience.

## Product Principles

1. Proof before claims: show real screens and real work; never fabricate numbers or endorsements.
2. A visitor can reach the resume and a way to contact Saifullah from any page without searching.
3. Honest about stage: he is a student and early-career developer; the work carries the weight.
4. Reads well on a phone first, since mobile is where the work itself runs.
5. Backend is shown as plainly as the interface: full stack means both.

## Accessibility & Inclusion

Readable contrast, visible keyboard focus, and reduced-motion respect. No product-specific standard beyond that was established.
