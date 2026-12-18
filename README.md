# LEO Yoga — *Find Your Balance. Flow Into Life.*

A contemporary Indian editorial single-page yoga centre demonstration website built with React, Vite, Tailwind CSS, AOS, and Lucide React.

> **Demonstration Notice:** LEO Yoga is a fictional yoga centre website created solely for portfolio and demonstration purposes. All yoga programmes, meditation concepts, breath awareness information, studio facilities, class schedules, membership prices, workshops, instructor profiles, testimonials and contact information are illustrative. No actual yoga centre operations, bookings, payments, medical advice or personal data collection exist.

---

## 1. Brand Identity & Creative Direction

- **Business Name:** LEO Yoga
- **Tagline:** *Find Your Balance. Flow Into Life.*
- **Creative Direction:** **THE LIVING CIRCLE — Movement, Awareness & Balance** (`ARRIVE → BECOME AWARE → MOVE → REFLECT → RETURN`)
- **Target Market:** India, primarily Tamil Nadu (fictional studio location: Coimbatore, Tamil Nadu)
- **Official Logo:** `/assets/branding/logo.png` (downloaded from `https://www.legendaryone.in/logo.png`, preserved unmodified with original proportions)
- **Mandatory Developer Attribution:** `Crafted By Legendary One` (`https://www.legendaryone.in/`), rendered permanently at the bottom of the footer via `src/components/DeveloperCredit.jsx` with `--legendary-one-gradient`.

---

## 2. Technology Stack

