# macOS Portfolio | Bhargavi Akula

An interactive, macOS-inspired developer portfolio built to explore desktop-like user experiences on the web. Designed with a window-based interface, application-style navigation, and interactive components to present my work, technical interests, and projects.

**Live:** [View Portfolio](https://mac-os-portfolio-eta.vercel.app/)  
**Repository:** [MacOS_Portfolio](https://github.com/bhargavi-0312/MacOS_Portfolio)

---

## Overview

This project reimagines a traditional developer portfolio as a browser-based desktop environment inspired by macOS.

Instead of conventional static sections, the interface provides an interactive desktop experience where individual applications represent different sections of my portfolio.

The implementation focuses on component-based architecture, reusable UI elements, interaction handling, and animation-driven user experiences.

## Technical Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Language | JavaScript |
| Styling | CSS3 |
| Animations | GSAP |
| UI Architecture | Component-Based Architecture |
| Deployment | Vercel |
| Version Control | Git & GitHub |

## Core Features

- **Desktop Environment:** macOS-inspired desktop interface with custom wallpaper.
- **Window Management:** Application-style windows for navigating portfolio content.
- **Interactive Dock:** Quick access to different applications.
- **Navigation System:** Desktop menu bar with interactive navigation.
- **Terminal:** Terminal-inspired interface.
- **Finder:** File-system-inspired portfolio navigation.
- **Safari:** Browser-inspired interface.
- **Projects:** Dedicated interface for showcasing development projects.
- **Resume:** Integrated resume viewing experience.
- **Contact:** Interface for professional communication.
- **Animations:** GSAP-powered interactions and transitions.

## Project Structure

```text
MacOS_Portfolio/
│
├── public/
├── src/
│   ├── components/
│   ├── constants/
│   ├── store/
│   ├── windows/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/bhargavi-0312/MacOS_Portfolio.git
```

Navigate to the project directory:

```bash
cd MacOS_Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

The application is deployed using Vercel with GitHub integration.

Production deployments are triggered automatically when changes are pushed to the configured production branch.

## Engineering Focus

This project explores:

- Component reusability and modular UI development.
- Managing interactive application states.
- Creating desktop-like web interactions.
- Animation integration using GSAP.
- Responsive frontend development.
- Production builds and deployment workflows.

## About the Developer

**Bhargavi Akula**  
Computer Science Engineering | Artificial Intelligence

Interested in software engineering, full-stack development, artificial intelligence, and building interactive applications.

**GitHub:** [@bhargavi-0312](https://github.com/bhargavi-0312)

---

*Designed and developed by Bhargavi Akula.*
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
