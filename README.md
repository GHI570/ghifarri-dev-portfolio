# GHIFARRI DEV — Personal Portfolio

Minimalist portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, following the 60-30-10 Deep Blue (`#1E3A8A`) and Warm Yellow (`#F59E0B`) FigCraft design system.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Customization

- **Profile, email & social links:** edit `src/content/profile.ts` (update GitHub, LinkedIn, and WhatsApp URLs before going live; direct email is set to `ghifarrifadyan09@gmail.com`).
- **Projects & case studies:** edit `src/content/projects.ts` and images in `public/images/projects/`.
- **Color tokens:** edit `src/app/globals.css`.

## Deploy to Vercel via GitHub

```bash
git add .
git commit -m "feat: initial GHIFARRI DEV portfolio website"
gh repo create ghifarri-dev-portfolio --public --source=. --remote=origin --push
```

Then import the repository on Vercel — Next.js App Router is detected automatically with zero extra configuration.
