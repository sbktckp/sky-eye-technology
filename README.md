<h1 align="center">SKY EYE TECHNOLOGY</h1>
<p align="center"><b>A marketing site for a drone manufacturing, aerial services and pilot training company.</b><br>The whole page flies over a live three.js squadron of 62 drones running real flocking behaviour.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="three.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-animation-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<p align="center"><a href="#read-the-code-in-this-order">read the code</a> &nbsp;·&nbsp; <a href="#run-it-locally">run it locally</a></p>

---

## WHAT THIS IS

Drone companies tend to have websites with a stock photo of a drone on the hero. This one puts the product in the air: one fixed WebGL canvas sits behind the entire page, and every section is a translucent pane floating over a squadron in flight. The site also covers the company's manufacturing, aerial services and pilot academy, with a boot-sequence loading screen and a targeting-reticle cursor to match.

## WHAT I BUILT

| | |
|---|---|
| **A flocking drone squadron** | 62 low-poly drones in 8 squadrons, each following boid rules (separation, alignment, cohesion) behind a loose leader. Rotors spin, nav beacons strobe, a starfield sits behind, and a bloom pass makes every light glow. |
| **Fast enough to run behind a page** | Drone bodies, rotor blades and beacons are drawn with `InstancedMesh`, so hundreds of parts render in a handful of draw calls. |
| **A reticle cursor** | In free flight it banks into its own velocity like a drone. Over a button or link it snaps four corner brackets onto the target. |
| **Boot-sequence loading screen** | A short start-up sequence before the page lands. |
| **Count-up specs** | Manufacturing figures count up when they scroll into view, keeping any prefix or suffix like "±2cm". |

## READ THE CODE IN THIS ORDER

1. **[`src/components/DroneField.tsx`](src/components/DroneField.tsx)**: the centrepiece. Building drone geometry from primitives, instancing, the boid update loop and the bloom pass. If you want to learn instancing and flocking in three.js, start here.
2. **[`src/components/DroneCursor.tsx`](src/components/DroneCursor.tsx)**: a cursor with physics and a snap-to-target state.
3. **[`src/App.tsx`](src/App.tsx)**: how the canvas, loading screen and sections are put together.
4. **[`src/components/Manufacturing.tsx`](src/components/Manufacturing.tsx)**: the count-up numbers.

## RUN IT LOCALLY

```bash
git clone https://github.com/sbktckp/sky-eye-technology.git
cd sky-eye-technology
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with Oxlint |

## STRUCTURE

```
src/
  app/            Next.js App Router entry (layout, page, globals.css)
  App.tsx         the top-level client component that composes the page
  components/     hero, sections, the three.js drone field, cursor, loading screen
  lib/            shared utilities
```

The project began on Vite and was migrated to the Next.js App Router, so it is also a small, readable example of that migration.

## WHAT I LEARNED

- **Instancing is the difference between a demo and a background.** One mesh per drone part would not survive a scrolling page; instanced meshes do.
- **Simple rules make convincing motion.** Three boid rules and a leader per squadron look far more alive than any scripted path.

---

<p align="center">Built by <a href="https://smit.website"><b>Smit Bharat Patil</b></a>.<br><sub>The Sky Eye Technology name and brand belong to the company. The code is shared so others can learn from it.</sub></p>
