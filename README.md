# BM Estate

A private-collection real estate landing page built around motion, restraint, and editorial typography — designed to feel less like a listings site and more like a curated portfolio of homes.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-Framer_Motion-black)
![License](https://img.shields.io/badge/license-MIT-lightgrey)


## Preview
 
| Hero | About |
|---|---|
| ![Hero section](./src/assets/images/first.png)) | ![About section](./src/assets/images/second.png) |
 
| Room Showcase | Contact |
|---|---|
| ![Room showcase carousel](./src/assets/images/third.png) | ![Contact section](./src/assets/images/fourth.png) |
## Overview

BM Estate is a concept real estate website that leans on deliberate motion and typography instead of dense content or heavy UI. The goal was a site that feels like a private collection — chosen for how homes *feel* to live in, not just how they photograph.

- Full-screen hero with a layered image reveal and staggered text entrance
- Scroll-triggered section reveals throughout
- Custom coverflow-style room carousel — clicking a side image smoothly slides it into the center, with the outgoing/incoming images animating in from the edges
- Editorial typography pairing a light serif display face with a clean grotesk for labels and UI text
- Fully responsive, mobile-first layout across every section

## Tech Stack

| Tool | Purpose |
|---|---|
| [React](https://react.dev/) | UI components |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Motion](https://motion.dev/) (Framer Motion) | Scroll reveals, layout animations, carousel transitions |
| [Lucide React](https://lucide.dev/) | Icons |

## Sections

1. **Hero** — full-bleed image, animated headline, scroll indicator
2. **About** — split layout pairing a philosophy statement with brand copy
3. **Room Showcase** — interactive 3-up carousel (center/prev/next) with sliding transitions
4. **Contact** — split contact form with floating labels and contact details
5. **Footer** — navigation, contact info, socials, and legal links

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm (or yarn/pnpm)

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/bm-estate.git
cd bm-estate

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173` (or whatever port Vite assigns).

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/
│   └── images/          # Hero, about, and room images
├── components/
│   ├── NavBar.jsx        # Responsive nav with mobile sheet menu
│   ├── Hero.jsx           # Full-screen hero section
│   ├── About.jsx          # About / philosophy section
│   ├── RoomCarousel.jsx   # Interactive room showcase carousel
│   ├── Contact.jsx        # Contact form section
│   └── Footer.jsx         # Site footer
├── App.jsx
└── main.jsx
```
