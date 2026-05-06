# Collect Story — Landing Page PRD

## Problem Statement
Build a modern, high-conversion bilingual (FR/EN) landing page for "Collect Story", a mobile media-tracking app (movies, series, anime, manga, comics). NOT streaming — pure tracking, analytics, and discovery. Dark premium cinematic UI inspired by Netflix/Apple/Spotify.

## Architecture
- Backend: FastAPI + MongoDB
- Frontend: React + TailwindCSS + shadcn/ui + framer-motion + lenis (smooth scroll) + sonner (toasts)
- No auth / no 3rd party integrations needed (beta signup just stores emails)

## Core Requirements (static)
- Bilingual FR/EN with language switcher (localStorage persistence)
- Dark-only cinematic UI: #0B0B0B bg, #1A1A1A cards, #E50914 red accent
- Typography: Outfit (headings), Inter (body)
- Sections: Hero, Social Proof, Features (Bento grid), Product Preview (real app screenshots in iPhone mockups with parallax), How It Works, Comparison Table, Benefits, CTA+Beta form, Footer
- CTAs link to App Store / Play Store
- Functional beta signup form → POST /api/beta/signup

## What's been implemented (v1 — 2025-12)
- Backend endpoints: POST /api/beta/signup, GET /api/beta/count (MongoDB-backed, idempotent by email)
- Full landing page with all 9 sections
- Framer Motion animations, Lenis smooth scroll
- Real app screenshots in iPhone mockups (5 screens)
- FR/EN context with localStorage persistence
- Sonner toast feedback on signup
- data-testid on all interactive elements

## Prioritized Backlog
- P1: Connect real App Store / Play Store links once the app ships
- P1: SEO meta tags (OpenGraph, Twitter cards), favicon
- P2: Analytics (PostHog already wired) — add event tracking on CTAs
- P2: Blog / changelog section
- P3: Localization beyond FR/EN (ES, JP)
