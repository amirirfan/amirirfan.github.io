<div align="center">

# Amir Irfan bin Azri

**Information Security Practitioner**
Endpoint security · Identity · Incident response · ISO 27001

<br />

[![Live site](https://img.shields.io/badge/LIVE-amirirfan.github.io-38E1D0?style=for-the-badge&logo=githubpages&logoColor=black)](https://amirirfan.github.io)
[![Deploy](https://github.com/amirirfan/amirirfan.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/amirirfan/amirirfan.github.io/actions/workflows/deploy.yml)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square&logo=lucide&logoColor=white)


<br />
<img src="docs/preview.png" alt="Portfolio preview" width="860" />

</div>

---

## About

My personal portfolio: a one-screen, dark-themed site where every section expands on demand, so recruiters can scan my background in seconds and dig into details only when they want to.

I work at **Uzma Berhad** as an IT Executive, leading endpoint and identity projects such as the **Bitdefender to Microsoft Intune migration** and **Entra Hybrid Join** rollout, handling ransomware response, and supporting **ISO 27001:2022** governance. Certified in **CompTIA Security+** and **ISC² CC**.

## Features

- **Compact layout:** profile panel on the left, expandable sections on the right. No endless scrolling.
- **Dark gradient theme** with glass-style cards.
- **Cursor spotlight** that lights up inside cards only (desktop, mouse).
- **Certificate viewer:** click a certification to open the certificate in a modal (PDF or image).
- **Fully static:** exported with Next.js and hosted free on GitHub Pages.
- **Auto-deploy:** every push to `main` builds and publishes through GitHub Actions.
- **Accessible basics:** keyboard focus states, `aria-expanded` on sections, `Esc` closes the modal.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide |
| Hosting | GitHub Pages + GitHub Actions |

## Run locally

Requires Node.js 20+.

```bash
git clone https://github.com/amirirfan/amirirfan.github.io.git
cd amirirfan.github.io
npm install
npm run dev
```

Open <http://localhost:3000>.

Preview the production build:

```bash
npm run build
npx serve out
```

## Project structure

```
├── app/
│   ├── layout.tsx        # fonts + metadata
│   ├── page.tsx          # layout, expandable sections, certificate modal
│   └── globals.css       # gradient background + card spotlight
├── lib/data.ts           # all content (experience, projects, skills, certs)
├── public/
│   ├── profile.jpg       # profile photo
│   └── certs/            # certificate PDFs / images
└── .github/workflows/deploy.yml
```

## Make it yours

1. Edit **`lib/data.ts`** with your own details.
2. Replace **`public/profile.jpg`** with your photo.
3. Put certificates in **`public/certs/`** and match the `file` paths in `lib/data.ts`.
4. Change the accent colour in **`tailwind.config.ts`** (`signal`).

## Deploy

1. Push to `main`.
2. In the repo go to **Settings → Pages → Source: GitHub Actions**.
3. The workflow builds the site and publishes it at **https://amirirfan.github.io**.

## Contact

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/amir-irfan-azri)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:amirirfan0912@gmail.com)

---

<div align="center">
<sub>Built with Next.js, deployed on GitHub Pages.</sub>
</div>