- **React 19** (`JavaScript ES6+`, no TypeScript)
- **Vite 8** (`@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **AOS** (`aos`) configured with `duration: 850`, `easing: 'ease-out-cubic'`, `offset: 60`, `once: true`, and `prefers-reduced-motion` disablement
- **Lucide React** (`lucide-react`) icons
- **Google Fonts:** `Gilda Display`, `DM Sans`, `Lora` (Italic), `Noto Sans Tamil`, `Noto Serif Tamil`
- **Deployment Config:** `vercel.json` with SPA rewrite, `X-Robots-Tag: noindex, nofollow`, security headers, and immutable asset caching.

---

## 3. Installation & Build Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build

# Preview production bundle locally
npm run preview
```

---

## 4. Project Folder Structure

```text
leo-yoga/
├── public/assets/
│   ├── branding/logo.png
│   ├── images/                # Verified local photography grouped by yoga domain
│   └── illustrations/         # 24 original conceptual Asana Atlas SVG drawings
├── src/
│   ├── config/
│   │   ├── brand.js           # Centralised brand name, logo paths, contact, navigation, disclaimers
│   │   └── theme.js           # Centralised design tokens, typography, animation settings
│   ├── data/                  # Canonical static JS datasets (29 files)
│   ├── hooks/                 # useReducedMotion, useActiveSection, useBodyScrollLock, useGalleryNavigation
│   ├── utils/                 # formatPrice (INR), formatDuration, programmeSelectors, membershipSelectors
│   ├── styles/                # globals, yoga-editorial, circular-compositions, bilingual-typography, animations, developer-credit
│   ├── components/            # BrandLogo, Header, MobileMenu, CircularPhoto, SunriseIllustration, InformationDialog, Footer, DeveloperCredit, etc.
│   ├── sections/              # 44+ modular sections covering Chapters I–V
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── ASSET_SOURCES.md
├── README.md
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 5. Architecture & Canonical Content Summary

- **Five Practice Principles** (`src/data/practicePrinciples.js`): Movement, Breath, Awareness, Balance, Continuity (original LEO framework; interactive circular SVG + accessible list).
- **Yoga Direction Explorer** (`src/data/yogaDirections.js`): 6 discovery directions linking into Practice Circle & relevant sections.
- **Core Yoga Values** (`src/data/yogaValues.js`): 8 values centred on individual practice, inclusivity, consent and cultural respect.
- **Yoga Programme Catalogue & Practice Families** (`src/data/yogaProgrammes.js`, `src/data/practiceFamilies.js`): 12 canonical programmes across 4 practice families (*Traditional Practice*, *Mindful Movement*, *Inclusive Learning*, *Awareness and Guidance*) with accessible `ProgrammeDetailDialog`.
- **Practice Style Features**: Traditional Yoga Campaign, Hatha Yoga (6 areas), Vinyasa-Inspired Yoga (triptych + 6 concepts), Ashtanga-Inspired Yoga (6 concepts + non-authorised institution notice), Gentle & Restorative Yoga (6 areas + non-medical notice), Beginner Yoga (*Your First Circle*, 8 considerations + Tamil statement), Women's & Inclusive Yoga (6 areas + non-medical/prenatal notice), Chair Yoga & Mature Adult Movement (6 areas + non-rehabilitation notice), Working Professionals Yoga (4 illustrative formats).
- **Meditation & Breath Awareness**: *The Quiet Circle* (6 concepts, non-clinical notice) & Pranayama Educational Introduction (6 terminology references, static breath line SVG, mandatory guidance notice).
- **Interactive LEO Practice Circle** (`src/sections/InteractivePracticeCircle.jsx`): Temporary in-memory preference filtering across 7 preference groups, live moodboard updates, empty-state handling, reset, and one-way transfer into the Consultation Preview.
- **The Asana Atlas** (`src/sections/AsanaReferenceLibrary.jsx`, `src/data/asanaReferences.js`): 24 canonical postures with normalised `sanskritName` + `englishName` + `category`, category filters, 24 bespoke SVG line illustrations, matched verified photos where available, and mandatory guidance notice.
- **Eight Limbs of Yoga** (`src/sections/EightLimbsOfYoga.jsx`): Original 8-segment interactive circular SVG diagram + accessible keyboard tablist + interpretation disclaimer.
- **Time-of-Day Practice** (`src/sections/MorningAndEveningPractice.jsx`): 4 illustrative experiences transitioning from sunrise amber to evening indigo.
- **Studio Experience, Props & Guided Walkthrough**: 8 studio areas, 10 prop categories, and 12-stop interactive studio walkthrough with thumbnails, prev/next controls, full preview modal, and mandatory representation notice.
- **Yoga Instructors** (`src/data/yogaInstructors.js`): 1 fictional founder (*Ananya Raman*) + 7 fictional team profiles (*Meera Krishnan*, *Arjun Narayanan*, *Nandhini Selvam*, *Karthik Anand*, *Priya Rajan*, *Santhosh Kumar*, *Divya Suresh*) with explicit non-credential disclaimer.
- **Weekly Class Timetable & Illustrative Practice Weeks**: 8 canonical class formats, exactly 26 fictional weekly sessions (`Gentle Yoga` mapped to `Gentle and Restorative Yoga`, `Chair Yoga` mapped to `Chair Yoga and Supported Movement`), day + style filters, mobile day lists, session detail dialog, and 4 static 7-day weekly overview concepts.
- **Instruction Formats, Workshops, Retreats, Community, Etiquette, Preparation & Reflection**: 4 individual/small-group formats, 8 workshops (`₹399–₹999`), 4 inspirational retreat concepts, 4 community concepts, 12 etiquette considerations, 8 preparation + 8 reflection points.
- **Memberships, Comparison, Packages & Passes**: 6 canonical plans (*First Circle* `₹299`, *Monthly Practice* `₹1,499`, *The Steady Circle* `₹3,999`, *Deepen Your Practice* `₹6,999`, *The Living Circle* `₹11,999`, *The Complete Practice Journey* `₹18,999`), interactive comparison filtering & canonical table, 4 individual packages (`₹799–₹7,999`), 3 group class passes (`₹799–₹1,899`), and explicit disclaimers clarifying meditation/breath counts toward standard attendance limits.
- **Learning Journey & Differentiators**: 7-stage learning circle + 12 differentiators + exact implemented content highlight counters.
- **Living Circle Journal, Gallery & Perspectives**: 12 original essays (~180–220 words each) with reader dialogs, 56-item gallery (50 verified photos + 6 SVG posture illustrations) with 10 category filters & keyboard-accessible lightbox, and 6 fictional student perspectives with manual navigation.
- **Yoga Consultation Preview, FAQ, Final CTA & Contact**: Temporary non-personal consultation preview with disabled name/phone/email/notes inputs, conditional info boxes, non-submission confirmation notice, 10-item FAQ accordion, closing campaign, and Coimbatore placeholder contact section.

---

## 6. Data Protection, Cultural & Medical Limitations

- **Zero Personal/Health Data Collection:** Name, mobile, email and notes fields are permanently disabled (`disabled` + `readOnly`). No age, gender, caste, religion, height, weight, medical history, symptoms, pregnancy status, camera/microphone permissions or payment inputs exist.
- **No Storage or External Submissions:** Zero `localStorage`, `sessionStorage`, analytics trackers, email handlers, WhatsApp links, Google Maps APIs or backend requests.
- **Search Indexing:** `<meta name="robots" content="noindex, nofollow" />` and `X-Robots-Tag: noindex, nofollow` in `vercel.json` keep this fictional demonstration out of search indexes.
- **Cultural & Medical Boundaries:** No medical cure claims, no unsupervised breath-retention protocols, no fabricated guru lineages or Yoga Alliance/AYUSH certifications.

---

## 7. Asset Sources & Permissions

Every downloaded image and original SVG illustration is documented with creator credit, licence and demonstration status in [ASSET_SOURCES.md](./ASSET_SOURCES.md).

---

## 8. Verification Results & Known Limitations

- **Verified by execution:**
  - `npm run build` compiled all modules cleanly into `dist/` without errors.
  - Canonical dataset & file integrity check verified `public/assets/branding/logo.png` exists, `0` missing files across `ASSET_MANIFEST` and `ASANA_REFERENCES`, and exact item counts across all sections (12 programmes, 24 asanas, 26 weekly sessions, 8 instructors, 8 workshops, 6 memberships, 56 gallery items, 10 FAQs, etc.).
  - Visual inspection via image viewer verified hero, sunrise, pranayama, studio, beginner, mature adult, and Balasana imagery; mismatched stock photos from initial automated search were removed and replaced locally.
- **Untested / Environment Limitations:**
  - Automated headless browser Lighthouse / cross-viewport pixel-screenshot testing (320px–1920px) was not executed in a browser environment here; responsive layout relies on CSS fluid typography (`clamp()`), Tailwind mobile-first breakpoints, overflow-x clipping, and manual code review.
  - Because AI image-generation quota returned HTTP 429 during setup, curated CC0 / CC-BY / CC-BY-SA photographs from Openverse/Wikimedia/StockSnap/Rawpixel/Flickr and bespoke fine-line SVGs were used instead.
#   Y o g a - C e n t r e s  
 #   Y o g a - c e n t r e s  
 #   Y o g a - c e n t r e s  
 