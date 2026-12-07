<div align="center">

<img src="assets/dhee-logo.png" alt="DHEE Studio" width="56" height="56" />

# DHEE · Medical Devices & Clinical Hardware

**A luminous, white-aesthetic industry landing page for DHEE Studio — tailored for medical device, surgical robotics, optical imaging, and diagnostic hardware manufacturers.**

[![Vertical](https://img.shields.io/badge/Vertical-Medical_Devices_%26_Clinical_Hardware-2056FF?style=for-the-badge)](#page-architecture)
[![Design Model](https://img.shields.io/badge/Designed_with-Juice--1_(27B)-FF6812?style=for-the-badge)](https://tryjuice.ai)
[![Design System](https://img.shields.io/badge/Aesthetic-Swiss_Clinical_White-0B1220?style=for-the-badge)](#visual-system)
[![Runtime](https://img.shields.io/badge/Build-Zero_Dependency_Static-0D9488?style=for-the-badge)](#quick-start)
[![CI Checks](https://github.com/dheeai/medtech-landing-page/actions/workflows/verify.yml/badge.svg)](https://github.com/dheeai/medtech-landing-page/actions/workflows/verify.yml)

<br />

<img src="docs/preview.png" alt="DHEE Studio — Medical Devices & Clinical Hardware hero preview" width="840" />

</div>

---

## Overview

Complex medical hardware is rarely bought on a single demo. Hospital buying committees, surgeons, clinical directors, and biomedical engineers evaluate workflows online long before speaking with an applications specialist.

This standalone landing page adapts DHEE's industry storytelling structure to **Medical Devices & Clinical Hardware** — showing how short, reviewed product films bridge initial enquiry and technical evaluation while respecting strict FDA and EU MDR boundaries around Instructions for Use (IFU/eIFU) and clinical evidence.

---

## Page Architecture

| Section | Purpose | Interactive Capability |
| :--- | :--- | :--- |
| **01 · Cinema-Led Hero** | Positions DHEE for clinical hardware teams with a daylight macro device frame | Anchor jump to sample walkthrough & direct booking CTA |
| **02 · The Bridge & Regulatory Clarity** | Frames `Interest → Understanding → Continuation` alongside FDA / EU MDR eIFU boundaries | Scroll-choreographed typographic reveal |
| **03 · Follow the Workflow** | Three-stage device narrative (`Clinical setup & prep`, `Inside the device`, `Clinical handoff & next check`) | Interactive chapter tabs with focus dimming & curtain reveals |
| **04 · Sample Concept Film** | 00:45 narrated concept film screening stage with honest illustrative disclosure | Play/pause preview timer, progress scrubbing, & expandable transcript |
| **05 · Before & After First Reply** | Contrasts a generic holding email with a tailored, reviewed visual bridge | Interactive buyer-question tabs (`Clinical workflow fit`, `How the system works`, `Biomed & staff orientation`) |
| **06 · Reusable Story Library** | Four modular formats (`Product overview`, `Workflow walkthrough`, `Feature explainer`, `Staff orientation`) | Responsive editorial gallery with local daylight photography |
| **07 · DHEE Managed Production** | Five-stage studio pipeline from source brief through clinical claims QA and cutdown delivery | Ruled horizontal production strip |
| **08 · Compliance & Production FAQs** | Five concise answers on eIFU boundaries, CAD/reference accuracy, reuse, and studio workflow | Accessible accordion triggers (`aria-expanded`) |
| **09 · Closing CTA & Wordmark Footer** | Direct booking & email links with oversized DHEE brand wordmark and regulatory disclosure | Scroll-linked wordmark reveal |

---

## Built With

| Layer | Tool / Model | Role |
| :--- | :--- | :--- |
| **Visual Design & Photography** | **[Juice-1](https://tryjuice.ai)** (27B design taste model via Streamable HTTP MCP) | Generated the white-aesthetic Swiss-clinical layout, typography rhythm, interactive controls, and 9 daylight medical-hardware photographs |
| **Agent Orchestration & QA** | **Google Antigravity** (custom `juice` plugin + browser verification) | Authored the vertical brief from DHEE's existing industry pages, wired DHEE's official logo and booking/email CTAs, bundled all assets locally, fixed scroll-reveal & link issues, and verified in a live browser |
| **Static Delivery & CI** | **Vanilla HTML5 / CSS3 / JS** + **GitHub Actions** | Zero-dependency standalone delivery with automated HTML, JS syntax, asset, and link verification (`scripts/verify.mjs`) and GitHub Pages deployment |

---

## Visual System

* **Canvas & Surfaces:** Pure daylight white (`#FFFFFF`) paired with surgical alabaster (`#F7F8FA`, `#F1F5F9`) and crisp 1px hairlines (`#E2E8F0`).
* **Typography & Hierarchy:** `Plus Jakarta Sans` for display and body copy, with `IBM Plex Mono` reserved for clinical indices, eyebrows, and film timecodes.
* **Accents:** Deep obsidian ink (`#0B1220`), clean slate body (`#475569`), and precision cobalt (`#2056FF`) for primary actions and active states.
* **Self-Contained Assets:** All brand marks and 9 clinical hardware photographs are bundled locally under `assets/` with zero external runtime dependencies beyond Google Fonts.

---

## Repository Structure

```text
.
├── index.html                        # Standalone semantic HTML, CSS, and vanilla JS
├── assets/
│   ├── dhee-logo.png                 # Official DHEE brand mark (RGBA)
│   └── images/                       # 9 bundled daylight clinical hardware photographs
├── docs/
│   └── preview.png                   # Rendered hero preview screenshot
├── scripts/
│   └── verify.mjs                    # Zero-dependency HTML, JS, asset, and link validator
├── .github/workflows/
│   ├── verify.yml                    # Automated CI checks on push & pull requests
│   └── pages.yml                     # Ready-to-enable GitHub Pages deployment
└── package.json                      # Local dev server & validation scripts
```

---

## Quick Start

```sh
# 1. Run all static HTML, JS syntax, asset, and link checks
npm run check

# 2. Serve locally on http://127.0.0.1:8765
npm run dev
```

No build step or third-party `npm install` is required — the site ships as clean, zero-dependency static HTML ready for GitHub Pages, Cloudflare Pages, or any static host.

---

## Disclosure

Concept visuals on this page are AI-assisted and illustrative. Video supports product and workflow understanding; it does not constitute a real medical device, clinical claim, regulatory submission, or approved Instructions for Use (IFU/eIFU).

<div align="center">
  <sub>© 2026 DHEE Studio · <a href="mailto:Gayathri@Dhee.Studio">Gayathri@Dhee.Studio</a></sub>
</div>
