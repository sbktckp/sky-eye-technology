# Sky Eye Technology

Marketing site for Sky Eye Technology, a drone manufacturing, aerial services
and pilot training company. Built with Next.js, TypeScript and Tailwind CSS,
with a full-page three.js drone-swarm background, a custom cursor, and a
boot-sequence loading screen.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [three.js](https://threejs.org/) for the background drone field
- [Framer Motion](https://www.framer.com/motion/) for scroll and hover animation

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run Oxlint

## Project structure

```
src/
  app/            Next.js App Router entry (layout, page, globals.css)
  App.tsx         top-level client component orchestrating the page
  components/     hero, sections, three.js drone field, cursor, etc.
  lib/            shared utilities
```

## Credits

Built by [Smit Patil](https://smit.website). The Sky Eye Technology name and
brand belong to the company; the code is shared to show the work.
