# Rutwik Sakpal — Portfolio

Personal portfolio website of Rutwik Sakpal, Software Development Engineer.
Built with TanStack Start (React 19), Vite 8, Tailwind CSS v4, and TypeScript.
Package manager: **npm**.

## Tech stack

- **Framework:** TanStack Start + TanStack Router (file-based routing)
- **UI:** React 19, Tailwind CSS v4, Radix UI + shadcn-style components
- **Language:** TypeScript
- **Package manager:** npm

## Requirements

- Node.js **v22.12 or higher** — <https://nodejs.org/>
- npm (included with Node.js)
- Git — <https://git-scm.com/>
- A code editor (VS Code recommended)

## 1. Run locally in VS Code

```bash
# 1. unzip / clone the project, then open it in VS Code
cd rutwik-portfolio
code .

# 2. install dependencies
npm ci

# 3. start the dev server (http://localhost:8080)
npm run dev
```

Open <http://localhost:8080> in your browser. Hot reload is enabled.

### Recommended VS Code extensions

- ESLint (dbaeumer.vscode-eslint)
- Prettier (esbenp.prettier-vscode)
- Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)

## 2. Production build

```bash
npm run build
# output: .output/  (server bundle in .output/server, static in .output/public)

npm run preview   # locally preview the built server
```

## 3. Push to GitHub

```bash
# create a new empty repository on github.com first (no README/license)
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 4. Deploy

This project is a **TanStack Start SSR app**, so it needs a host that runs
JavaScript on the server (not plain static GitHub Pages).

### Vercel (easiest)

1. Push to GitHub (step 3).
2. Go to <https://vercel.com/new>, import the repo.
3. Use the **TanStack Start** framework preset, Node.js 22, `npm ci` for installation, and `npm run build` for the build. Leave the output directory at the framework default. Nitro generates `.vercel/output` automatically on Vercel.
4. Deploy.

### Netlify

- Build command: `npm run build`
- Publish directory: `.output/public`
- Functions directory (if prompted): `.output/server`

### Cloudflare Pages / Workers

The Nitro preset targets Cloudflare by default. Follow
<https://nitro.build/deploy/providers/cloudflare>.

## Project structure

```
public/
  favicon.png        site favicon (brand logo)
  robots.txt
src/
  assets/            images (hero, logo, profile, project previews)
    projects/        13 project preview screenshots
  components/
    portfolio/       Hero, About, Services, Work, Skills, Process, Contact,
                     Footer, Nav, MobileNav, Logo, ThemeToggle, WhatsAppFab
    ui/              shadcn-style primitives
  hooks/             use-theme, etc.
  lib/               utils, error page
  routes/            file-based routes (TanStack Router)
    __root.tsx       root layout, global head, theme init
    index.tsx        home page composition + SEO
    sitemap[.]xml.ts server-rendered sitemap
  styles.css         Tailwind v4 theme tokens (light + dark)
  router.tsx         router setup
  server.ts          SSR entry with error wrapper
  start.ts           TanStack Start middleware
```

## Customization quick map

| What                              | Where                                                |
| --------------------------------- | ---------------------------------------------------- |
| Name, headline, hero copy         | `src/components/portfolio/Hero.tsx`                  |
| About bio + profile photo         | `src/components/portfolio/About.tsx`                 |
| Services / niches                 | `src/components/portfolio/Services.tsx`              |
| Projects (13 items + images)      | `src/components/portfolio/Work.tsx`, `src/assets/projects/` |
| Skills                            | `src/components/portfolio/Skills.tsx`                |
| Contact email                     | `src/components/portfolio/Contact.tsx`               |
| Colors / theme tokens             | `src/styles.css`                                     |
| SEO / meta / fonts                | `src/routes/__root.tsx`, `src/routes/index.tsx`      |
| Logo / favicon                    | `src/assets/logo.png`, `public/favicon.png`          |

## License

© Rutwik Sakpal. All rights reserved.
