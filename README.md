# Kotlin Pune User Group (KUG Pune) — Official Platform

<div align="center">
  <img src="public/logo-dark.png" alt="Kotlin Pune User Group" width="160" />
  <br />
  <p><strong>Where Pune Builds with Kotlin.</strong></p>
  <p>The official developer community platform connecting Kotlin developers, Android architects, students, competitive programmers, and open-source contributors across Pune, Maharashtra.</p>
</div>

---

## ✦ Table of Contents

- [About the Community](#-about-the-community)
- [Community Leadership](#-community-leadership)
- [Official Channels](#-official-channels)
- [Design Philosophy & unslop Standards](#-design-philosophy--unslop-standards)
- [Platform Architecture & Features](#-platform-architecture--features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [License & Attribution](#-license--attribution)

---

## ✦ About the Community

**Kotlin Pune User Group (KUG Pune)** is an independent, developer-first community established to foster deep technical excellence around the Kotlin programming language and its ecosystem. 

Whether you are mastering modern Android with Jetpack Compose, architecting cross-platform systems with Kotlin Multiplatform (KMP), writing robust asynchronous backends with Coroutines & Ktor, or training for ICPC competitive programming drills, KUG Pune provides a supportive, ambitious space to learn and build together.

---

## ✦ Community Leadership

| Role | Name | Focus |
| :--- | :--- | :--- |
| **Community Organizer & Lead** | **Vishwanath Barve** | Community Vision, Strategy & Organization |
| **Co-Organizer** | **Sahil Jadhav** | Community Operations & Programs |
| **Co-Organizer** | **Shravan Shidruk** | Community Growth & Partnerships |
| **Community Management Lead** | **Prajwal Tupe** | Operations, Member Experience & Meetups |
| **Technical Team Lead** | **Akshay Jadhav** | Technical Team |
| **Social Media Head** | **Anubhav Anand** | Brand Voice, Social Campaigns & Creative |

The organizing body is supported by the **Technical Team**, **Social Media & Outreach**, and the **Assistive Core Team**.

---

## ✦ Official Channels

- 💬 **WhatsApp Community:** [chat.whatsapp.com/EjBcdnXgS0c5P7q71Sxvfb](https://chat.whatsapp.com/EjBcdnXgS0c5P7q71Sxvfb)
- 📸 **Instagram:** [@kugpune](https://www.instagram.com/kugpune?avpt=MXJpeXBxbnR0bzM5bg%3D%3D)
- 💼 **LinkedIn:** [company/kotlin-user-group-pune](https://www.linkedin.com/company/kotlin-user-group-pune)
- 📅 **Featured session:** [Decoding GSoC 2027](https://luma.com/t9j6zo6s?tk=twlhBH) — 9 January 2027, 7:00–8:30 PM IST, online and free. PromptWars is listed under past events.

---

## ✦ Design Philosophy & unslop Standards

The platform is designed with utmost visual restraint and editorial elegance, adhering to the principles of **[unslop by Damir Sokolovsky](https://github.com/heydamir/unslop)** and inspired by high-craft editorial interfaces:

- **Warm Linen / Stone Canvas:** Uses `#EBE6E0` as the primary background paired with `#252122` deep espresso typography and container cards, establishing an organic, human, and established feel.
- **Controlled Accents:** Kotlin violet (`#7F52FF`) and electric cyan/compiler tones derived from the official emblem, deployed selectively on active states and syntax tokens.
- **Zero AI Slop:** No random rainbow gradients, no blurry glowing card borders, no meaningless 3D spheres, no emoji overload, and no placeholder lorem ipsum.
- **Authentic Technical Moments:** Interactive code workbench featuring real Kotlin 2.0 (K2) snippets (Coroutines, KMP, Jetpack Compose, Null Safety) with syntax highlighting and simulated execution output.
- **Clear Typography:** Inter Tight with JetBrains Mono for metadata, badges, and terminal readouts.

---

## ✦ Platform Architecture & Features

1. **Home (`/`)**:
   - Floating pill navigation bar with active route indicators and quick CTA.
   - Editorial headline *"Developers, your best ideas deserve modern engineering"* paired with an interactive Kotlin 2.0 live workbench.
   - Core activity domains: Coroutines & Flow, Modern Android & Compose, Kotlin Multiplatform, and ICPC Competitive Programming.
   - Featured event card highlighting **PromptWars x KUG Pune**.
   - Leadership spotlight and full-width community invitation banner.

2. **About KUG Pune (`/about`)**:
   - Philosophy, foundational pillars, and developer personas (from beginner students to seasoned architects).
   - Practical ways to contribute: speaking, mentoring, open-source building, and workshop moderation.

3. **Learn Kotlin Hub (`/learn`)**:
   - **13 Comprehensive Topics:** Kotlin Fundamentals, Variables & Types, Control Flow, Functions, OOP, Collections, Functional Programming, Null Safety, Coroutines & Flow, Concurrency, Android with Jetpack Compose, Kotlin Multiplatform (KMP), and Advanced Kotlin / K2 Compiler.
   - **5 Structured Tracks:** Beginner Foundations, Idiomatic & Functional, Modern Android Architect, Kotlin Multiplatform Engineer, and Advanced Systems.
   - Interactive topic explorer with syntax-highlighted code samples, key takeaways, and official documentation links.

4. **Curated Resources Library (`/resources`)**:
   - Filterable catalog of verified resources (Official Docs, YouTube Channels, Lecture Playlists, Books, Blogs, Developer Tools, Open Source).
   - Highlighting top verified educators: Philipp Lackner, Stevdza-San, Anton Arhipov (JetBrains), Rock the JVM, Kotlin by Example, Google Android Developers, and JetBrains Academy.

5. **Events & Hackathons (`/events`)**:
   - Detailed breakdown of **PromptWars x Kotlin User Group Pune** co-hosted with Hack2Skill.
   - Schedule, format, challenge tracks (AI Vibe Coding & Android/Kotlin Rapid Prototyping), and direct registration link.

6. **Core Team Directory (`/team`)**:
   - Team cards can be filtered by Organizers, Leadership, Technical Team, Social Media, or Assistive Core Team.
   - Focused purely on member name, official designation, and expertise tags.

7. **Join Community (`/join`)**:
   - 3-step onboarding walkthrough for new members.
   - One-click access to the official WhatsApp community and social channels.
   - Community Code of Conduct and values pledge.

---

## ✦ Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 5](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Font Stack:** Inter Tight, JetBrains Mono

---

## ✦ Project Structure

```text
kug-pune/
├── public/
│   ├── logo-dark.png         # Transparent emblem with dark typography
│   ├── logo-mark.png         # Isolated emblem glyph
│   └── kug-logo.jpg          # Official community brand asset
├── src/
│   ├── components/
│   │   ├── common/           # Badge, Button, CodeBlock primitives
│   │   ├── home/             # HeroWorkbench, MarqueeTicker
│   │   └── layout/           # Navbar, Footer
│   ├── data/                 # Centralized type-safe source of truth
│   │   ├── community.ts      # Community metadata & official links
│   │   ├── events.ts         # Verified events (PromptWars)
│   │   ├── learn.ts          # 13 syllabus topics & 5 tracks
│   │   ├── resources.ts      # Verified external resources & channels
│   │   └── team.ts           # Leadership & core team roster
│   ├── pages/                # Route pages (Home, About, Learn, Resources, Events, Team, Join)
│   ├── App.tsx               # Client router & page layout
│   ├── index.css             # Tailwind base & custom scrollbar utilities
│   └── main.tsx              # React application entrypoint
├── index.html                # HTML entrypoint with metadata & fonts
├── tailwind.config.js        # Theme tokens & custom palette
└── package.json              # Dependencies & scripts
```

---

## ✦ Getting Started

### Prerequisites

- Node.js (v18.0.0 or later)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/CoderOggy78/kug-pune-website.git
cd kug-pune-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Type-check and generate production build
npm run build

# Preview build locally
npm run preview
```

---

## ✦ Deployment

### Vercel
1. Import the repository into your [Vercel Dashboard](https://vercel.com).
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.

### Cloudflare Pages
1. Create a new Cloudflare Pages project linked to your GitHub repository.
2. Build Command: `npm run build`.
3. Output Directory: `dist`.

---

## ✦ License & Attribution

- **Design Philosophy:** Craft standards adapted from [unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) (licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- **Kotlin:** Kotlin is a trademark of the Kotlin Foundation. Kotlin Pune User Group is an independent developer community.
- **Codebase License:** MIT.


## Event update: Decoding GSoC 2027

The events page features the online GSoC session with Atharva Mhaske (speaker details supplied by the organizer), the supplied event artwork, learning topics, free Luma registration, and the community link for meeting access. Date and time were verified from the public Luma metadata: 2027-01-09, 19:00–20:30 Asia/Kolkata. PromptWars appears as a compact concluded card after the upcoming events and community partners. Existing Secret Santa and KCD sections are preserved.

Preview: `npm run dev -- --host 127.0.0.1 --port 5174`, then open `http://127.0.0.1:5174/events`.
