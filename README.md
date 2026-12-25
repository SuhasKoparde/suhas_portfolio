# Suhas Koparde — Cybersecurity Portfolio

A dark, responsive React + Vite portfolio with:
- Intro and professional identity
- About section with quick visitor questions
- Simulated Wireshark-style packet inspection lab
- Clearly labelled Base64 text-encoding demo (not actual image steganography)
- Separate project showcase linking to GitHub repositories
- Learning/credential section with no invented certificates
- Simulated terminal-inspired publications area
- GitHub, LinkedIn, Medium, email and resume links

## 1. Personalise before publishing

Open `src/main.jsx` and edit the `PROFILE` object near the top:
- `linkedin`: your real LinkedIn profile URL
- `medium`: your Medium profile URL
- `email`: your public professional email
- `resume`: `/resume.pdf` (keep this path or change it)

Add your latest resume as `public/resume.pdf`.

Update the publications section with your real Medium username and article links. The current terminal is a safe, simulated interface: it does not run shell commands or fetch arbitrary URLs. The packet data is synthetic training data, not a real capture.

Review project descriptions and update them to accurately describe your own contribution. Add only certificates you have earned, with verification links.

## 2. Run locally

Install Node.js (LTS), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To test a production build:

```bash
npm run build
npm run preview
```

## 3. Deploy free with Cloudflare Pages

1. Create a **public** GitHub repository named `suhas-portfolio`.
2. Upload all files and folders from this project to the repository root (not inside an extra nested folder).
3. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Authorise GitHub and select `SuhasKoparde/suhas-portfolio`.
5. Configure:
   - Production branch: `main`
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
6. Select **Save and Deploy**.

Cloudflare will provide a `*.pages.dev` URL and automatically redeploy on future pushes to `main`.

## Free hosting note

This project is a static frontend. Cloudflare Pages static asset hosting is suitable for the free plan. The portfolio does not require a paid server, database, API key, or backend. Third-party services and custom domains may have their own terms or costs.
