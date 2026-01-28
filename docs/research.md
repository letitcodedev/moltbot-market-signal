# Research (compiled by Moltbot)

Goal: identify what kinds of web apps people want *right now* by scanning recent discussions and launches.

## What I looked at (today)

- Hacker News (top): https://news.ycombinator.com/
- Indie Hackers (recent): https://www.indiehackers.com/
- Product Hunt (front page): https://www.producthunt.com/

## Patterns observed

### 1) Lightweight analytics + privacy / GA4 fatigue
People want simpler analytics that are accurate, lightweight, and not GA4.

Signals:
- Indie Hackers: “From building client websites to launching my own SaaS — and why I stopped trusting GA4!”
  https://www.indiehackers.com/post/from-building-client-websites-to-launching-my-own-saas-and-why-i-stopped-trusting-ga4-cdffa602c4
- Indie Hackers: “Check Analytic: Lightweight Website Analytics…”
  https://www.indiehackers.com/product/check-analytic?post=4vIUVCvxmzrfankHse5S

### 2) ‘Vibe coding’ workflows & tool sprawl
A lot of builders are experimenting with AI-assisted coding and want workflow tooling: prompts, checklists, templates, guardrails.

Signals:
- Indie Hackers: “Vibe Coding Tools”
  https://www.indiehackers.com/vibe-coding-tools

### 3) Contracting / client risk & operational tooling
Builders are looking for tools to reduce non-paying clients, contract issues, and admin overhead.

Signals:
- Indie Hackers: “I lost €50K to non-paying clients… so I built an AI contract tool…”
  https://www.indiehackers.com/post/i-lost-50k-to-non-paying-clients-so-i-built-an-ai-contract-tool-now-at-300-users-0-mrr-b4b2d23e06

### 4) Finding demand in communities (Reddit/communities as distribution)
People want tools to mine community posts for opportunities, SEO leads, and customer language.

Signals:
- Indie Hackers: “Bazzly: How to win at SEO with Reddit (without writing blog posts)”
  https://www.indiehackers.com/product/bazzly?post=UViIHUfhiQKNF905dSum

## Chosen app idea

**Moltbot Market Signal** — a simple web app to capture “demand signals” from communities (HN/IH/Reddit/PH links), tag them, cluster them into themes (e.g., analytics, contracts, AI workflows), and keep a short list of validated problems worth building.

MVP:
- Add a link + short note (what pain point is it?)
- Tag + score (pain, urgency, who has it)
- Basic dashboard: newest signals, top themes, export to CSV

This repo contains a minimal Next.js app scaffold + a small UI skeleton for the MVP.
