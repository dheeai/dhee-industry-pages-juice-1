<div align="center">

<img src="assets/dhee-logo.png" alt="DHEE Studio" width="56" height="56" />

# Dhee Studio · Industry Pages (Juice-1)

**Reusable, white-aesthetic B2B video production landing pages for [Dhee Studio](https://dhee.studio/) — ready to send directly to companies in each vertical without per-prospect personalization.**

[![Designed with Juice-1](https://img.shields.io/badge/Designed_with-Juice--1_(27B)-FF6812?style=for-the-badge)](https://tryjuice.ai)
[![Sample Films](https://img.shields.io/badge/Sample_Films-Seedance_2.0_(OpenRouter)-0D9488?style=for-the-badge)](https://openrouter.ai)
[![Aesthetic](https://img.shields.io/badge/Aesthetic-Swiss_Clinical_White-0B1220?style=for-the-badge)](#visual-system)
[![CI Checks](https://github.com/dheeai/dhee-industry-pages-juice-1/actions/workflows/verify.yml/badge.svg)](https://github.com/dheeai/dhee-industry-pages-juice-1/actions/workflows/verify.yml)

</div>

---

## Live Industry Routes

Every vertical ships with its own self-contained photography, official Dhee Studio branding, interactive buyer-question controls, a 3-way Studio Positioning matrix (`Self-serve AI` vs. `Traditional agency` vs. `Dhee Studio`), Calendly attribution CTAs (`?industry=<vertical>&usecase=explainer`), full Schema.org JSON-LD (`Organization`, `Service`, `BreadcrumbList`, `VideoObject`, `FAQPage`), and an embedded 10s 720p narrated concept film + WebVTT captions.

| Vertical | Live Route | Concept Film | Preview |
| :--- | :--- | :--- | :--- |
| **Medical Devices & Clinical Hardware** | [`/`](https://dheeai.github.io/dhee-industry-pages-juice-1/) | `assets/videos/medtech-sample-01.mp4` (`10s` 720p + `.en.vtt`) | <img src="docs/preview.png" alt="MedTech hero preview" width="320" /> |
| **Semiconductor Equipment & Wafer Fab Systems** | [`/semiconductors/`](https://dheeai.github.io/dhee-industry-pages-juice-1/semiconductors/) | `semiconductors/assets/videos/semiconductors-sample-01.mp4` (`10s` 720p + `.en.vtt`) | <img src="docs/preview-semiconductors.png" alt="Semiconductors hero preview" width="320" /> |

---

## Built With

| Layer | Tool / Model | Role |
| :--- | :--- | :--- |
| **Visual Design & Photography** | **[Juice-1](https://tryjuice.ai)** (27B design taste model via Streamable HTTP MCP) | Generated each white-aesthetic Swiss-precision layout, interactive workflow/FAQ controls, and local studio hardware photography (9 MedTech + 16 Semiconductor stills) |
| **Concept Video Clips** | **[ByteDance Seedance 2.0](https://openrouter.ai)** via OpenRouter Videos API | Generated both 10-second 720p 24fps narrated hardware concept films anchored directly to each page's sample frame |
| **Agent Orchestration & QA** | **Google Antigravity** (custom `juice` plugin + live browser verification) | Authored each vertical brief from DHEE's industry blueprint, wired DHEE's official logos, HTML5 video players, and booking/email CTAs, bundled all media locally, and verified every route end-to-end |
| **Static Delivery & CI** | **Vanilla HTML5 / CSS3 / JS** + **GitHub Actions** | Zero-dependency static delivery with automated multi-vertical validation (`scripts/verify.mjs`) and GitHub Pages deployment |

---

## Visual System

* **Canvas & Surfaces:** Bright daylight white (`#FFFFFF`) paired with surgical/cleanroom alabaster (`#F7F8FA`, `#F1F5F9`) and crisp 1px hairlines (`#E2E8F0`).
* **Typography:** `Plus Jakarta Sans` for display and body copy, paired with `IBM Plex Mono` for workflow indices, eyebrows, and film timecodes.
* **Accents & Branding:** Obsidian ink (`#0B1220`), precision cobalt (`#2056FF`) primary CTAs, black DHEE mark on light headers (`assets/dhee-logo.png`), and white DHEE mark on dark footers (`assets/dhee-logo-white.png`).
* **Self-Contained Media:** All 25 photographs, both MP4 concept films, both WebVTT caption tracks, and DHEE brand marks are bundled locally with zero external asset dependencies beyond Google Fonts.

---

## Repository Structure

```text
.
├── index.html                                         # Vertical 01: Medical Devices & Clinical Hardware
├── assets/
│   ├── dhee-logo.png                                  # Official DHEE brand mark (black, light headers)
│   ├── dhee-logo-white.png                            # Official DHEE brand mark (white, dark footers)
│   ├── images/                                        # 9 bundled MedTech clinical hardware photographs
│   └── videos/
│       ├── medtech-sample-01.mp4                      # 10s 720p narrated MedTech concept film
│       └── medtech-sample-01.en.vtt                   # English WebVTT captions
├── semiconductors/
│   ├── index.html                                     # Vertical 02: Semiconductor Equipment & Wafer Fab Systems
│   └── assets/
│       ├── images/                                    # 16 bundled cleanroom semiconductor photographs
│       └── videos/
│           ├── semiconductors-sample-01.mp4           # 10s 720p narrated Semiconductor concept film
│           └── semiconductors-sample-01.en.vtt        # English WebVTT captions
├── docs/
│   ├── preview.png                                    # MedTech hero screenshot
│   └── preview-semiconductors.png                     # Semiconductors hero screenshot
├── scripts/
│   └── verify.mjs                                     # Multi-vertical HTML, JS, media, and link validator
├── .github/workflows/
│   ├── verify.yml                                     # Automated CI checks on push & pull requests
│   └── pages.yml                                      # GitHub Pages multi-route deployment
└── package.json                                       # Local preview server & validation scripts
```

---

## Quick Start

```sh
# 1. Run all static HTML, JS syntax, media, and link checks across every vertical
npm run check

# 2. Serve locally on http://127.0.0.1:8765
#    MedTech:        http://127.0.0.1:8765/
#    Semiconductors: http://127.0.0.1:8765/semiconductors/
npm run dev
```

---

## Disclosure

Concept visuals and films on these pages are AI-assisted and illustrative. Video supports product and workflow understanding; it does not constitute a real medical device, semiconductor fab tool, clinical claim, process qualification, regulatory submission, or approved Instructions for Use / SEMI safety documentation.

<div align="center">
  <sub>© 2026 DHEE Studio · <a href="mailto:Gayathri@Dhee.Studio">Gayathri@Dhee.Studio</a></sub>
</div>
