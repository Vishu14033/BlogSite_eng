# TECH_EDITION | Brutalist Tech Editorial Platform

`TECH_EDITION` is a stunning, high-contrast, premium tech editorial and publishing platform built for expert developers. It features a bold Neo-Brutalist architectural layout, interactive CSS physics background elements, local theme caching, dynamic GROQ schema routing, and an embedded headless Sanity Studio admin panel.

![TECH_EDITION Interface Mockup](https://lh3.googleusercontent.com/aida-public/AB6AXuBX1WvSAGe5JyUFIhFoAjjjw68qDNsUiiqanMfLBNH6v-U-euWGriHQBCrDk7GU9FXOOniddc3D-HiyoVbrRP_7ApVJ86mM3ERDc66Rq4IjgA22IiUn4DRwT8gmkiWkEgowcDofjlpFqMz9efZqwglBk5tifJ2HHfj5I1RXgLvtwQRCBvy4YriguLvCntvUH-Z7wtuTx6MrtapPqy4fI55dJg3cKTLR1atxWdI_2uJ99_cdYYeLQJqXX8ggKMhhAasHSmEUp18XA6uN)

---

## ⚡ Key Features

- **🌓 Dynamic Dual-Theme System**: A gorgeous high-contrast light theme (slate off-white canvas `#f8fafc`) and a deep technical cyberpunk dark theme (`#121414`) mapped via Tailwind CSS v4 variables inside `:root` and `.dark`.
- **💾 Local State Caching (`localStorage`)**: Theme preference is immediately cached in local storage, providing zero layout shifts and instant persistence across all route transitions.
- **🌀 Infinite Blueprint Grid Scroll**: Subtle infinite translation animation panning the vertical and horizontal structural gridlines on the GPU at 60fps, creating a living blueprint interface.
- **🌌 Liquid Ambient Floating Fields**: Translucent glowing bubbles of cyber-cyan and technical warm amber drifting in the background of the Hero section, layered behind text elements for beautiful visual depth.
- **🔌 Embedded Sanity CMS Studio**: Host a fully functional, self-contained Sanity Studio at `/studio` decoupled from the site layout group using Next.js App Router Route Groups.
- **🛠️ High-Fidelity Custom Schemas**: Complete support for dynamic Authors, Categories, and Posts containing specialized PortableText syntax for code editors (with files names, syntax languages, and tag selectors).
- **💡 Scroll-Spy Table of Contents**: Client-side hook dynamically parses heading tags (`h2`/`h3`) directly from PortableText CMS nodes, building a sticky interactive sidebar showing the active reading segment.
- **🧩 Custom fallback Layouts**: Graceful mockup data rendering if the CMS database is empty or not yet published, ensuring immediate user immersion upon launch.

---

## 🛠️ Technology Stack

- **Core**: [Next.js 16 (App Router, Turbopack)](https://nextjs.org/) & [React 19](https://react.dev/)
- **CMS**: [Sanity.io v3](https://www.sanity.io/) (GROQ query language, client CDN queries, PortableText compiler)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Dynamic `@theme` variables mapping)
- **Typography**: [Google Fonts](https://fonts.google.com/) (`Syne` for display headers, `DM Sans` for narratives, `IBM Plex Mono` / `JetBrains Mono` for tech chips/codes)
- **Material Symbols**: Integrated system iconography

---

## 📂 Project Directory Structure

```
e:\Blogsite
├── public/                 # Static graphical assets
├── src/
│   ├── app/
│   │   ├── (site)/         # Route Group folder group wrapping public pages
│   │   │   ├── articles/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx # Article Post route with dynamic scroll-spy TOC
│   │   │   │   └── page.tsx     # Category Listing route with dynamic filters
│   │   │   ├── newsletter/
│   │   │   │   └── page.tsx     # Newsletter signup with active interactive state
│   │   │   ├── search/
│   │   │   │   └── page.tsx     # Search results query parser
│   │   │   ├── layout.tsx       # Standard wrapper injecting TopNavBar & Footer
│   │   │   └── page.tsx         # Homepage with optimized Featured & Recent posts
│   │   ├── globals.css      # Custom keyframe animations and theme variable maps
│   │   ├── layout.tsx       # Root layout defining html/body shells & Google Fonts
│   │   └── studio/          # Dynamic embedded Sanity Studio catch-all router
│   ├── components/
│   │   ├── TopNavBar.tsx    # Glassmorphic responsive header & mobile navigation drawer
│   │   ├── Footer.tsx       # 12-column grid site index with live uptime telemetry
│   │   └── PortableTextContent.tsx # Client-side GROQ rich text parser
│   └── sanity/              # Sanity configurations, query libraries, and schemas
├── sanity.config.ts        # Primary configuration for Sanity Studio
├── sanity.cli.ts           # Sanity deployment parameters mapping remote datasets
├── package.json            # Node project configuration
└── tsconfig.json           # Strict TypeScript rules
```

---

## 🚀 Setup & Installation Guide

### 1. Clone & Install Dependencies
First, clone this repository to your workspace and install the required modules:
```bash
npm install
```

### 2. Configure Environment variables
Create a `.env.local` file in the root directory and populate it with your Sanity credentials (ensure it matches your registered project dashboard):
```env
NEXT_PUBLIC_SANITY_PROJECT_ID="h54owfte"
NEXT_PUBLIC_SANITY_DATASET="production"
```

### 3. Run Local Development Server
Launch the compiler and hot-reloader using Turbopack:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Deploying to Production
Verify strict type-safety and bundle optimizations, then compile:
```bash
npm run build
```
Start the production server locally:
```bash
npm run start
```

---

## 🖊️ Content Management (Sanity Studio)

You can manage all articles, author portraits, and category topic tags by navigating to the embedded CMS Studio hosted directly in your browser:
```
http://localhost:3000/studio
```
1. Authenticate using your Sanity credentials (Google, GitHub, or email).
2. Create and publish an **Author** and a **Category** first.
3. Create a **Post**, fill out details, link the referenced Author/Category, and write rich text in the block editor (including custom tabbed code blocks).
4. Publish the post—it will instantly sync to the homepage dispatches, articles list, and search indices!

---

## 🔒 Security Protocol & Ignored Files
This repository is configured to keep development keys completely secure. Our `.gitignore` strictly ignores local environments:
- `.env*` local credential configurations are never checked into public version control.
- `/node_modules`, `/.next` builds, and `*.tsbuildinfo` compiler hashes are ignored.
