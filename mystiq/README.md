<div align="center">

# Mystiq

**Premium Fragrance House — Official Web Application**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/YasirKhan36/mystiq)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020.svg?logo=expo&logoColor=white)](https://expo.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28.svg?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](#license)

[Live Site](https://mystiq-site.vercel.app) · [Report Issue](mailto:perfume.mystiq@gmail.com) · [Contact](#contact)

</div>

---

## About

Mystiq is a modern, bilingual web application for a premium fragrance brand. Built with **Expo** (React Native for Web) and **Firebase**, it delivers a responsive catalog experience with full English/Arabic localization and RTL support.

This repository contains the production source code. It is publicly visible for transparency and reference purposes only.

## Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Expo SDK 54, Expo Router 6, React 19.1 |
| **Language** | TypeScript 5.9 |
| **Styling** | React Native StyleSheet (no CSS frameworks) |
| **Backend** | Firebase Firestore |
| **Fonts** | Inter, Noto Kufi Arabic (Google Fonts) |
| **Deployment** | Vercel (static export) |

## Features

- 🌐 **Bilingual** — English & Arabic with automatic RTL layout switching
- 📱 **Responsive** — Optimized for desktop, tablet, and mobile viewports
- 🎠 **Interactive Catalog** — Drag/swipe carousel with auto-scroll
- 📧 **Lead Capture** — Newsletter subscription with validation
- 📝 **Contact System** — Multi-category form with Firestore backend
- 🔍 **SEO Ready** — Dynamic meta tags and Open Graph support

## Project Structure

```
mystiq/
├── app/                          # Expo Router pages
│   ├── (public)/
│   │   ├── index.tsx             # Landing page
│   │   ├── catalog.tsx           # Product catalog
│   │   └── contact.tsx           # Contact form
│   └── _layout.tsx               # Root layout with providers
├── components/
│   ├── catalog/                  # Carousel, InfoSheet, NotesBlock
│   ├── forms/                    # EmailCapture, ContactForm
│   ├── navigation/               # TopNav, LanguageToggle
│   └── seo/                      # SeoHead
├── lib/
│   ├── firebase.ts               # Firebase initialization
│   ├── firebase/firestore.ts     # Firestore operations
│   └── i18n/LanguageProvider.tsx # Language context
├── data/
│   └── perfumes.ts               # Product catalog data
├── assets/images/                # Product images, logos
├── firestore.rules               # Security rules
└── vercel.json                   # Deployment config
```



> **Note:** Environment files are excluded from version control via `.gitignore`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run web` | Start development server |
| `npm run build` | Generate production static export |
| `npm run lint` | Run ESLint |

## License

**© 2026 Mystiq. All Rights Reserved.**

This software is proprietary. The source code is provided for **transparency and reference only**.

### ✅ Permitted Uses

- Viewing and studying the code for personal educational purposes
- Referencing implementation patterns in your own original work
- Auditing for security vulnerabilities (report to author)

### ❌ Prohibited Uses

- Deploying this application or any derivative work
- Modifying, forking, or creating derivative versions
- Redistributing the source code in any form
- Using any portion in commercial projects
- Using brand assets (images, logos, trademarks)

**Derivative works require explicit written permission.**

## Author

<table>
  <tr>
    <td align="center">
      <strong>Muhammad Yasir Khan</strong><br>
      <a href="mailto:myasir.khan1@outlook.com">myasir.khan1@outlook.com</a>
    </td>
  </tr>
</table>

## Contact

For licensing inquiries, security disclosures, or business matters:

- **Email:** [perfume.mystiq@gmail.com](mailto:perfume.mystiq@gmail.com)
- **Business:** [perfume.mystiq@gmail.com](mailto:perfume.mystiq@gmail.com)

---

<div align="center">

**Mystiq** · Version 1.0.0 · January 2026


</div>
